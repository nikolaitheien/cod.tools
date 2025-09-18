type ChangelogItem = {
  date: string
  tag: 'New' | 'Improvement' | 'Fix' | 'Change' | 'Deprecated'
  title: string
  body: string
}

export const entries: ChangelogItem[] = [
  {
    date: '2025-09-15',
    tag: 'Improvement',
    title: 'Image optimizations',
    body: 'Optimized all images on the page, resulting in much faster load times and reduced site size.',
  },
  {
    date: '2025-09-11',
    tag: 'New',
    title: 'GH Heatmap',
    body: 'Added a heatmap view for the past three Great Heights events.',
  },
  {
    date: '2025-09-08',
    tag: 'New',
    title: 'Feedback form',
    body: 'Added a feedback form for users that are signed in, letting them submit bugs, suggestions, or other feedback.',
  },
  {
    date: '2025-09-07',
    tag: 'New',
    title: 'Home dashboard',
    body: 'Added a dashboard for the home page, giving you some insights into the uses for the application.',
  },
  {
    date: '2025-09-06',
    tag: 'Improvement',
    title: 'Player info',
    body: 'Added a player recruitment information dialog which the user can trigger by clicking on a player in the recruitment table. This dialog shows more in-depth information about the player.',
  },
  {
    date: '2025-09-03',
    tag: 'New',
    title: 'Player recruitment',
    body: 'Added a player recruitment table with sorting functionality. One user is able to have one active player registration at a time.',
  },
]
