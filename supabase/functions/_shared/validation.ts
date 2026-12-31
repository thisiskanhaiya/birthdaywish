export const moods = ['Dreamy', 'Peaceful', 'Curious', 'Playful', 'Nostalgic']
export interface JoinInput {
  nickname: string
  introduction: string
  special: string
  message: string
}
export interface WorldInput {
  name: string
  nickname: string
  description: string
  mood: string
  story: string
}
function field(value: unknown, min: number, max: number, label: string): string {
  if (typeof value !== 'string') throw new Error(`${label} is required.`)
  const text = value.trim()
  if (text.length < min) throw new Error(`${label} needs at least ${min} characters.`)
  if (text.length > max) throw new Error(`${label} must be ${max} characters or fewer.`)
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(text))
    throw new Error(`${label} contains unsupported characters.`)
  return text
}
export function validateJoin(data: Record<string, unknown>): JoinInput {
  return {
    nickname: field(data.nickname, 2, 50, 'Your name'),
    introduction: field(data.introduction, 10, 1000, 'Your introduction'),
    special: field(data.special, 10, 1000, 'What makes your world special'),
    message: field(data.message ?? '', 0, 1000, 'Your message'),
  }
}
export function validateWorld(data: Record<string, unknown>): WorldInput {
  const result = {
    name: field(data.name, 3, 80, 'World name'),
    nickname: field(data.nickname, 2, 50, 'Creator nickname'),
    description: field(data.description, 15, 200, 'Description'),
    mood: field(data.mood, 1, 20, 'Mood'),
    story: field(data.story, 50, 5000, 'Your story'),
  }
  if (!moods.includes(result.mood)) throw new Error('Choose a mood from the list.')
  return result
}
export const maxImageBytes = 2 * 1024 * 1024
export function validateImage(type: string, size: number) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(type))
    throw new Error('Choose a PNG, JPEG, or WebP illustration.')
  if (size > maxImageBytes) throw new Error('Your illustration needs to be 2 MB or smaller.')
  if (size === 0) throw new Error('This image is empty. Please choose another.')
}
