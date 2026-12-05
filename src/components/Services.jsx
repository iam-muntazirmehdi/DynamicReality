import SpotlightCard from './react-bits/SpotlightCard'
import { Tilt } from './motion-primitives/tilt'
import { InView } from './motion-primitives/in-view'
import { palette } from '../lib/palette'

/**
 * Services - three cards on the dark accent surface.
 * React Bits: SpotlightCard (cursor light)  |  Motion Primitives: Tilt (3D hover), InView (scroll reveal)
 * NOTE: copy is placeholder until the client defines the offer.
 */
const services = [
  { n: '01', title: 'Motion websites', text: 'Hero scenes, scroll stories and micro-interactions that make a brand feel alive.' },
  { n: '02', title: 'Product interfaces', text: 'Dashboards and app screens with clear hierarchy and fluid, purposeful movement.' },
  { n: '03', title: 'Design systems', text: 'Palette, type and component rules so every page stays consistent as you grow.' },
]

export default function Services() {
  return (
    <section id="services" className="bg-accent py-24 text-background md:py-36">
      <div className="container">
        <InView variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.7, ease: 'easeOut' }} viewOptions={{ once: true, margin: '0px 0px -15% 0px' }}>
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">What we do</p>
          <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[0.95] tracking-tightest md:text-7xl">
            Built to move people, not just to be looked at.
          </h2>
        </InView>

        <ul className="mt-14 grid gap-6 md:mt-20 md:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.n}>
              <InView
                variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: 'easeOut' }}
                viewOptions={{ once: true, margin: '0px 0px -10% 0px' }}
              >
                <Tilt rotationFactor={8} isRevese>
                  <SpotlightCard
                    theme="dark"
                    spotlightColor={palette.primary}
                    intensity={0.35}
                    style={{ '--spotlight-card-surface': palette.text }}
                    className="flex min-h-[320px] flex-col justify-between"
                  >
                    <span className="font-display text-5xl text-primary">{s.n}</span>
                    <div>
                      <h3 className="font-display text-3xl tracking-tightest">{s.title}</h3>
                      <p className="mt-3 text-sm text-secondary md:text-base">{s.text}</p>
                    </div>
                  </SpotlightCard>
                </Tilt>
              </InView>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
