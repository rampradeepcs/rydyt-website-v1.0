import { MotionConfig } from 'motion/react'
import Header from './components/Header'
import Hero from './components/Hero'
import Problems from './components/Problems'
import RideDay from './components/RideDay'
import Hud from './components/Hud'
import Features from './components/Features'
import Riders from './components/Riders'
import Stories from './components/Stories'
import GetApp from './components/GetApp'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Problems />
        <RideDay />
        <Hud />
        <Features />
        <Riders />
        <Stories />
        <GetApp />
      </main>
      <Footer />
    </MotionConfig>
  )
}
