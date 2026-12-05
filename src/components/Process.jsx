import { InView } from './motion-primitives/in-view'
import { TextEffect } from './motion-primitives/text-effect'

/**
 * Process - big numbered rows with scroll reveal and a hover state.
 * Motion Primitives: InView, TextEffect.  Placeholder copy.
 */
const steps = [
  { title: 'Discover', text: 'We learn the goal, the audience and what should feel different.' },
  { title: 'Design', text: 'Directions, palette and type, then one chosen and refined.' },
  { title: 'Build', text: 'React, Tailwind and Motion, tuned for speed on every device.' },
  { title: 'Launch', text: 'Tested, accessible and ready, with room to keep evolving.' },
]

export default function Process() {
  return (
    <section id="process" className="bg-background py-24 md:py-36">
      <div className="container">
        <TextEffect per="word" preset="slide" as="h2" className="max-w-2xl font-display text-5xl leading-[0.95] tracking-tightest md:text-7xl">
          From idea to launch in four moves.
        </TextEffect>

        <ol className="mt-14 divide-y divide-text/15 border-y border-text/15 md:mt-20">
          {steps.map((s, i) => (
            <li key={s.title}>
              <InView
                variants={{ hidden: { opacity: 0, x: -24 }, visible: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.6, delay: 0.05 * i, ease: 'easeOut' }}
                viewOptions={{ once: true, margin: '0px 0px -10% 0px' }}
              >
                <div className="group grid items-baseline gap-2 py-8 transition-colors duration-300 hover:bg-secondary md:grid-cols-12 md:gap-6 md:px-4">
                  <span className="text-sm text-text/60 md:col-span-1">0{i + 1}</span>
                  <h3 className="font-display text-4xl tracking-tightest transition-transform duration-300 group-hover:translate-x-2 md:col-span-5 md:text-6xl">
                    {s.title}
                  </h3>
                  <p className="text-base text-text/80 md:col-span-5 md:col-start-8">{s.text}</p>
                </div>
              </InView>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
