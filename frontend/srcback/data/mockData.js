export const navItems = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'explore', label: 'Explore', icon: 'compass' },
  { id: 'events', label: 'Events', icon: 'calendar' },
  { id: 'communities', label: 'Communities', icon: 'users' },
  { id: 'notifications', label: 'Notifications', icon: 'bell', badge: 3 },
  { id: 'profile', label: 'Profile', icon: 'user' },
]

export const currentUser = {
  name: 'Aarav Sharma',
  username: 'aarav.sharma',
  department: 'Computer Science',
}

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'saved', label: 'Saved' },
  { id: 'events', label: 'Events' },
  { id: 'clubs', label: 'Clubs' },
  { id: 'academics', label: 'Academics' },
  { id: 'placements', label: 'Placements' },
]

export const initialPosts = [
  {
    id: 'p1',
    author: { name: 'Coding Club', username: 'codingclub', department: 'Club', isClub: true },
    category: 'events',
    minutesAgo: 25,
    body: 'Registrations are open for HackLoop 2026, our 24-hour campus hackathon. Teams of 2 to 4, mentors from industry, and prizes worth 50k. Seats are limited!',
    hashtags: ['HackLoop', 'Hackathon', 'CampusEvents'],
    media: { from: '#6D28D9', to: '#2563EB', label: 'HackLoop 2026' },
    likes: 214,
    comments: 38,
    liked: false,
    saved: false,
  },
  {
    id: 'p2',
    author: { name: 'Simran Kaur', username: 'simran.k', department: 'Electronics' },
    category: 'academics',
    minutesAgo: 95,
    body: 'Uploaded my handwritten notes for Digital Signal Processing, units 1 to 3, to the library drive. Hope it helps with the upcoming internals. Good luck, everyone!',
    hashtags: ['DSP', 'StudyNotes', 'Internals'],
    media: { from: '#0F766E', to: '#4F46E5', label: 'DSP notes, units 1-3' },
    likes: 132,
    comments: 21,
    liked: true,
    saved: true,
  },
  {
    id: 'p3',
    author: { name: 'Training & Placement Cell', username: 'tpcell', department: 'Placements', isClub: true },
    category: 'placements',
    minutesAgo: 180,
    body: 'Pre-placement talk by a leading product company this Friday at 11 AM in the main auditorium. Final and pre-final year students from CS, IT and ECE are eligible. Carry your resume.',
    hashtags: ['Placements', 'PPT', 'CareerPrep'],
    media: null,
    likes: 340,
    comments: 64,
    liked: false,
    saved: false,
  },
  {
    id: 'p4',
    author: { name: 'Rohan Mehta', username: 'rohan.m', department: 'Mechanical' },
    category: 'clubs',
    minutesAgo: 320,
    body: 'The robotics club workshop on line-following bots was a blast. Thanks to everyone who stayed back until 8 PM to get their bot running. Next session: PID tuning.',
    hashtags: ['Robotics', 'Workshop', 'BuildTogether'],
    media: { from: '#BE185D', to: '#7C3AED', label: 'Robotics workshop' },
    likes: 98,
    comments: 12,
    liked: false,
    saved: false,
  },
  {
    id: 'p5',
    author: { name: 'Music Society', username: 'musicsociety', department: 'Club', isClub: true },
    category: 'events',
    minutesAgo: 1500,
    body: 'Open mic night is back! Bring your guitar, your poems or just your voice. Sign up at the society desk before Thursday. Auditorium lawn, 6 PM.',
    hashtags: ['OpenMic', 'CampusLife', 'CampusEvents'],
    media: { from: '#C2410C', to: '#9333EA', label: 'Open mic night' },
    likes: 176,
    comments: 29,
    liked: false,
    saved: false,
  },
  {
    id: 'p6',
    author: { name: 'Ananya Verma', username: 'ananya.v', department: 'Computer Science' },
    category: 'academics',
    minutesAgo: 2900,
    body: 'Cracked my first internship interview round using the DSA sheet shared by seniors. Consistency over intensity, that is the whole trick. Happy to share my prep plan if anyone wants it.',
    hashtags: ['DSA', 'Internships', 'CareerPrep'],
    media: null,
    likes: 289,
    comments: 47,
    liked: false,
    saved: false,
  },
]

export const upcomingEvents = [
  { id: 'e1', title: 'HackLoop 2026', day: '08', month: 'Nov', time: '9:00 AM', place: 'Innovation Lab' },
  { id: 'e2', title: 'Placement Talk', day: '31', month: 'Oct', time: '11:00 AM', place: 'Main Auditorium' },
  { id: 'e3', title: 'Open Mic Night', day: '05', month: 'Nov', time: '6:00 PM', place: 'Auditorium Lawn' },
]

export const trendingTags = [
  { tag: 'HackLoop', posts: 412 },
  { tag: 'CareerPrep', posts: 358 },
  { tag: 'CampusEvents', posts: 296 },
  { tag: 'StudyNotes', posts: 187 },
  { tag: 'Internships', posts: 142 },
]

export const suggestedClubs = [
  { id: 'c1', name: 'Robotics Club', members: '320 members' },
  { id: 'c2', name: 'Photography Society', members: '210 members' },
  { id: 'c3', name: 'Entrepreneurship Cell', members: '275 members' },
]
