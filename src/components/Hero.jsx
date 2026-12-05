import Aurora from './react-bits/Aurora'
import BlurText from './react-bits/BlurText'
import ShinyText from './react-bits/ShinyText'
import { TextEffect } from './motion-primitives/text-effect'
import { Magnetic } from './motion-primitives/magnetic'
import { palette } from '../lib/palette'

/**
 * Hero - asymmetric on purpose (not a centered headline + two buttons):
 * oversized headline anchored bottom-left, supporting copy and CTA on the right.
 *
 * React Bits: Aurora (background), BlurText (headline), ShinyText (eyebrow)
 * Motion Primitives: TextEffect (paragraph), Magnetic (CTA)
 */
export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-accent text-background">
      {/* Animated WebGL aurora - colors come from the palette */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Aurora
          colorStops={[palette.accent, palette.primary, palette.secondary]}
          amplitude={1.1}
          blend={0.6}
          speed={0.8}
          height={0.55}
          glow={0.7}
        />
      </div>

      <div className="container flex min-h-[100svh] flex-col justify-end pb-16 pt-32 md:pb-24">
        <ShinyText
          text="Interactive web studio"
          color={palette.secondary}
          shineColor={palette.background}
          speed={3}
          className="mb-6 text-xs font-medium uppercase tracking-[0.25em]"
        />

        <h1 className="font-display text-[clamp(3.25rem,12.5vw,10.5rem)] leading-[0.9] tracking-tightest">
          <BlurText text="Websites that" animateBy="words" delay={120} className="justify-start" />
          <BlurText text="feel alive." animateBy="words" delay={120} className="justify-start italic text-primary" />
        </h1>

        <div className="mt-10 grid items-end gap-8 md:mt-14 md:grid-cols-12">
          <TextEffect
            per="word"
            preset="fade-in-blur"
            delay={0.9}
            as="p"
            className="max-w-md text-base text-secondary md:col-span-5 md:col-start-8 md:text-lg"
          >
            Motion, depth and detail built into every scroll, hover and click. Made to be remembered, never templated.
          </TextEffect>

          <div className="md:col-span-5 md:col-start-8">
            <Magnetic intensity={0.5} range={140}>
              <a
                href="#services"
                className="group inline-flex items-center gap-3 rounded-full bg-background px-7 py-4 text-sm font-medium text-text transition-transform duration-200 active:scale-95"
              >
                See what we build
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  )
}
