/** A warm shimmer block (`.skeleton` in animations.css) shown while content loads. */
export default function LoadingSkeleton({ width = '100%', height = 16, style }) {
  return <div className="skeleton" aria-hidden="true" style={{ width, height, ...style }} />;
}
