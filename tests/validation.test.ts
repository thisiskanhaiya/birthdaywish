import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  validateJoin,
  validateWorld,
  validateImage,
  maxImageBytes,
} from '../supabase/functions/_shared/validation.ts'
import { posts, categories, formatDate } from '../src/content/blogs.ts'
import { curatedWorlds, moods } from '../src/content/worlds.ts'

const join = {
  nickname: 'A little dreamer',
  introduction: 'A curious human who loves small stories.',
  special: 'My world has room for everyone.',
  message: '',
}
const world = {
  name: 'A small planet',
  nickname: 'Dreamer',
  description: 'A forest where every leaf remembers a kind word.',
  mood: 'Peaceful',
  story:
    'A visitor arrives with a handful of questions and leaves with a pocket full of tiny, wonderful possibilities.',
}

test('introductions are trimmed and optional messages can be empty', () => {
  assert.deepEqual(validateJoin({ ...join, nickname: '  Pip  ' }), { ...join, nickname: 'Pip' })
})
test('an omitted optional message becomes an empty string', () => {
  const { message, ...rest } = join
  assert.equal(validateJoin(rest).message, '')
})
for (const key of ['nickname', 'introduction', 'special'])
  test(`introduction requires ${key}`, () =>
    assert.throws(() => validateJoin({ ...join, [key]: '' })))
test('introductions reject excessive and invalid fields', () => {
  assert.throws(() => validateJoin({ ...join, message: 'a'.repeat(1001) }))
  assert.throws(() => validateJoin({ ...join, nickname: 45 }))
  assert.throws(() => validateJoin({ ...join, message: 'hello\u0000' }))
})
test('client cannot set moderation status or submission id', () => {
  const result = validateWorld({ ...world, status: 'approved', id: 'override' })
  assert.equal('status' in result, false)
  assert.equal('id' in result, false)
})
test('every supported mood is accepted', () => {
  for (const mood of moods) assert.equal(validateWorld({ ...world, mood }).mood, mood)
})
test('unsupported moods are rejected', () =>
  assert.throws(() => validateWorld({ ...world, mood: 'approved' })))
for (const key of ['name', 'nickname', 'description', 'story'])
  test(`world validates ${key}`, () => assert.throws(() => validateWorld({ ...world, [key]: 'x' })))
test('world accepts exact minimum and maximum lengths', () => {
  validateWorld({
    name: 'abc',
    nickname: 'ab',
    description: 'a'.repeat(15),
    mood: 'Dreamy',
    story: 'a'.repeat(50),
  })
  validateWorld({
    name: 'a'.repeat(80),
    nickname: 'a'.repeat(50),
    description: 'a'.repeat(200),
    mood: 'Dreamy',
    story: 'a'.repeat(5000),
  })
})
test('world rejects lengths just above the limit', () => {
  for (const [key, limit] of Object.entries({
    name: 80,
    nickname: 50,
    description: 200,
    story: 5000,
  }))
    assert.throws(() => validateWorld({ ...world, [key]: 'a'.repeat(limit + 1) }))
})
test('image validation accepts supported raster images at the size limit', () => {
  for (const type of ['image/png', 'image/jpeg', 'image/webp'])
    assert.doesNotThrow(() => validateImage(type, maxImageBytes))
})
test('image validation rejects SVG, empty, and oversized files', () => {
  assert.throws(() => validateImage('image/svg+xml', 100))
  assert.throws(() => validateImage('image/png', 0))
  assert.throws(() => validateImage('image/jpeg', maxImageBytes + 1))
})
test('notebook has unique slugs and all four requested categories', () => {
  assert.equal(new Set(posts.map((p) => p.slug)).size, posts.length)
  assert.deepEqual(new Set(posts.map((p) => p.category)), new Set(categories))
})
test('every article has reading content, tags, a valid date, and a supported illustration', () => {
  for (const post of posts) {
    assert.ok(post.body.length >= 4)
    assert.ok(post.body.every((p) => p.text.length > 80))
    assert.ok(post.tags.length > 0)
    assert.ok(Number.isFinite(Date.parse(post.date)))
    assert.ok(['tea', 'code', 'flowers', 'sprout'].includes(post.art))
  }
})
test('formatted dates are deterministic across local time zones', () =>
  assert.equal(formatDate('2026-12-20'), 'Dec 20, 2026'))
test('original worlds are valid, unique, and explicitly labelled as curated', () => {
  assert.equal(new Set(curatedWorlds.map((w) => w.id)).size, curatedWorlds.length)
  for (const w of curatedWorlds) {
    assert.equal(w.curated, true)
    assert.doesNotThrow(() => validateWorld({ ...w }))
    assert.ok(w.story.split('\n\n').length >= 3)
  }
})
