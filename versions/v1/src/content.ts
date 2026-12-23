export const APP_STORE_URL = 'https://apps.apple.com/in/app/rydyt/id6575364023'
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.moaiconsulting.rydyt&pcampaignid=web_share'
export const EMAIL = 'hello@rydyt.com'

export const NAV = [
  { label: 'The ride', href: '#ride' },
  { label: 'HUD mode', href: '#hud' },
  { label: 'Features', href: '#features' },
  { label: 'Riders', href: '#riders' },
  { label: 'Stories', href: '#stories' },
]

/* Carried over from the previous site. Confirm before publishing. */
export const STATS = [
  { value: 1.2, decimals: 1, suffix: 'M', label: 'kilometres tracked' },
  { value: 48, decimals: 0, suffix: 'K', label: 'rides completed' },
  { value: 320, decimals: 0, suffix: '+', label: 'riding communities' },
  { value: 12, decimals: 0, suffix: '', label: 'countries' },
  { value: 8.6, decimals: 1, suffix: 'K', label: 'curated routes' },
]

export const PROBLEMS = [
  { pain: 'One wrong exit and the group splits', fix: 'Every rider sees the same turn at the same time.' },
  { pain: 'Hand signals stop working past 60 km/h', fix: 'Group voice intercom, with no extra hardware to buy.' },
  { pain: 'Nobody planned the fuel stop', fix: 'Pin a stop and the whole group gets the detour.' },
  { pain: 'Rain catches half the convoy', fix: 'A weather alert goes out to everyone on the route.' },
  { pain: 'A fall at the back goes unnoticed', fix: 'Crash detection and SOS alert the group with a location.' },
]

export type Chapter = {
  time: string
  title: string
  body: string
  alert: string
  tone: 'ok' | 'warn' | 'danger'
  image?: string
  alt?: string
}

export const CHAPTERS: Chapter[] = [
  {
    time: '07:12',
    title: 'Roll out together',
    body: 'Six bikes leave Salem on one route. Every turn is already agreed on, and every phone shows the same next instruction.',
    alert: 'Ride started. 6 riders synced.',
    tone: 'ok',
  },
  {
    time: '09:05',
    title: 'Plan the fuel stop',
    body: 'Ravi has 38 km of range left. A stop is pinned 12 km ahead and the detour reaches the whole group.',
    alert: 'Fuel stop added for all riders.',
    tone: 'warn',
    image: '/assets/hud-pinmap.webp',
    alt: 'Rydyt pin menu open beside the live route map',
  },
  {
    time: '11:48',
    title: 'See the split as it happens',
    body: 'Hairpins stretch the line and two riders fall behind. They stay on the map, and a regroup point goes up ahead.',
    alert: 'Group split. Regroup point set.',
    tone: 'warn',
    image: '/assets/hud-riders.webp',
    alt: 'Rydyt map showing the live position of each rider',
  },
  {
    time: '14:20',
    title: 'Pass the word about rain',
    body: 'Weather closes in over the valley road. The warning goes out on the intercom before the first bike reaches it.',
    alert: 'Rain in 3 km. Broadcast sent.',
    tone: 'warn',
    image: '/assets/hud-call.webp',
    alt: 'Rydyt dashboard with the group intercom ready to join',
  },
  {
    time: '19:37',
    title: 'Answer an SOS',
    body: 'Ram goes down at low speed at the back of the group. His location is shared with every rider, and they turn around.',
    alert: 'SOS from Ram. Location shared.',
    tone: 'danger',
    image: '/assets/hud-sos.webp',
    alt: 'Rydyt emergency screen with a large SOS button',
  },
  {
    time: '21:02',
    title: 'Arrive with everyone',
    body: 'Six riders left Salem and six reach Vellore. Distance, speed, stops and route are saved for the group.',
    alert: 'Destination reached. 6 of 6 arrived.',
    tone: 'ok',
  },
]

export const HUD = [
  { title: 'Ride stats', body: 'Speed, altitude and weather, sized to read at a glance.', video: '/assets/hud-stats.mp4' },
  { title: 'Intercom', body: 'Join the group call with one tap. No headset pairing between bikes.', video: '/assets/hud-intercom.mp4' },
  { title: 'SOS', body: 'The emergency button stays on screen, one thumb away.', video: '/assets/hud-sosbar.mp4' },
  { title: 'Pins', body: 'Mark a hazard or a stop and everyone behind you sees it.', video: '/assets/hud-regroup.mp4' },
]

