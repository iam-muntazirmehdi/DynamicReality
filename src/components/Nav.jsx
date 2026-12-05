import { Magnetic } from './motion-primitives/magnetic'

/**
 * Top navigation. Sits over the dark hero, so it uses light (background) text.
 * Motion Primitives: Magnetic on the CTA link.
 */
const links = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="container flex items-center justify-between py-6 text-background" aria-label="Main">
        <a href="#top" className="font-display text-2xl tracking-tightest">
          Dynamic Reality
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative py-1 after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <Magnetic intensity={0.4} range={120}>
          <a
            href="#contact"
            className="inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-text transition-transform duration-200 active:scale-95"
          >
            Start a project
          </a>
        </Magnetic>
      </nav>
    </header>
  )
}
