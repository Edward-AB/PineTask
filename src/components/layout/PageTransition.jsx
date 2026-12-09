/** Fades a page in over 200ms (`.page-enter` in animations.css). */
export default function PageTransition({ children }) {
  return <div className="page-enter">{children}</div>;
}
