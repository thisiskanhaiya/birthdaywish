import { createClient } from 'npm:@supabase/supabase-js@2'
import { validateJoin, validateWorld, validateImage, maxImageBytes } from '../_shared/validation.ts'

const origins = (Deno.env.get('ALLOWED_ORIGINS') || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)
const client = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  { auth: { persistSession: false } },
)
function validSignature(bytes: Uint8Array, type: string) {
  if (type === 'image/png') return [137, 80, 78, 71, 13, 10, 26, 10].every((n, i) => bytes[i] === n)
  if (type === 'image/jpeg') return bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255
  return (
    new TextDecoder().decode(bytes.slice(0, 4)) === 'RIFF' &&
    new TextDecoder().decode(bytes.slice(8, 12)) === 'WEBP'
  )
}
Deno.serve(async (request) => {
  const origin = request.headers.get('origin') || ''
  const headers = {
    'Access-Control-Allow-Origin': origins.includes(origin) ? origin : 'null',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
  }
  const reply = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers })
  if (!origins.includes(origin))
    return reply({ error: 'This garden only accepts submissions from its own website.' }, 403)
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
  if (request.method !== 'POST')
    return reply({ error: 'Please send this through the website form.' }, 405)
  try {
    const secret = Deno.env.get('TURNSTILE_SECRET_KEY'),
      salt = Deno.env.get('RATE_LIMIT_SALT')
    if (!secret || !salt)
      return reply({ error: 'Submissions aren’t open yet. Please visit again soon.' }, 503)
    // Read the stream with a hard limit so a missing Content-Length cannot bypass the cap.
    const reader = request.body?.getReader()
    if (!reader) return reply({ error: 'Your note was empty.' }, 400)
    const chunks: Uint8Array[] = []
    let size = 0
    for (;;) {
      const { value, done } = await reader.read()
      if (done) break
      size += value.length
      if (size > 3_000_000) {
        await reader.cancel()
        return reply(
          { error: 'This submission is a little too large. Use an illustration under 2 MB.' },
          413,
        )
      }
      chunks.push(value)
    }
    const bytes = new Uint8Array(size)
    let offset = 0
    for (const part of chunks) {
      bytes.set(part, offset)
      offset += part.length
    }
    let body: Record<string, unknown>
    try {
      body = JSON.parse(new TextDecoder().decode(bytes))
      if (!body || Array.isArray(body) || typeof body !== 'object') throw new Error()
    } catch {
      return reply({ error: 'We couldn’t read that submission. Please try again.' }, 400)
    }
    if (body.website) return reply({ error: 'This submission couldn’t be accepted.' }, 400)
    if (!['join', 'world'].includes(String(body.kind)))
      return reply({ error: 'Choose an introduction or a world.' }, 400)
    if (!body.data || typeof body.data !== 'object' || Array.isArray(body.data))
      return reply({ error: 'Please complete the form.' }, 400)
    let data: ReturnType<typeof validateJoin> | ReturnType<typeof validateWorld>
    try {
      data =
        body.kind === 'join'
          ? validateJoin(body.data as Record<string, unknown>)
          : validateWorld(body.data as Record<string, unknown>)
    } catch (e) {
      return reply({ error: (e as Error).message }, 400)
    }
    if (typeof body.token !== 'string' || body.token.length > 2048 || !body.token)
      return reply({ error: 'Please complete the security check.' }, 400)
    const verification = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: body.token }),
      signal: AbortSignal.timeout(10000),
    })
    if (!verification.ok)
      return reply(
        { error: 'The security check is taking a break. Please try again shortly.' },
        503,
      )
    const challenge = await verification.json()
    if (!challenge.success || challenge.hostname !== new URL(origin).hostname)
      return reply({ error: 'The security check expired. Please try it again.' }, 400)
    // Missing gateway addresses share a conservative limit instead of bypassing rate checks.
    const ip = request.headers.get('x-real-ip') || 'unknown'
    const digest = await crypto.subtle.digest(
      'SHA-256',
      new TextEncoder().encode(`${salt}:${ip}:${new Date().toISOString().slice(0, 10)}`),
    )
    const fingerprint = Array.from(new Uint8Array(digest))
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('')
    const { data: allowed, error: limitError } = await client.rpc('consume_submission_limit', {
      client_fingerprint: fingerprint,
    })
    if (limitError)
      return reply({ error: 'The garden gate couldn’t open. Please try again shortly.' }, 503)
    if (!allowed)
      return reply(
        {
          error:
            'You’ve planted a few seeds already. Please wait until the next hour before sharing more.',
        },
        429,
      )
    const id = crypto.randomUUID()
    let path: string | undefined
    if (body.illustration) {
      if (body.kind !== 'world' || typeof body.illustration !== 'object')
        return reply({ error: 'An illustration can only belong to a world.' }, 400)
      const image = body.illustration as { type?: unknown; base64?: unknown }
      if (
        typeof image.type !== 'string' ||
        typeof image.base64 !== 'string' ||
        image.base64.length > Math.ceil(maxImageBytes / 3) * 4
      )
        return reply({ error: 'Please choose an illustration under 2 MB.' }, 400)
      let content: Uint8Array
      try {
        content = Uint8Array.from(atob(image.base64), (c) => c.charCodeAt(0))
        validateImage(image.type, content.length)
      } catch (e) {
        return reply(
          { error: e instanceof Error ? e.message : 'This image couldn’t be read.' },
          400,
        )
      }
      if (!validSignature(content, image.type))
        return reply(
          {
            error:
              'This file doesn’t look like a supported image. Try exporting it as PNG, JPEG, or WebP.',
          },
          400,
        )
      const extension =
        image.type === 'image/png' ? 'png' : image.type === 'image/jpeg' ? 'jpg' : 'webp'
      path = `${id}/illustration.${extension}`
      const { error } = await client.storage
        .from('world-illustrations')
        .upload(path, content, { contentType: image.type, upsert: false })
      if (error)
        return reply(
          {
            error:
              'Your illustration couldn’t be saved. Your words are still in the form. Please try again.',
          },
          503,
        )
    }
    const record =
      body.kind === 'world'
        ? { ...data, id, status: 'pending', illustration_path: path || null }
        : { ...data, id }
    const { error } = await client
      .from(body.kind === 'world' ? 'worlds' : 'introductions')
      .insert(record)
    if (error) {
      if (path) await client.storage.from('world-illustrations').remove([path])
      return reply(
        { error: 'Your submission couldn’t be saved. Please try again in a moment.' },
        503,
      )
    }
    return reply({ id, status: 'pending' }, 201)
  } catch {
    return reply(
      {
        error:
          'We couldn’t save your submission this time. Your words are still here. Please try again.',
      },
      503,
    )
  }
})
