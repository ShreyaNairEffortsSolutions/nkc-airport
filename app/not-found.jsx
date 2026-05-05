'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found — NKC Airport';
  }, []);

  return (
    <main
      style={{
        minHeight: '100vh',
        background: 'var(--navy)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.5rem',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      {/* Runway light strip */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
          transformOrigin: 'left',
        }}
      />

      {/* Aircraft silhouette */}
      <motion.svg
        viewBox="0 0 80 80"
        width={80}
        height={80}
        fill="none"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 0.35, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        style={{ color: 'var(--gold)' }}
      >
        <path
          d="M40 12 L56 38 L72 42 L56 46 L52 68 L40 60 L28 68 L24 46 L8 42 L24 38 Z"
          fill="currentColor"
        />
      </motion.svg>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(5rem, 18vw, 10rem)',
            fontWeight: 300,
            lineHeight: 1,
            color: 'var(--gold)',
            letterSpacing: '-0.03em',
          }}
        >
          404
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.25rem, 4vw, 2rem)',
            fontWeight: 400,
            color: 'var(--off)',
            letterSpacing: '0.02em',
          }}
        >
          Destination not found.
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: '0.9375rem',
            color: 'var(--muted)',
            maxWidth: '38ch',
          }}
        >
          This route doesn&apos;t appear on our manifest. Please return to the terminal.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.6 }}
        style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '0.5rem' }}
      >
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.7rem 1.5rem',
            background: 'var(--gold)',
            color: 'var(--navy)',
            fontFamily: 'var(--font-ui)',
            fontSize: '0.875rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            borderRadius: 2,
          }}
        >
          ← Return Home
        </Link>
        <Link
          href="/flights"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.7rem 1.5rem',
            border: '1px solid rgba(200,146,42,0.3)',
            color: 'var(--gold-2)',
            fontFamily: 'var(--font-ui)',
            fontSize: '0.875rem',
            fontWeight: 500,
            letterSpacing: '0.06em',
            textDecoration: 'none',
            borderRadius: 2,
          }}
        >
          View Flights
        </Link>
      </motion.div>
    </main>
  );
}
