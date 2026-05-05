'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useI18n } from './I18n';

export default function PageNav({ active, overlay = false }) {
  const { t, lang, setLang } = useI18n();
  const items = [
    { key: 'home', label: t.nav.home, href: '/' },
    { key: 'flights', label: t.nav.flights, href: '/flights' },
    { key: 'services', label: t.nav.services, href: '/services' },
    { key: 'travel', label: t.nav.travel, href: '/airport-info' },
    { key: 'news', label: t.nav.news, href: '/news' },
    { key: 'alerts', label: t.nav.alerts, href: '/alerts' },
    { key: 'about', label: t.nav.about, href: '/about' },
    { key: 'contact', label: t.nav.contact, href: '/contact' },
  ];

  return (
    <motion.nav
      className={`page-nav${overlay ? ' page-nav-overlay' : ''}`}
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="page-nav-inner">
        <Link href="/" className="logo" aria-label="Nouakchott-Oumtounsy International Airport">
          <img src="/logo.png" alt="Nouakchott-Oumtounsy International Airport" fetchPriority="high" />
        </Link>
        <div className="nav-links">
          {items.map((l, i) => (
            <Link key={l.key} href={l.href} className={l.key === active ? 'active' : ''}>
              {i > 0 && <span className="ndot" />}
              {l.label}
            </Link>
          ))}
        </div>
        <div className="nav-right">
          <span className="cta-call">+222&nbsp;45&nbsp;25&nbsp;25</span>
          <div className="lang">
            {['ar', 'fr', 'en'].map((c) => (
              <button key={c} className={lang === c ? 'on' : ''} onClick={() => setLang(c)}>
                {c.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
