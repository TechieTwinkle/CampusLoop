import { colors as c } from '../theme'

// All content below is local DEMO data. Nothing is fetched from a server.

export const navItems = [
  { id: 'home', label: 'Home', icon: 'home', to: '/app/home' },
  { id: 'explore', label: 'Explore', icon: 'compass', to: '/app/explore' },
  { id: 'events', label: 'Events', icon: 'calendar', to: '/app/events' },
  { id: 'communities', label: 'Communities', icon: 'users', to: '/app/communities' },
  { id: 'notifications', label: 'Notifications', icon: 'bell', to: '/app/notifications' },
  { id: 'profile', label: 'Profile', icon: 'user', to: '/app/profile' },
]

export const feedFilters = [
  { id: 'all', label: 'All' },
  { id: 'saved', label: 'Saved' },
  { id: 'events', label: 'Events' },
  { id: 'clubs', label: 'Clubs' },
  { id: 'academics', label: 'Academics' },
  { id: 'placements', label: 'Placements' },
]

export const postCategories = [
  { id: 'general', label: 'Update' },
  { id: 'events', label: 'Event' },
  { id: 'clubs', label: 'Club' },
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
    art: { variant: 'rays', bg: c.violet, fg: c.ink, accent: c.lime, label: 'HackLoop 2026' },
    likes: 214,
    comments: 38,
    liked: false,
    saved: false,
    commentList: [
      { id: 'c1', name: 'Simran Kaur', body: 'Team of three, still need a designer. Anyone?' },
      { id: 'c2', name: 'Rohan Mehta', body: 'Last year was unreal. Register early.' },
    ],
  },
  {
    id: 'p2',
    author: { name: 'Simran Kaur', username: 'simran.k', department: 'Electronics' },
    category: 'academics',
    minutesAgo: 95,
    body: 'Uploaded my handwritten notes for Digital Signal Processing, units 1 to 3, to the library drive. Hope it helps with the upcoming internals. Good luck, everyone!',
    hashtags: ['DSP', 'StudyNotes', 'Internals'],
    art: { variant: 'grid', bg: c.cobalt, fg: c.paper, accent: c.lime, label: 'DSP notes, units 1-3' },
    likes: 132,
    comments: 21,
    liked: true,
    saved: true,
    commentList: [{ id: 'c3', name: 'Ananya Verma', body: 'Lifesaver. Unit 2 especially.' }],
  },
  {
    id: 'p3',
    author: { name: 'Training & Placement Cell', username: 'tpcell', department: 'Placements', isClub: true },
    category: 'placements',
    minutesAgo: 180,
    body: 'Pre-placement talk by a leading product company next Tuesday at 11 AM in the main auditorium. Final and pre-final year students from CS, IT and ECE are eligible. Carry your resume.',
    hashtags: ['Placements', 'PPT', 'CareerPrep'],
    art: null,
    likes: 340,
    comments: 64,
    liked: false,
    saved: false,
    commentList: [],
  },
  {
    id: 'p4',
    author: { name: 'Rohan Mehta', username: 'rohan.m', department: 'Mechanical' },
    category: 'clubs',
    minutesAgo: 320,
    body: 'The robotics club workshop on line-following bots was a blast. Thanks to everyone who stayed back until 8 PM to get their bot running. Next session: PID tuning.',
    hashtags: ['Robotics', 'Workshop', 'BuildTogether'],
    art: { variant: 'dots', bg: c.pink, fg: c.ink, accent: c.paper, label: 'Robotics workshop' },
    likes: 98,
    comments: 12,
    liked: false,
    saved: false,
    commentList: [],
  },
  {
    id: 'p5',
    author: { name: 'Music Society', username: 'musicsociety', department: 'Club', isClub: true },
    category: 'events',
    minutesAgo: 1500,
    body: 'Open mic night is back! Bring your guitar, your poems or just your voice. Sign up at the society desk before Thursday. Auditorium lawn, 6 PM.',
    hashtags: ['OpenMic', 'CampusLife', 'CampusEvents'],
    art: { variant: 'bars', bg: c.ink, fg: c.pink, accent: c.lime, label: 'Open mic night' },
    likes: 176,
    comments: 29,
    liked: false,
    saved: false,
    commentList: [],
  },
  {
    id: 'p6',
    author: { name: 'Ananya Verma', username: 'ananya.v', department: 'Computer Science' },
    category: 'academics',
    minutesAgo: 2900,
    body: 'Cracked my first internship interview round using the DSA sheet shared by seniors. Consistency over intensity, that is the whole trick. Happy to share my prep plan if anyone wants it.',
    hashtags: ['DSA', 'Internships', 'CareerPrep'],
    art: null,
    likes: 289,
    comments: 47,
    liked: false,
    saved: false,
    commentList: [],
  },
  {
    id: 'p7',
    mine: true,
    category: 'general',
    minutesAgo: 130,
    body: 'Sunset at the new block hits different. Grateful for this campus.',
    hashtags: ['CampusDiaries', 'Sunset'],
    art: { variant: 'building', bg: c.paper, fg: c.ink, accent: c.pink, label: 'New block, 6 PM' },
    likes: 124,
    comments: 12,
    liked: true,
    saved: false,
    commentList: [],
  },
  {
    id: 'p8',
    mine: true,
    category: 'events',
    minutesAgo: 4100,
    body: 'Looking for teammates for HackLoop. Comfortable with React or Node? Reply here and let us build something.',
    hashtags: ['HackLoop', 'Hackathon'],
    art: null,
    likes: 41,
    comments: 9,
    liked: false,
    saved: false,
    commentList: [],
  },
]

