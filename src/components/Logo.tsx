/**
 * The mark: a red disc with a white horizon and a yellow sun rising out of it.
 * Straight from the design's own inline SVG, so the header, the favicon and
 * the apple icon all draw the same thing.
 */
export default function Logo({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 38 38" aria-hidden="true">
      <circle cx="19" cy="19" r="19" fill="#d02145" />
      <path d="M5 26a14 14 0 0 1 28 0z" fill="#fff" />
      <path d="M15 26a14 14 0 0 1 4-14 14 14 0 0 1 4 14z" fill="#ffcb2e" />
    </svg>
  )
}
