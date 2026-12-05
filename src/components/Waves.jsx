/**
 * Layered-wave section divider (inline SVG, Haikei "layered waves" style).
 * Colors come from Tailwind text-* classes via currentColor, so they stay on-palette.
 *
 * Props:
 *  - className: set the background of the section ABOVE (e.g. "bg-accent")
 *  - flip: mirror vertically (use when the next section is the dark one)
 */
export default function Waves({ className = '', flip = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      className={`block w-full h-16 md:h-28 ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <path
        className="text-primary"
        fill="currentColor"
        fillOpacity="0.9"
        d="M0 64L60 74.7C120 85 240 107 360 101.3C480 96 600 64 720 58.7C840 53 960 75 1080 90.7C1200 107 1320 117 1380 122.7L1440 128V160H0Z"
      />
      <path
        className="text-secondary"
        fill="currentColor"
        d="M0 96L60 93.3C120 91 240 85 360 98.7C480 112 600 144 720 141.3C840 139 960 101 1080 90.7C1200 80 1320 96 1380 104L1440 112V160H0Z"
      />
      <path
        className="text-background"
        fill="currentColor"
        d="M0 128L60 125.3C120 123 240 117 360 120C480 123 600 133 720 138.7C840 144 960 144 1080 136C1200 128 1320 112 1380 104L1440 96V160H0Z"
      />
    </svg>
  )
}
