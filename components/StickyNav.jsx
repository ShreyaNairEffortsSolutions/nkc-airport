'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useI18n } from './I18n';

export default function StickyNav() {
  const { t, lang, setLang } = useI18n();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const items = [
    { key: 'home', label: t.nav.home, href: '/' },
    { key: 'flights', label: t.nav.flights, href: '/flights' },
    { key: 'services', label: t.nav.services, href: '/services' },
    { key: 'travel', label: t.nav.travel, href: '/airport-info' },
    { key: 'news', label: t.nav.news, href: '/news' },
    { key: 'alerts', label: t.nav.alerts, href: '/alerts' },
    { key: 'about', label: t.nav.about, href: '/#about' },
    { key: 'contact', label: t.nav.contact, href: '/contact' },
  ];

  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          className="sticky-nav"
          initial={{ y: -64, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -64, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="sticky-nav-inner">
            <a href="/" className="sticky-logo" aria-label="NKC">
              <img src="/logo.png" alt="Nouakchott-Oumtounsy International Airport" />
            </a>
            <nav className="sticky-links">
              {items.map((l) => (
                <a key={l.key} href={l.href}>{l.label}</a>
              ))}
            </nav>
            <div className="sticky-right">
              <div className="lang sticky-lang">
                {['ar', 'fr', 'en'].map((c) => (
                  <button key={c} className={lang === c ? 'on' : ''} onClick={() => setLang(c)}>{c.toUpperCase()}</button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