export const initialEvents = [
  { id: 'e1', title: 'Placement Talk', category: 'Placements', date: '2026-11-03', time: '11:00 AM', place: 'Main Auditorium', action: 'register', attendees: 340, art: { variant: 'grid', bg: c.cobalt, fg: c.paper, accent: c.lime }, going: false },
  { id: 'e2', title: 'Open Mic Night', category: 'Cultural', date: '2026-11-05', time: '6:00 PM', place: 'Auditorium Lawn', action: 'interested', attendees: 176, art: { variant: 'bars', bg: c.ink, fg: c.pink, accent: c.lime }, going: false },
  { id: 'e3', title: 'HackLoop 2026', category: 'Hackathon', date: '2026-11-08', time: '9:00 AM', place: 'Innovation Lab', action: 'register', attendees: 412, art: { variant: 'rays', bg: c.violet, fg: c.ink, accent: c.lime }, going: false },
  { id: 'e4', title: 'Tech Talk Series', category: 'Education', date: '2026-11-12', time: '11:00 AM', place: 'Seminar Hall 2', action: 'interested', attendees: 98, art: { variant: 'building', bg: c.paper, fg: c.ink, accent: c.violet }, going: false },
  { id: 'e5', title: 'Inter-Dept Football', category: 'Sports', date: '2026-11-15', time: '4:00 PM', place: 'Main Ground', action: 'register', attendees: 220, art: { variant: 'dots', bg: c.lime, fg: c.ink, accent: c.violet }, going: false },
  { id: 'e6', title: 'Art & Design Fest', category: 'Arts', date: '2026-11-20', time: '10:00 AM', place: 'Central Plaza', action: 'interested', attendees: 154, art: { variant: 'dots', bg: c.pink, fg: c.ink, accent: c.paper }, going: false },
]

export const eventCategories = ['All', 'Hackathon', 'Cultural', 'Education', 'Arts', 'Placements', 'Sports']

export const initialClubs = [
  { id: 'c1', name: 'Coding Club', type: 'Club', members: 480, blurb: 'Hackathons, DSA circles and weekend builds.', tone: c.violet, joined: false },
  { id: 'c2', name: 'Robotics Club', type: 'Club', members: 320, blurb: 'Line followers, drones and a lot of soldering.', tone: c.pink, joined: false },
  { id: 'c3', name: 'Photography Society', type: 'Club', members: 210, blurb: 'Photo walks, exhibitions and editing nights.', tone: c.lime, joined: false },
  { id: 'c4', name: 'Entrepreneurship Cell', type: 'Club', members: 275, blurb: 'Pitch nights, mentors and early-stage ideas.', tone: c.cobalt, joined: false },
  { id: 'c5', name: 'Music Society', type: 'Club', members: 390, blurb: 'Open mics, jam rooms and the annual fest.', tone: c.pink, joined: true },
  { id: 'c6', name: 'Computer Science', type: 'Department', members: 920, blurb: 'Announcements, notes and labs for CS students.', tone: c.violet, joined: true },
  { id: 'c7', name: 'Electronics', type: 'Department', members: 640, blurb: 'Circuits, signals and project showcases.', tone: c.cobalt, joined: false },
  { id: 'c8', name: 'Design', type: 'Department', members: 310, blurb: 'Studio crits, portfolios and design weeks.', tone: c.lime, joined: false },
]

export const initialPeople = [
  { id: 'u1', name: 'Simran Kaur', username: 'simran.k', department: 'Electronics', year: '3rd year', following: false },
  { id: 'u2', name: 'Rohan Mehta', username: 'rohan.m', department: 'Mechanical', year: '2nd year', following: false },
  { id: 'u3', name: 'Ananya Verma', username: 'ananya.v', department: 'Computer Science', year: '4th year', following: true },
  { id: 'u4', name: 'Kabir Singh', username: 'kabir.s', department: 'Design', year: '1st year', following: false },
  { id: 'u5', name: 'Meera Nair', username: 'meera.n', department: 'Management', year: 'Postgraduate', following: false },
]

export const trendingTags = [
  { tag: 'HackLoop', posts: 412 },
  { tag: 'CareerPrep', posts: 358 },
  { tag: 'CampusEvents', posts: 296 },
  { tag: 'StudyNotes', posts: 187 },
  { tag: 'Internships', posts: 142 },
]

export const initialNotifications = [
  { id: 'n1', type: 'like', actor: 'Simran Kaur', text: 'liked your post about the new block.', minutesAgo: 6, read: false },
  { id: 'n2', type: 'comment', actor: 'Rohan Mehta', text: 'commented: "Count me in for the hackathon."', minutesAgo: 42, read: false },
  { id: 'n3', type: 'follow', actor: 'Kabir Singh', text: 'started following you.', minutesAgo: 120, read: false },
  { id: 'n4', type: 'event', actor: 'Coding Club', text: 'HackLoop 2026 registrations close in 3 days.', minutesAgo: 300, read: true },
  { id: 'n5', type: 'mention', actor: 'Ananya Verma', text: 'mentioned you in a post about DSA prep.', minutesAgo: 1200, read: true },
  { id: 'n6', type: 'like', actor: 'Meera Nair', text: 'liked your HackLoop teammate post.', minutesAgo: 2600, read: true },
]
