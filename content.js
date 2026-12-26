// Everything you'd want to change without touching the rest of the site.
const CONTENT = {
  github: 'Aryan2833',
  email: 'patelaryan283@gmail.com',

  // Give a public repo one of these topics on GitHub and it appears in that room by itself.
  rooms: {
    community: ['community', 'community-data', 'civic-tech'],
    systems: ['operations', 'automation', 'systems'],
    hr: ['hr-tech', 'hr'],
    learning: ['learning', 'education'],
    astronomy: ['astronomy', 'space'],
    games: ['game', 'games'],
    privacy: ['privacy'],
    books: ['books'],
    movies: ['movies', 'film'],
    music: ['music'],
  },
  // Repos the site already shows, or shouldn't list
  skip: ['retro-rush', 'greenpulse', 'phantom', 'Aryan2833', 'Aryan2833.github.io'],

  // Pages in learn/. site-tools/sync-courses.py copies them in from the course projects.
  courses: [
    { id: 'field-to-front-door', title: 'Field to front door', about: 'How land becomes a home in Gujarat, from the 7/12 to the front door.', size: '19 chapters', art: 'door' },
    { id: 'rain-or-shine', title: 'Rain or shine', about: 'The stock market and hedging, told through a small umbrella company. Ends with a game.', size: '27 chapters', art: 'rain' },
    { id: 'ground-up', title: 'Ground up', about: 'How a building gets built, from soil to keys. A house grows as you answer.', size: '23 chapters', art: 'build' },
    { id: 'notebook-to-app', title: 'Notebook to app', about: "Build the app you have in mind with AI tools, even if you've never coded.", size: '24 chapters', art: 'app' },
    { id: 'look-up', title: 'Look up', about: "Astronomy from an Ahmedabad terrace to the Big Bang, with a live map of tonight's sky.", size: '26 chapters', art: 'sky' },
    { id: 'twelve-houses', title: 'Twelve houses', about: 'Vedic astrology, one idea at a time, until you can read a whole chart.', size: '24 chapters', art: 'chart' },
    // Opened from the real estate part of the room, so it has no card of its own
    { id: 'plot-twist', title: 'Plot twist', card: false },
  ],

  // Tools in apps/, opened from their rooms. site-tools/sync-tools.py copies them in from their own projects.
  tools: [
    { id: 'greenpulse', title: 'GreenPulse', room: 'community' },
    { id: 'mess-to-system', title: 'Mess to system', room: 'systems' },
    { id: 'phantom', title: 'Phantom', room: 'privacy' },
    { id: 'terrace-tonight', title: 'Terrace tonight', room: 'astronomy' },
  ],

  // about: what the book is about. Add why: 'one line on why it stayed with you' to any book, film or show.
  books: [
    { title: 'The Alchemist', by: 'Paulo Coelho', about: 'A shepherd follows a dream across the desert.', art: 'alchemist' },
    { title: 'The Go-Giver', by: 'Bob Burg and John David Mann', about: 'A salesman learns that giving first is how you get ahead.', art: 'giver' },
    { title: 'Atomic Habits', by: 'James Clear', about: 'Small changes, repeated, add up.', art: 'habits' },
    { title: 'The Mountain Is You', by: 'Brianna Wiest', about: 'How we get in our own way, and how to stop.', art: 'mountain' },
    { title: 'The Creative Act', by: 'Rick Rubin', about: 'Making things as a way of living.', art: 'creative' },
  ],
  // The "Up next" pile. Move one into books once you've read it and liked it.
  next: [
    { title: 'Siddhartha', by: 'Hermann Hesse' },
    { title: 'The War of Art', by: 'Steven Pressfield' },
    { title: 'The Psychology of Money', by: 'Morgan Housel' },
    { title: 'Cosmos', by: 'Carl Sagan' },
    { title: 'The E-Myth Revisited', by: 'Michael E. Gerber' },
  ],
  movies: [
    { title: 'Interstellar', by: 'Christopher Nolan, 2014', art: 'hole' },
  ],
  shows: [
    { title: 'The Big Bang Theory', by: 'Chuck Lorre and Bill Prady, 2007 to 2019', art: 'atom' },
    { title: 'Modern Family', by: 'Christopher Lloyd and Steven Levitan, 2009 to 2020', art: 'frames' },
  ],
  // Your own mixes: { title: '...', why: 'one line about it', url: 'https://...' }
  mixes: [],
};
