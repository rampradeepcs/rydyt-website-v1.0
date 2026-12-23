export const APP_STORE_URL = 'https://apps.apple.com/in/app/rydyt/id6575364023'
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.moaiconsulting.rydyt&pcampaignid=web_share'
export const EMAIL = 'hello@rydyt.com'

export const NAV = [
  { label: 'On the bars', href: '#bars' },
  { label: 'The night', href: '#night' },
  { label: 'SOS', href: '#sos' },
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

export type NightEvent = { at: number; time: string; title: string; body: string; image: string; alt: string }

/* `at` is the position along the night, 0 to 1. See scenes/Trails.tsx for the lines themselves. */
export const NIGHT: NightEvent[] = [
  { at: 0.06, time: '7:20 pm', title: 'Six bikes, one line', body: 'Everyone leaves Salem on the same route and hears the same next turn.', image: '/assets/hud-dashboard.webp', alt: 'Rydyt dashboard with the next turn, speed and weather' },
  { at: 0.27, time: '9:05 pm', title: 'Ravi needs fuel', body: 'One pin marks the stop. It lands on six phones, and nobody rides past it.', image: '/assets/hud-pinmap.webp', alt: 'Rydyt pin menu beside the live route' },
  { at: 0.5, time: '11:48 pm', title: 'The ghat splits the group', body: 'Two riders drop 2.4 km back in the hairpins. They are still on the map, so the front waits at the next safe place.', image: '/assets/hud-riders.webp', alt: 'Rydyt map with the live position of each rider' },
  { at: 0.84, time: '2:20 am', title: 'Rain, and a call ahead', body: 'The first bike to hit wet road tells the rest on the intercom. The line stretches, then closes.', image: '/assets/hud-call.webp', alt: 'Rydyt dashboard with the group intercom ready to join' },
]

export const HUD = [
  { title: 'Ride stats', body: 'Speed, altitude and weather in numbers you can read with one glance.', video: '/assets/hud-stats.mp4' },
  { title: 'Intercom', body: 'One tap joins the group call.', video: '/assets/hud-intercom.mp4' },
  { title: 'SOS', body: 'Always on screen, one thumb away.', video: '/assets/hud-sosbar.mp4' },
  { title: 'Pins', body: 'Mark a hazard or a stop for everyone behind you.', video: '/assets/hud-regroup.mp4' },
]

export const FEATURES = [
  { title: 'Today’s ride', body: 'Quick actions, upcoming rides and bike logs on one home screen.', src: '/assets/app-home.webp', alt: 'Rydyt home screen with quick actions and upcoming rides' },
  { title: 'Group chat', body: 'Keep each ride, club and city in its own conversation.', src: '/assets/app-chat.webp', alt: 'Rydyt chat list with ride groups' },
  { title: 'Events nearby', body: 'Track days, breakfast runs and expeditions you can book in the app.', src: '/assets/app-events.webp', alt: 'Rydyt events screen' },
  { title: 'Your garage', body: 'Services, logs and documents, stored per bike.', src: '/assets/app-garage.webp', alt: 'Rydyt garage screen showing a Royal Enfield Himalayan' },
  { title: 'Ride history', body: 'Distance, time, speed and elevation for each day.', src: '/assets/ride-summary.mp4', alt: 'Rydyt ride summary for Coimbatore to Karur' },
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

export const SOCIALS = [
  { name: 'Instagram', href: 'https://www.instagram.com/rydyt.app/' },
  { name: 'Facebook', href: 'https://www.facebook.com/people/Rydyt/61566262581673/' },
  { name: 'X', href: 'https://x.com/rydytapp' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/rydyt' },
]
