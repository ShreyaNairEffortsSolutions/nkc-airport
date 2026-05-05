'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Magnetic from './Magnetic';
import { useI18n } from './I18n';

const PLACEHOLDERS = [
  'Get gate change alerts...',
  'Get duty-free offers...',
  'Get destination news...',
  'your.email@domain.com',
];

export default function Newsletter() {
  const { t } = useI18n();
  const [phIndex, setPhIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setPhIndex((i) => (i + 1) % PLACEHOLDERS.length), 2800);
    return () => clearInterval(id);
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setEmail(''); }, 3200);
  };

  return (
    <section className="newsletter">
      <div className="newsletter-inner">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false }} transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}>
          <div className="kicker">{t.newsletter.kicker}</div>
          <h3 style={{ marginTop: 16 }}>
            {t.newsletter.title}<em>{t.newsletter.titleEm}</em>
          </h3>
          <p>{t.newsletter.body}</p>
        </motion.div>
        <motion.form className={`news-form ${submitted ? 'is-success' : ''}`} onSubmit={onSubmit} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false }} transition={{ duration: 0.9, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}>
          <div className="news-form-input">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label={t.newsletter.placeholder}
              placeholder=" "
            />
            <AnimatePresence mode="wait">
              {!email && (
                <motion.span
                  key={phIndex}
                  className="news-form-ph"
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  {PLACEHOLDERS[phIndex]}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <Magnetic as="button" type="submit" className="news-form-btn" strength={0.25} disabled={submitted}>
            <AnimatePresence mode="wait" initial={false}>
              {submitted ? (
                <motion.span key="ok" className="news-form-ok" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ duration: 0.35 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  Subscribed
                </motion.span>
              ) : (
                <motion.span key="lbl" initial={{ y: 4, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -4, opacity: 0 }} transition={{ duration: 0.25 }}>
                  {t.newsletter.button}
                </motion.span>
              )}
            </AnimatePresence>
          </Magnetic>
        </motion.form>
      </div>
    </section>
  );
}
