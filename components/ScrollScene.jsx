'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Apple-style scroll-linked element.
 * Animates scale, translateY, and opacity continuously as the element passes through the viewport.
 *
 * Props:
 *  - mode: 'zoom' (default — scales up to 1, then holds, then fades away)
 *          'pan'  (drifts upward as you scroll, parallax)
 *          'reveal' (scales 0.86 → 1 + opacity 0 → 1 on enter, then holds)
 *          'pinch' (zooms in then back out, peak in middle of viewport)
 *  - amount: intensity multiplier (default 1)
 *  - as: element tag (default 'div')
 *  - offset: framer-motion useScroll offset
 */
export default function ScrollScene({
  children,
  mode = 'zoom',
  amount = 1,
  as: Tag = 'div',
  className = '',
  style = {},
  offset = ['start end', 'end start'],
  ...rest
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });

  const sp = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 });

  // configurations per mode — kept subtle so layout doesn't appear blank during entry
  const configs = {
    zoom: {
      scale: useTransform(sp, [0, 0.4, 0.7, 1], [0.96, 1, 1, 1.02]),
      y: useTransform(sp, [0, 0.5, 1], [20 * amount, 0, -14 * amount]),
      opacity: useTransform(sp, [0, 0.1, 0.9, 1], [0.55, 1, 1, 0.85]),
    },
    pan: {
      scale: useTransform(sp, [0, 1], [1, 1]),
      y: useTransform(sp, [0, 1], [24 * amount, -24 * amount]),
      opacity: useTransform(sp, [0, 0.15, 0.85, 1], [0.7, 1, 1, 0.8]),
    },
    reveal: {
      scale: useTransform(sp, [0, 0.35, 1], [0.96, 1, 1]),
      y: useTransform(sp, [0, 0.35, 1], [18 * amount, 0, 0]),
      opacity: useTransform(sp, [0, 0.2, 1], [0.5, 1, 1]),
    },
    pinch: {
      scale: useTransform(sp, [0, 0.5, 1], [0.97, 1.02, 0.98]),
      y: useTransform(sp, [0, 0.5, 1], [16 * amount, 0, -16 * amount]),
      opacity: useTransform(sp, [0, 0.15, 0.85, 1], [0.6, 1, 1, 0.85]),
    },
  };

  const c = configs[mode] || configs.zoom;
  const Comp = motion[Tag] || motion.div;

  if (reduced) {
    const Plain = Tag;
    return (
      <Plain ref={ref} className={className} style={{ position: 'relative', ...style }} {...rest}>
        {children}
      </Plain>
    );
  }

  return (
    <Comp
      ref={ref}
      className={className}
      style={{ position: 'relative', ...style, scale: c.scale, y: c.y, opacity: c.opacity, willChange: 'transform, opacity' }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
