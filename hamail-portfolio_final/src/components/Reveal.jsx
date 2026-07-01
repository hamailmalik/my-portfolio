import { useReveal } from "../hooks/useReveal";

/**
 * Wraps children in a scroll-triggered fade/rise reveal.
 * `delay` is in ms, applied via inline transition-delay.
 */
export default function Reveal({ children, delay = 0, as = "div", className = "" }) {
  const [ref, isVisible] = useReveal();
  const Tag = as;

  return (
    <Tag
      ref={ref}
      className={`reveal ${isVisible ? "is-visible" : ""} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
