import { InfiniteSlider } from './motion-primitives/infinite-slider'

/**
 * Looping keyword strip between hero and services.
 * Motion Primitives: InfiniteSlider (slows down on hover).
 */
const words = ['Motion', 'Interaction', 'Craft', 'Performance', 'Story', 'Detail']

export default function Marquee() {
  return (
    <div className="bg-background py-10 md:py-14" aria-hidden="true">
      <InfiniteSlider gap={48} speed={60} speedOnHover={20}>
        {words.map((w) => (
          <span key={w} className="font-display text-5xl tracking-tightest text-text md:text-7xl">
            {w}
            <span className="ml-12 text-primary">✦</span>
          </span>
        ))}
      </InfiniteSlider>
    </div>
  )
}
