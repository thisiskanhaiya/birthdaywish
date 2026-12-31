export interface World {
  id: string
  name: string
  nickname: string
  description: string
  mood: string
  story: string
  illustration_path?: string
  illustration_url?: string
  curated?: boolean
}
export const moods = ['Dreamy', 'Peaceful', 'Curious', 'Playful', 'Nostalgic']
export const curatedWorlds: World[] = [
  {
    id: 'the-moonlit-library',
    name: 'The Moonlit Library',
    nickname: 'Kanhaiya',
    description: 'For the stories that only find you after the world falls asleep.',
    mood: 'Dreamy',
    curated: true,
    story:
      'At the edge of a very quiet night, there is a library with no closing time. Its windows glow the colour of warm milk. No one asks you what you are looking for. The books seem to know.\n\nSome shelves hold stories that were never finished. Others hold the words people almost said. My favourite corner has a chair by the window and a book that changes with the weather.\n\nYou don’t have to read anything here. You can sit and listen to the pages turning. When you leave, the librarian gives you a bookmark with a sentence you needed to hear. Tonight, yours says: there is still time.',
  },
  {
    id: 'a-garden-of-maybes',
    name: 'A Garden of Maybes',
    nickname: 'Kanhaiya',
    description: 'A little patch of possibility, growing at its own gentle pace.',
    mood: 'Peaceful',
    curated: true,
    story:
      'Every seed in this garden is an idea someone nearly gave up on. Maybe I could learn to paint. Maybe we could be friends. Maybe it isn’t too late.\n\nThe gardener doesn’t label the plants. Some ideas turn into trees. Some become tiny flowers that bloom for a single afternoon. Both are worth watering.\n\nThere is a spare watering can beside the gate. If you have a maybe in your pocket, you are welcome to plant it. Nothing here is asked to grow faster than it can.',
  },
  {
    id: 'the-cloud-post-office',
    name: 'The Cloud Post Office',
    nickname: 'Kanhaiya',
    description: 'Where unsent letters find a soft place to land.',
    mood: 'Nostalgic',
    curated: true,
    story:
      'The post office opens whenever someone looks at the sky and thinks of a person far away. It is a small building made mostly of cloud, with a very ordinary red postbox.\n\nYou can send a thank you you forgot to say. An apology that has taken years to find its words. A hello to a version of yourself you miss. The stamps cost nothing, but you have to mean what you write.\n\nNo one can promise a reply. But every letter becomes a little lighter once it leaves your hands. On clear evenings, you can sometimes see them drifting west, catching the last of the sun.',
  },
]
