import { Magnetic } from './motion-primitives/magnetic'
import { InView } from './motion-primitives/in-view'
import BlurText from './react-bits/BlurText'
import Waves from './Waves'

/**
 * Closing call to action + footer.
 * React Bits: BlurText  |  Motion Primitives: Magnetic, InView
 * Email is a placeholder - swap for the client's real address.
 */
export default function Contact() {
  return (
    <>
      <Waves flip className="bg-accent" />
      <section id="contact" className="bg-accent pb-24 pt-8 text-background md:pb-32">
        <div className="container">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">Let's talk</p>
          <h2 className="mt-4 font-display text-[clamp(3rem,10vw,8rem)] leading-[0.92] tracking-tightest">
            <BlurText text="Got something" animateBy="words" className="justify-start" />
            <BlurText text="different in mind?" animateBy="words" className="justify-start italic text-primary" />
          </h2>

          <InView variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.7 }} viewOptions={{ once: true }}>
            <div className="mt-12">
              <Magnetic intensity={0.6} range={160}>
                <a
                  href="mailto:hello@example.com"
                  className="inline-block rounded-full bg-primary px-9 py-5 text-base font-medium text-text transition-transform duration-200 active:scale-95"
                >
                  hello@example.com
                </a>
              </Magnetic>
            </div>
          </InView>

          <footer className="mt-24 flex flex-col gap-2 border-t border-background/20 pt-6 text-sm text-secondary md:flex-row md:justify-between">
            <span>© {new Date().getFullYear()} Dynamic Reality</span>
            <span>Built with React, Tailwind and Motion</span>
          </footer>
        </div>
      </section>
    </>
  )
}
