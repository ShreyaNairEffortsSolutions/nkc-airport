'use client';
import { useRef, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import Magnetic from './Magnetic';
import { useI18n } from './I18n';
import useNouakchottTime from './useTime';
import useWeather from './useWeather';
import CountUp from './CountUp';
import { ALL_FLIGHTS } from '@/lib/flights';

const headlineParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.025, delayChildren: 0.4 } },
};
const headlineChar = {
  hidden: { y: '110%', opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.85, ease: [0.2, 0.8, 0.2, 1] } },
};
const splitChars = (text, keyPrefix = '') =>
  Array.from(text).map((ch, i) => (
    <span className="hl-char" key={`${keyPrefix}-${i}`}>
      <motion.span variants={headlineChar}>{ch === ' ' ? '\u00A0' : ch}</motion.span>
    </span>
  ));
const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] } },
});

export default function Hero() {
  const ref = useRef(null);
  const router = useRouter();
  const { lang, t, setLang } = useI18n();
  const time = useNouakchottTime(lang);
  const weather = useWeather(lang);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchDate, setSearchDate] = useState('');
  const [searchTerminal, setSearchTerminal] = useState('');

  // Live stats computed from mock data
  const today = new Date().toISOString().slice(0, 10);
  const todayFlights = useMemo(() => ALL_FLIGHTS.filter((f) => f.date === today), [today]);
  const totalToday = todayFlights.length;
  const arrivals = todayFlights.filter((f) => f.dir === 'arr').length;
  const departures = todayFlights.filter((f) => f.dir === 'dep').length;
  const onTimeCount = todayFlights.filter((f) => f.status === 'on-time' || f.status === 'landed' || f.status === 'boarding').length;
  const onTimePct = totalToday ? Math.round((onTimeCount / totalToday) * 100) : 0;
  const delayedOrCancelled = todayFlights.filter((f) => f.status === 'delayed' || f.status === 'cancelled').length;

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);
  const tintOpacity = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (searchDate) params.set('date', searchDate);
    if (searchTerminal) params.set('terminal', searchTerminal);
    router.push(`/flights${params.toString() ? '?' + params.toString() : ''}`);
  };

  const navItems = [
    { key: 'home', label: t.nav.home, href: '/', active: true },
    { key: 'flights', label: t.nav.flights, href: '/flights' },
    { key: 'services', label: t.nav.services, href: '/services' },
    { key: 'travel', label: t.nav.travel, href: '/airport-info' },
    { key: 'about', label: t.nav.about, href: '/about' },
    { key: 'contact', label: t.nav.contact, href: '/contact' },
  ];

  return (
    <section ref={ref} className="hero" style={{ padding: 0, maxWidth: 'none', margin: 0 }}>
      <motion.div className="hero-bg" style={{ y: bgY, scale: bgScale }} />
      <motion.div className="hero-tint" style={{ opacity: tintOpacity }} />
      <div className="hero-grain" />

      <motion.nav className="nav" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}>
        <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}>
          <Link href="/" className="logo" aria-label="Nouakchott-Oumtounsy International Airport">
            <img src="/logo.png" alt="Nouakchott–Oumtounsy International Airport" fetchPriority="high" />
          </Link>
        </motion.div>
        <motion.div className="nav-links" key={lang} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }} initial="hidden" animate="show">
          {navItems.map((l, i) => (
            <Link key={l.key} href={l.href} className={l.active ? 'active' : ''} style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', color: 'inherit' }}>
              <motion.span variants={fadeIn()} style={{ display: 'inline-flex', alignItems: 'center', gap: 'inherit' }}>
                {i > 0 && <span className="ndot" />}
                {l.label}
              </motion.span>
            </Link>
          ))}
        </motion.div>
        <div className="nav-right">
          <span className="cta-call">+222&nbsp;45&nbsp;25&nbsp;25</span>
          <div className="lang">
            {['ar', 'fr', 'en'].map((code) => (
              <button key={code} className={lang === code ? 'on' : ''} onClick={() => setLang(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </motion.nav>

      <motion.div className="hero-inner" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.div className="hero-meta" variants={fadeIn(0.2)} initial="hidden" animate="show" key={`meta-${lang}`}>
          <div className="hero-meta-l">
            <div>{t.hero.meta.flightCode}<strong>NKC&nbsp;/&nbsp;GQNO</strong></div>
            <div>{t.hero.meta.localTime}<strong>{time || '—'}</strong></div>
            <div>{t.hero.meta.conditions}<strong>{weather.temp}°C · {weather.label}</strong></div>
          </div>
        </motion.div>

        <motion.h1 className="headline" variants={headlineParent} initial="hidden" animate="show" key={`hl-${lang}`} aria-label={`${t.hero.headline1}${t.hero.headline2}`}>
          {splitChars(t.hero.headline1, 'a')}
          <em>{splitChars(t.hero.headline2, 'b')}</em>
        </motion.h1>

        <motion.div className="headline-sub" variants={fadeIn(1.2)} initial="hidden" animate="show" key={`sub-${lang}`}>
          <p className="subtitle">{t.hero.subtitle}</p>
          <div className="coords">
            {t.hero.coordsLabel}<strong>{t.hero.established}</strong>
          </div>
        </motion.div>
      </motion.div>

      <motion.div className="search" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.2, duration: 1, ease: [0.2, 0.8, 0.2, 1] }} key={`search-${lang}`}>
        <form onSubmit={handleSearch} style={{ display: 'contents' }}>
        <div className="toggles">
          <button className="on">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m20 14-6 6-5-5-7 7M3 13v7h7" /></svg>
            {t.search.arrivals}
          </button>
          <button>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m4 14 6-6 5 5 7-7M21 13V6h-7" /></svg>
            {t.search.departures}
          </button>
        </div>
        <div className="search-fields">
          <div className="field">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
            <div style={{ flex: 1 }}>
              <span className="field-label">{t.search.search}</span>
              <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder={t.search.searchPh} />
            </div>
          </div>
          <div className="field">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
            <div style={{ flex: 1 }}>
              <span className="field-label">{t.search.date}</span>
              <input type="date" value={searchDate} onChange={(e) => setSearchDate(e.target.value)} />
            </div>
          </div>
          <div className="field">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="11" r="3" /><path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z" /></svg>
            <div style={{ flex: 1 }}>
              <span className="field-label">{t.search.terminal}</span>
              <input type="text" value={searchTerminal} onChange={(e) => setSearchTerminal(e.target.value)} placeholder={t.search.terminalPh} />
            </div>
          </div>
        </div>
        <Magnetic as="button" type="submit" className="btn-gold" strength={0.35}>
          {t.search.button}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </Magnetic>
        </form>
      </motion.div>

      <motion.div className="stats-bar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.8 }} key={`stats-${lang}`}>
        {[
          {
            icon: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5"><path d="M22 16.92V20a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 2 4.18 2 2 0 0 1 4 2h3.08l2 5-2.5 1.5a16 16 0 0 0 7 7L15 13l5 2v1.92z" /></svg>),
            label: t.stats.flightsToday,
            value: (<><CountUp to={totalToday || 0} duration={1.4} /> <span style={{ color: 'var(--gold-2)', fontSize: 13, fontStyle: 'italic', fontFamily: 'Cormorant Garamond', fontWeight: 500 }}>{arrivals} {lang==='fr'?'arr.':lang==='ar'?'وصول':'arr'} · {departures} {lang==='fr'?'dép.':lang==='ar'?'مغادرة':'dep'}</span></>),
          },
          {
            icon: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5"><path d="M12 9v4M12 17h.01" /><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /></svg>),
            label: t.stats.activeAlerts,
            value: (<><CountUp to={delayedOrCancelled || 0} duration={1.2} /> <span style={{ color: 'var(--muted)', fontSize: 13, fontWeight: 300 }}>· {t.stats.activeAlertsValueSub}</span></>),
          },
          {
            icon: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5"><path d="M3 21h18M5 21V8l7-5 7 5v13M9 9h6M9 13h6M9 17h6" /></svg>),
            label: t.stats.terminalStatus,
            value: (<>{t.stats.terminalStatusValue} <span style={{ color: '#34d399' }}>●</span> {t.stats.terminalStatusValueSub}</>),
          },
          {
            icon: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>),
            label: t.stats.onTime,
            value: (<><CountUp to={onTimePct || 0} suffix="%" duration={1.6} /> <span style={{ color: 'var(--gold-2)', fontSize: 13, fontStyle: 'italic', fontFamily: 'Cormorant Garamond' }}>{t.stats.onTimeNote}</span></>),
          },
        ].map((s, i) => (
          <motion.div key={i} className="stat" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7 + i * 0.1, duration: 0.6 }}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-meta">
              <small>{s.label}</small>
              <strong>{s.value}</strong>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
