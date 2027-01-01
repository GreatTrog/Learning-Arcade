import { AppLink, Category } from './types';

export const APPS: AppLink[] = [
  {
    id: 'datalab',
    title: 'Datalab',
    url: 'https://datalab.learningarcade.uk/',
    category: 'Computing',
    description: 'Explore data with Datalab.',
    icon: '💻',
    color: 'emerald'
  },
  {
    id: 'capital-crusaders',
    title: 'Capital Crusaders',
    url: 'https://greattrog.github.io/Capital_Crusaders/',
    category: 'English',
    description: 'Join the crusade to master capital letters! A fun adventure for improving punctuation.',
    icon: '🏰',
    color: 'red'
  },
  {
    id: 'grammar-explorer',
    title: 'Grammar Explorer',
    url: 'https://grammar-explorer.learningarcade.uk',
    category: 'English',
    description: 'Master sentence structure, word classes, and punctuation in this comprehensive grammar guide.',
    icon: '🔍',
    color: 'red'
  },
  {
    id: 'grammar-stars',
    title: 'Grammar Stars',
    url: 'https://grammar-stars.vercel.app/',
    category: 'English',
    description: 'A 10-minute daily grammar boost to help you master key concepts.',
    icon: '⭐',
    color: 'red'
  },
  {
    id: 'write-together',
    title: 'WriteTogether',
    url: 'https://write-together-web.vercel.app/',
    category: 'English',
    description: 'Collaborative writing tools and activities to help students build better sentences together.',
    icon: '✍️',
    image: '/write-together-logo.png',
    color: 'red'
  },
  {
    id: 'ks2-maths',
    title: 'KS2 Arithmetic Practice',
    url: 'https://ks2-arithmetic.learningarcade.uk/',
    category: 'Maths',
    description: 'Get ready for SATs with these rapid-fire arithmetic challenges.',
    icon: '➗',
    image: '/ks2-arithmetic-logo.png',
    color: 'blue'
  },
  {
    id: 'geometry-explorer',
    title: 'Geometry Explorer',
    url: 'https://geometry-explorer.learningarcade.uk/',
    category: 'Maths',
    description: 'Explore 2D shapes, investigate 3D solids, measure angles and build folding nets through interactive activities. Develop geometry skills with hands-on exploration, practice and challenges tailored to Years 3–6 and beyond.',
    icon: '📐',
    image: '/assets/geometry-explorer-logo.svg',
    color: 'blue'
  },
  {
    id: 'roman-numerals',
    title: 'Roman Numeral Workshop',
    url: 'https://greattrog.github.io/Roman-Numeral-Workshop/',
    category: 'Maths',
    description: 'Travel back to ancient Rome and master the art of Roman Numerals.',
    icon: '🏛️',
    color: 'blue'
  },
  {
    id: 'rounding-rollercoaster',
    title: 'Rounding Rollercoaster',
    url: 'https://greattrog.github.io/Rounding-Rollercoaster/',
    category: 'Maths',
    description: 'Ride the highs and lows while learning how to round numbers correctly.',
    icon: '🎢',
    color: 'blue'
  },
  {
    id: 'factor-bugs',
    title: 'Factor Bugs',
    url: 'https://greattrog.github.io/Factor-Bugs/',
    category: 'Maths',
    description: 'Catch the bugs by finding the factors! A creepy-crawly maths game.',
    icon: '🐞',
    color: 'blue'
  },
  {
    id: 'fraction-addition',
    title: 'Fraction Action',
    url: 'https://fraction-addition-and-subtraction.vercel.app/',
    category: 'Maths',
    description: 'Master addition and subtraction of fractions with this helpful tool.',
    icon: '🍰',
    color: 'blue'
  },
  {
    id: 'ratio-explorer',
    title: 'Ratio Explorer',
    url: 'https://ratio-explorer.vercel.app/',
    category: 'Maths',
    description: 'Explore and understand ratios through interactive visualisations and practice.',
    icon: '⚖️',
    color: 'blue'
  },
  {
    id: 'fairground-ticket-machine',
    title: 'Fairground Ticket Machine',
    url: 'https://fairground-ticket-machine.vercel.app/',
    category: 'Maths',
    description: 'Master money and change with this fairground-themed arithmetic challenge.',
    icon: '🎟️',
    color: 'blue'
  },
  {
    id: 'ddc-suggester',
    title: 'Librarian DDC Helper',
    url: 'https://library-helper.learningarcade.uk',
    category: 'Admin',
    description: 'A handy tool for the library to help suggest Dewey Decimal Classifications.',
    icon: '📚',
    color: 'orange'
  },
  {
    id: 'voltage-voyager',
    title: 'Voltage Voyager',
    url: 'https://voltage-voyager.vercel.app/',
    category: 'Science',
    description: 'Embark on an interactive journey to master the principles of electricity and circuits.',
    icon: '⚡',
    color: 'green'
  },
  {
    id: 'line-graph-masterclass',
    title: 'Line Graph Masterclass',
    url: 'https://line-graph-masterclass.vercel.app/',
    category: 'Science',
    description: 'Master the art of plotting and interpreting line graphs with interactive data sets.',
    icon: '📈',
    color: 'green'
  },
  {
    id: 'orbit',
    title: 'Orbit',
    url: 'https://orbit.learningarcade.uk/',
    category: 'Science',
    description: 'An Earth, Moon and Solar system simulator for exploring day and night, the seasons and phases of the moon and movement of the planets.',
    icon: '🪐',
    image: '/orbit.svg',
    color: 'green'
  },
  {
    id: 'dnd-game-manager',
    title: 'D&D Game Manager',
    url: 'https://dnd-game-manager.learningarcade.uk/',
    category: 'Admin',
    description: 'A campaign manager for Dungeons and Dragons club, with built-in character sheet generator.',
    icon: '🎲',
    image: '/d20.png',
    color: 'orange'
  },
  {
    id: 'sats-sync-timer',
    title: 'SATs Sync Timer',
    url: 'https://sats-sync-timer.vercel.app/',
    category: 'Admin',
    description: 'A versatile timer app with built-in one-click SATs timers.',
    icon: '⏱️',
    color: 'orange'
  },
  {
    id: 'slate',
    title: 'Slate',
    url: 'https://slate.learningarcade.uk/',
    category: 'Admin',
    description: 'A fast, teacher-focused, multi-page interactive whiteboard.',
    icon: '🖊️',
    image: '/slate_logo.png',
    color: 'orange'
  },
  {
    id: 'notescope',
    title: 'NoteScope',
    url: 'https://notescope.vercel.app/',
    category: 'Admin',
    description: 'Analyse any audio file to reveal its notes in real time, letting you explore music visually through waveforms, keys, and pitch data.',
    icon: '🎵',
    image: '/notescope-logo.png',
    color: 'orange'
  },
  {
    id: 'voices-of-discovery',
    title: 'Voices of Discovery in Science',
    url: 'https://voices-of-discovery.vercel.app/',
    category: 'Science',
    description: 'Explore the discoveries of the scientists who pioneered electricity.',
    icon: '🔬',
    image: '/voices-of-discovery-logo.png',
    color: 'green'
  },
  {
    id: 'easton-census-explorer',
    title: 'Easton Census Explorer',
    url: 'https://easton-census-explorer.vercel.app/',
    category: 'History',
    description: 'An interactive history app that lets children explore and compare Easton’s 1881, 1901, and 1921 census records through searchable people, households, occupations, and enquiry trails.',
    icon: '📜',
    image: '/easton-census-explorer-logo.png',
    color: 'slate'
  },
  {
    id: 'fleet-and-fortune',
    title: 'Fleet and Fortune',
    url: 'https://fleet-and-fortune.vercel.app',
    category: 'History',
    description: 'A trading game in which up to six players compete to control a fleet of ships to trade goods and make the most gold.',
    icon: '🚢',
    color: 'slate'
  },
  {
    id: 'maya-architect',
    title: 'Maya Architect',
    url: 'https://maya-architect.learningarcade.uk/',
    category: 'History',
    description: 'Scout new land, gather materials and trade to grow a settlement and build a stepped pyramid in this game inspired by Classic-period Maya life.',
    icon: '🛕',
    image: '/maya-architect-logo.png',
    color: 'slate'
  },
  {
    id: 'voxel-cad',
    title: 'Voxel CAD',
    url: 'https://voxelcad.learningarcade.uk',
    category: 'Admin',
    description: 'A simple Computer Aided Design app aimed at KS2 pupils.',
    icon: '🧊',
    image: '/voxel-cad-logo.png',
    color: 'orange'
  },
  {
    id: 'soundcue',
    title: 'SoundCue',
    url: 'https://soundcue.learningarcade.uk/',
    category: 'Admin',
    description: 'Cue every sound effect and song with confidence, keeping your school production running smoothly from start to finish.',
    icon: '🎭',
    image: 'https://soundcue.learningarcade.uk/favicon.png',
    color: 'orange'
  },
  {
    id: 'verto',
    title: 'Verto: Image Converter',
    url: 'https://verto.learningarcade.uk/',
    category: 'Admin',
    description: 'A fast and easy-to-use image conversion tool for your web and project needs.',
    icon: '🖼️',
    image: '/verto-logo.png',
    color: 'orange'
  },
  {
    id: 'the-listening-room',
    title: 'The Listening Room',
    url: 'https://the-listening-room.learningarcade.uk',
    category: 'Music',
    description: 'Explore great music, sharpen your listening skills, and discover what makes each piece unique.',
    icon: '🎵',
    image: '/listening-room-logo.webp',
    color: 'purple'
  },
  {
    id: 'kodaly-classroom',
    title: 'Kodály Classroom',
    url: 'https://kodaly-classroom.learningarcade.uk/',
    category: 'Music',
    description: 'Sing along with interactive scores, practise solfa and hand signs, and print rhythm flashcards.',
    icon: '🎶',
    color: 'purple'
  }
];


export const CATEGORIES: { label: string; value: Category; color: string }[] = [
  { label: 'All Apps', value: 'All', color: 'indigo' },
  { label: 'Maths Magic', value: 'Maths', color: 'blue' },
  { label: 'English Epic', value: 'English', color: 'red' },
  { label: 'Science Spark', value: 'Science', color: 'green' },
  { label: 'History Heroes', value: 'History', color: 'slate' },
  { label: 'Tools', value: 'Admin', color: 'orange' },
  { label: 'Music Makers', value: 'Music', color: 'purple' },
  { label: 'Computing Creators', value: 'Computing', color: 'emerald' },
];
