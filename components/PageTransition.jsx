'use client';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

/**
 * Renders ONLY the route-sweep light-bar on path change. Children are not
 * wrapped in an opacity/y motion.div — that previously caused a full-page
 * blank flash on every navigation and made child whileInView reveals snap.
 * The sweep `motion.div` is keyed by pathname so React remounts it on each
 * navigation, which replays the keyframed initial animation.
 */
export default function PageTransition({ children }) {
  const pathname = usePathname();
  return (
    <>
      {children}
      <motion.div
        key={`sweep-${pathname}`}
        className="route-sweep"
        aria-hidden
        initial={{ x: '-110%' }}
        animate={{ x: '110%' }}
        transition={{ duration: 0.85, ease: [0.7, 0, 0.3, 1] }}
      />
    </>
  );
}
