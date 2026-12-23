import { MotionConfig } from 'motion/react'
import Header from './scenes/Header'
import Dusk from './scenes/Dusk'
import Braid from './scenes/Braid'
import Bars from './scenes/Bars'
import Trails from './scenes/Trails'
import Sos from './scenes/Sos'
import Home from './scenes/Home'
import Dawn from './scenes/Dawn'

/* One night ride, dusk to dawn. The order of these scenes is the story. */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Dusk />
        <Braid />
        <Bars />
        <Trails />
        <Sos />
        <Home />
        <Dawn />
      </main>
    </MotionConfig>
  )
}
