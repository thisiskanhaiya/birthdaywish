export const categories = [
  'Life & Little Thoughts',
  'Technology & Feelings',
  'Stories',
  'Things I’m Learning',
]
export interface Post {
  slug: string
  title: string
  excerpt: string
  category: string
  tags: string[]
  date: string
  minutes: number
  art: string
  body: { heading?: string; text: string }[]
}
export const posts: Post[] = [
  {
    slug: 'the-art-of-not-rushing',
    title: 'The quiet art of not rushing',
    excerpt: 'Maybe life isn’t a race to become someone. Maybe it’s a slow walk back to yourself.',
    category: categories[0]!,
    tags: ['slow living', 'mindfulness'],
    date: '2026-12-20',
    minutes: 4,
    art: 'tea',
    body: [
      {
        text: 'The other day, I made a cup of chai and forgot to drink it. Not because I was busy doing anything important. I was busy thinking about the next thing, and the thing after that. By the time I remembered, the chai was cold. It felt like a tiny summary of how I had been living.',
      },
      {
        heading: 'The pause is part of it',
        text: 'We give so much attention to moving forward that standing still starts to feel like falling behind. But a pause isn’t the opposite of progress. Sometimes it is the thing that lets you notice where you actually want to go.',
      },
      {
        text: 'I’m trying a small experiment: do one ordinary thing without turning it into preparation for something else. Make breakfast without a video playing. Walk without tracking the distance. Read a page without deciding whether it is useful.',
      },
      {
        heading: 'A smaller kind of enough',
        text: 'There is no grand transformation to report. Some days I still rush. But now and then I catch myself enjoying the warm cup in my hands before it goes cold. That seems like a good place to begin.',
      },
      {
        text: 'If today feels like too much, try making one thing smaller. One task. One expectation. One impossible standard. You don’t need to earn a peaceful moment by finishing everything first.',
      },
    ],
  },
  {
    slug: 'a-little-more-human',
    title: 'Building things that feel a little more human',
    excerpt: 'A few thoughts on code, care, and the tiny details that make someone feel welcome.',
    category: categories[1]!,
    tags: ['design', 'code', 'kindness'],
    date: '2026-12-14',
    minutes: 5,
    art: 'code',
    body: [
      {
        text: 'A form can tell you “Invalid input” or it can say “That doesn’t look quite right. Let’s try again.” Both messages describe the same state. Only one feels like someone is on your side.',
      },
      {
        heading: 'There is a person on the other side',
        text: 'When I build something, it is easy to become absorbed in the system: the components, the data flow, the neatness of a solution. Those things matter. But the person using it does not experience the architecture. They experience whether it helps.',
      },
      {
        text: 'A loading message is a promise that something is happening. A clear error is a way of giving someone their time back. Keyboard navigation is an invitation that doesn’t make assumptions about how a person moves through the world.',
      },
      {
        heading: 'Care is a technical decision',
        text: 'Kindness is not a decorative layer we add after the real work. It changes the real work. It asks us to preserve what someone typed when a connection drops. It asks us not to announce success before data has actually been saved.',
      },
      {
        text: 'I want to build more things that make those small decisions well. Not louder products. More considerate ones. A little less “look what this can do” and a little more “I thought about what you might need.”',
      },
    ],
  },
  {
    slug: 'a-pocket-full-of-ordinary-days',
    title: 'A pocket full of ordinary days',
    excerpt: 'The things I want to remember rarely announce themselves as important.',
    category: categories[2]!,
    tags: ['memories', 'small joys'],
    date: '2026-12-08',
    minutes: 3,
    art: 'flowers',
    body: [
      {
        text: 'In the story, there was a person who collected ordinary days. Not the whole days, of course. Just the pieces that would fit into a coat pocket: the smell of wet ground, a badly told joke, the last orange slice shared without asking.',
      },
      {
        text: 'Other people collected postcards and concert tickets. The collector had no proof that anything had happened. Only a habit of stopping for a second when something felt worth keeping.',
      },
      {
        heading: 'A museum with no walls',
        text: 'One winter afternoon, someone asked to see the collection. The collector made two cups of tea and told a story about a bus ride. Then another about a neighbour’s dog. Before long, the room felt warmer than it had any right to.',
      },
      {
        text: '“These aren’t very extraordinary,” said the visitor, smiling. “No,” said the collector. “But I was there for all of them.”',
      },
      {
        text: 'I think about that imaginary person when a day feels too ordinary to write down. Maybe remembering is how we turn an ordinary day into somewhere we can visit again.',
      },
    ],
  },
  {
    slug: 'learning-to-be-a-beginner',
    title: 'Learning to be a beginner, again',
    excerpt: 'There’s a quiet kind of courage in saying “I don’t know how. Yet.”',
    category: categories[3]!,
    tags: ['learning', 'growth'],
    date: '2026-12-02',
    minutes: 4,
    art: 'sprout',
    body: [
      {
        text: 'The hardest part of learning something new is not usually the thing itself. It is the gap between knowing what good looks like and being able to make it. You can see the beautiful drawing. Your hand makes something that looks like a confused potato.',
      },
      {
        heading: 'Let it be a potato',
        text: 'I’m learning to let the first attempt be the first attempt. Not a secret audition for whether I am naturally talented. Not evidence that I should have started years ago. Just a small, imperfect beginning.',
      },
      {
        text: 'In code, a small working example teaches me more than an elaborate plan I never run. In writing, a clumsy paragraph gives me something to listen to. The blank page only gives me possibilities, and sometimes possibilities become a hiding place.',
      },
      {
        heading: 'Keep a trail, not a scoreboard',
        text: 'I have started keeping notes about what confused me. A week later, some of those notes look obvious. That is not a reason to be embarrassed. That is the learning becoming visible.',
      },
      {
        text: 'If you are beginning again, perhaps this can be permission to be a little awkward. Ask the basic question. Make the tiny version. Save the potato. Someday it might make you smile.',
      },
    ],
  },
  {
    slug: 'life-needs-a-base-case',
    title: 'Even life needs a base case',
    excerpt: 'What recursion taught me about knowing when to come home.',
    category: categories[1]!,
    tags: ['code', 'rest'],
    date: '2026-11-26',
    minutes: 3,
    art: 'code',
    body: [
      {
        text: 'A recursive function needs a base case: a condition where it stops calling itself. Without one, the work keeps growing until the system runs out of room. I understand this clearly in a code editor. I understand it less clearly at the end of a long day.',
      },
      {
        heading: 'What does done mean?',
        text: 'There is always another thing to improve. Another article, another skill, another version of a project. If my stopping condition is “everything is finished,” I have written a loop that cannot end.',
      },
      {
        text: 'I am trying to choose smaller stopping conditions before I begin. Finish this one function. Read these three pages. Give this problem an honest hour. Then step away, even if the whole world remains wonderfully unfinished.',
      },
      {
        text: 'Rest is not a reward the system hands out after perfection. It is part of how the system keeps working. Sometimes the most useful instruction is simply: return.',
      },
    ],
  },
  {
    slug: 'things-that-feel-like-home',
    title: 'Things that feel like home',
    excerpt: 'Not always a place. Sometimes a voice, a song, or the way the light comes in.',
    category: categories[0]!,
    tags: ['home', 'small joys'],
    date: '2026-11-18',
    minutes: 3,
    art: 'tea',
    body: [
      {
        text: 'A familiar song from the next room. The first sip of chai after rain. A conversation where you don’t have to arrange yourself into a more interesting person. I keep finding home in things that don’t have an address.',
      },
      {
        heading: 'A small list, still growing',
        text: 'Home is someone remembering how you like your tea. It is a well-used keyboard. It is a sentence in a language that lets you stop translating yourself. It is the particular silence of being comfortable with another person.',
      },
      {
        text: 'I wanted this website to feel a little like that. Not impressive in a way that asks you to stand back. Welcoming in a way that says you can put your bag down.',
      },
      {
        text: 'Maybe making a home, online or otherwise, is mostly the practice of paying attention. What makes someone relax their shoulders? What makes them feel there is room for them? I don’t have a complete answer. But I like making space for the question.',
      },
    ],
  },
]
export function formatDate(date: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date))
}
