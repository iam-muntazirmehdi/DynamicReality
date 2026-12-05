import { motion } from 'framer-motion'

/**
 * Starter hero (placeholder for the chosen concept).
 * Asymmetric layout: oversized headline left, supporting copy bottom-right.
 */
const line = {
  hidden: { y: '110%' },
  show: (i) => ({
    y: 0,
    transition: { duration: 0.9, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Hero() {
  return (
    <section className="container min-h-screen flex flex-col justify-between py-10">
      <nav className="flex items-center justify-between text-sm" aria-label="Main">
        <span className="font-semibold">Dynamic Reality</span>
        <a href="#contact" className="underline underline-offset-4 hover:text-primary transition-colors">
          Start a project
        </a>
      </nav>

      <h1 className="text-[clamp(3.5rem,13vw,11rem)] leading-[0.88]">
        {['Not a', 'template.'].map((t, i) => (
          <span key={t} className="block overflow-hidden">
            <motion.span className="block" variants={line} custom={i} initial="hidden" animate="show">
              {t}
            </motion.span>
          </span>
        ))}
      </h1>

      <p className="max-w-sm self-end text-base md:text-lg">
        A website that moves, reacts and feels alive. Direction pending client choice.
      </p>
    </section>
  )
}
