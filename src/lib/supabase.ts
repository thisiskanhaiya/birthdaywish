import { createClient } from '@supabase/supabase-js'
import type { World } from '../content/worlds'
const url = import.meta.env.VITE_SUPABASE_URL || '',
  key = import.meta.env.VITE_SUPABASE_ANON_KEY || ''
export const databaseConfigured = Boolean(/^https:\/\/[^/]+/.test(url) && key)
export const submissionsConfigured =
  databaseConfigured && Boolean(import.meta.env.VITE_TURNSTILE_SITE_KEY)
export const supabase = databaseConfigured
  ? createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    })
  : null
export const setupMessage =
  'The garden gate isn’t open for submissions yet. Kanhaiya still needs to connect Supabase and spam protection. Nothing you type will be sent or saved until then.'
export async function attachIllustration(world: World): Promise<World> {
  if (!world.illustration_path || !supabase) return world
  const { data, error } = await supabase.storage
    .from('world-illustrations')
    .createSignedUrl(world.illustration_path, 3600)
  if (error) return world
  return { ...world, illustration_url: data.signedUrl }
}
export const worldsPageSize = 24
export async function fetchWorlds(page = 0): Promise<World[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('worlds')
    .select('id,name,nickname,description,mood,story,illustration_path')
    .eq('status', 'approved')
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .range(page * worldsPageSize, (page + 1) * worldsPageSize - 1)
  if (error)
    throw new Error('The other worlds are a little out of reach. Please try again in a moment.')
  return Promise.all((data as World[]).map(attachIllustration))
}
export async function fetchWorld(id: string): Promise<World | null> {
  if (!supabase || !/^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.test(id))
    return null
  const { data, error } = await supabase
    .from('worlds')
    .select('id,name,nickname,description,mood,story,illustration_path')
    .eq('id', id)
    .eq('status', 'approved')
    .maybeSingle()
  if (error) throw new Error('This little world couldn’t load. Please try again.')
  return data ? attachIllustration(data as World) : null
}
export async function submit(
  kind: 'join' | 'world',
  data: unknown,
  token: string,
  website: string,
  illustration?: { base64: string; type: string },
) {
  if (!supabase || !submissionsConfigured) throw new Error(setupMessage)
  const { data: result, error } = await supabase.functions.invoke('submit', {
    body: { kind, data, token, website, illustration },
  })
  if (error) {
    let message = 'Your note couldn’t reach us. Your words are still here. Please try again.'
    try {
      const body = await error.context?.json()
      if (body?.error) message = body.error
    } catch {}
    throw new Error(message)
  }
  if (!result?.id || result.status !== 'pending')
    throw new Error('We couldn’t confirm that your submission was saved. Please try again.')
  return result as { id: string; status: string }
}
