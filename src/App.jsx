import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Waves from './components/Waves.jsx'
import Marquee from './components/Marquee.jsx'
import Services from './components/Services.jsx'
import Process from './components/Process.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        {/* Wave divider: hero (accent) flowing into the light page */}
        <Waves className="bg-accent" />
        <Marquee />
        <Services />
        <Process />
      </main>
      <Contact />
    </>
  )
}
