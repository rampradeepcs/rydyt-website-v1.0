# Rydyt website: V2, dusk to dawn

Dark, story-led home page served at `/v2/`. React + TypeScript + Vite; the only animation library is `motion`.

**Positioning:** navigation is built for one driver, Rydyt is built for the group.

**Storyboard** (one night ride, in `src/scenes/`)
1. `Dusk` 6:40 pm. Hold to ride. Let go and the headline comes apart as you drop back.
2. `Braid` maps, chat and calls tangle, then become one road.
3. `Bars` drawn handlebar with the real app running on it.
4. `Trails` six light trails show each rider's distance behind the leader.
5. `Sos` 3:37 am. Hold the button and the group turns around.
6. `Home` stats, riders, app screens, stories.
7. `Dawn` 5:58 am. The same road, everyone together. Get the app.

`src/road.ts` draws the road on a canvas. `src/content.ts` holds copy, stats, quotes and links.
The blog and legal pages in `public/` are unchanged from the original site.

## Run
`npm install && npm run dev` here serves `/v2/` on its own. Running `../rydyt-website-corporate-v1` serves `/v0/`, `/v1/` and `/v2/` together.