export const FEATURES = [
  { title: 'Everything for today’s ride', body: 'Quick actions, upcoming rides and bike logs on one home screen.', src: '/assets/app-home.webp', alt: 'Rydyt home screen with quick actions and upcoming rides' },
  { title: 'A chat for every group', body: 'Keep each ride, club and city in its own conversation.', src: '/assets/app-chat.webp', alt: 'Rydyt chat list with ride groups' },
  { title: 'Find events nearby', body: 'Track days, breakfast runs and expeditions you can book in the app.', src: '/assets/app-events.webp', alt: 'Rydyt events screen' },
  { title: 'Your bikes on record', body: 'Services, logs and documents, stored per bike.', src: '/assets/app-garage.webp', alt: 'Rydyt garage screen showing a Royal Enfield Himalayan' },
  { title: 'Review every ride', body: 'Distance, time, speed and elevation for each day.', src: '/assets/ride-summary.mp4', alt: 'Rydyt ride summary for Coimbatore to Karur' },
]

export const LEAD_QUOTE = {
  name: 'Kartik Lanka',
  city: 'Hyderabad',
  img: '/assets/riders/kartik_l.jpg',
  quote:
    'As a group ride organizer, Rydyt is a game-changer. Planning routes, tracking riders, and staying connected has never been easier. It’s become our club’s go-to app!',
}

export const QUOTES = [
  { name: 'Rampradeep', city: 'Gandhinagar', img: '/assets/riders/rampradeep.png', quote: 'Planning group rides used to be a headache. With Rydyt’s event features, it’s become a breeze. Our club’s attendance has soared since we started using it!' },
  { name: 'David Dawson', city: 'Hyderabad', img: '/assets/riders/david_dawson.jpg', quote: 'Rydyt’s Ride Mode is a lifesaver on long trips. Easy navigation and quick access to SOS have made my tours safer and more enjoyable. Can’t imagine riding without it now!' },
  { name: 'Premson R', city: 'Hyderabad', img: '/assets/riders/premson_r.jpg', quote: 'Rydyt’s ride tracking and maintenance logs keep me on top of my bike’s health. Plus, the events feature helped me discover local meetups. It’s a must-have for any serious rider!' },
  { name: 'Vikram James', city: 'Hyderabad', img: '/assets/riders/vikram_james.jpg', quote: 'As a new rider, Rydyt’s community has been incredibly welcoming. The app’s features have boosted my confidence and skills. It’s like having a mentor on every ride!' },
  { name: 'Arjun Singh', city: 'Hyderabad', img: '/assets/riders/arjun_singh.jpg', quote: 'Rydyt turned my daily commute into a fun challenge. Competing on leaderboards with fellow city riders adds excitement to my routine. It’s made me a more engaged rider!' },
  { name: 'Shivaji Rao', city: 'Hyderabad', img: '/assets/riders/shivaji.jpg', quote: 'Rydyt’s chat feature connected me with riders who share my passion. Now, I always have a crew ready for impromptu rides. It’s more than an app - it’s a riding community!' },
]

export const POSTS = [
  { slug: 'singleday-vs-multiday-rides-what-changes', category: 'Touring', title: 'Single-Day vs Multi-Day Rides: What Changes?', excerpt: 'Packing essentials, route planning, bike preparation and safety tips for rides of any length.', img: '/assets/blog/e01b26dd4910.webp', date: 'July 14, 2026' },
  { slug: 'managing-fuel-stops-breaks-and-rest-stops-efficiently', category: 'Planning and safety', title: 'Managing Fuel Stops, Breaks, and Rest Stops Efficiently', excerpt: '', img: '/assets/blog/08fd23d0eaa5.webp', date: 'July 14, 2026' },
  { slug: 'planning-a-monsoon-motorcycle-trip', category: 'Seasonal riding', title: 'Planning a Monsoon Motorcycle Trip', excerpt: '', img: '/assets/blog/cce230c03974.webp', date: 'July 14, 2026' },
]

export const STEPS = [
  { title: 'Create the ride', body: 'Set the route, the pace and the stops.' },
  { title: 'Invite your riders', body: 'Send one link to the whole group.' },
  { title: 'Ride in sync', body: 'Navigation, tracking and intercom start together.' },
]

export const SOCIALS = [
  { name: 'Instagram', href: 'https://www.instagram.com/rydyt.app/' },
  { name: 'Facebook', href: 'https://www.facebook.com/people/Rydyt/61566262581673/' },
  { name: 'X', href: 'https://x.com/rydytapp' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/rydyt' },
]
