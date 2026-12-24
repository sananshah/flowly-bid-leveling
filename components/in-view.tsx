"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * Sets data-inview on its element so CSS can play the reveal (see globals.css).
 * Server HTML has no attribute, which means the final state shows without JavaScript.
 */
export function InView({
  as: Tag = "div",
  threshold = 0.15,
  children,
  ...rest
}: { as?: ElementType; threshold?: number; children?: ReactNode } & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top <= window.innerHeight) return;
    el.dataset.inview = "false";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.inview = "true";
        io.disconnect();
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}
