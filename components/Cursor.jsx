'use client';
import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.4 });
  const rx = useSpring(x, { stiffness: 110, damping: 18, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 110, damping: 18, mass: 0.6 });
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;
    setEnabled(true);
    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const onOver = (e) => {
      const t = e.target;
      if (t && (t.closest('a, button, [data-cursor="hover"], input, .toggles button, .lang button, .svc-card, .alert-card, .dest, .side-card, .featured'))) {
        setHover(true);
      } else {
        setHover(false);
      }
    };
    const onLeave = () => setVisible(false);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    document.documentElement.classList.add('has-custom-cursor');
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mouseleave', onLeave);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [x, y, visible]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className={`cursor-ring ${hover ? 'is-hover' : ''} ${visible ? 'is-visible' : ''}`}
        style={{ x: rx, y: ry }}
      />
      <motion.div
        aria-hidden
        className={`cursor-dot ${visible ? 'is-visible' : ''}`}
        style={{ x: sx, y: sy }}
      />
    </>
  );
}
