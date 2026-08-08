import React, { useRef, useEffect, useState } from 'react';

/**
 * ScrollReveal — wraps children and animates them into view when they
 * enter the viewport.  Uses IntersectionObserver for performance.
 *
 * Props:
 *  - delay     (number, ms)   — stagger delay before animation starts
 *  - direction ('up'|'down'|'left'|'right'|'scale') — entrance direction
 *  - duration  (number, ms)   — animation duration
 *  - threshold (0-1)          — how much of the element must be visible
 *  - once      (bool)         — only animate once (default true)
 *  - className / style        — passed through to wrapper div
 */
export default function ScrollReveal({
  children,
  delay = 0,
  direction = 'up',
  duration = 600,
  threshold = 0.15,
  once = true,
  className = '',
  style = {},
  as: Tag = 'div',
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.unobserve(el);
  }, [threshold, once]);

  const directionMap = {
    up:    { from: 'translateY(32px)',  to: 'translateY(0)' },
    down:  { from: 'translateY(-32px)', to: 'translateY(0)' },
    left:  { from: 'translateX(32px)',  to: 'translateX(0)' },
    right: { from: 'translateX(-32px)', to: 'translateX(0)' },
    scale: { from: 'scale(0.92)',       to: 'scale(1)' },
  };

  const { from, to } = directionMap[direction] || directionMap.up;

  const revealStyle = {
    ...style,
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? to : from,
    transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
    willChange: 'opacity, transform',
  };

  return (
    <Tag ref={ref} className={className} style={revealStyle}>
      {children}
    </Tag>
  );
}
