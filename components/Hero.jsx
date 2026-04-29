'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import Magnetic from './Magnetic';
import { useI18n } from './I18n';
import useNouakchottTime from './useTime';
import useWeather from './useWeather';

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
  const { lang, t, setLang } = useI18n();
  const time = useNouakchottTime(lang);
  const weather = useWeather(lang);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);
  const tintOpacity = useTransform(scrollYProgress, [0, 1], [1, 1.4]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const mx = useMotionValue(-500);
  const my = useMotionValue(-500);
  const sx = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 60, damping: 18, mass: 0.8 });
  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };
  const onLeave = () => { mx.set(-500); my.set(-500); };

  const navItems = [
    { key: 'home', label: t.nav.home, active: true },
    { key: 'flights', label: t.nav.flights },
    { key: 'services', label: t.nav.services },
    { key: 'travel', label: t.nav.travel },
    { key: 'about', label: t.nav.about },
    { key: 'contact', label: t.nav.contact },
  ];

  return (
    <section ref={ref} className="hero" style={{ padding: 0, maxWidth: 'none', margin: 0 }} onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.div className="hero-bg" style={{ y: bgY, scale: bgScale }} />
      <motion.div className="hero-tint" style={{ opacity: tintOpacity }} />
      <div className="hero-grain" />
      <motion.div className="cursor-glow" style={{ x: sx, y: sy }} />

      <motion.nav className="nav" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}>
        <motion.a href="#" className="logo" aria-label="Nouakchott-Oumtounsy International Airport" initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.1, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}>
          <img src="/logo.png" alt="Nouakchott–Oumtounsy International Airport" />
        </motion.a>
        <motion.div className="nav-links" key={lang} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }} initial="hidden" animate="show">
          {navItems.map((l, i) => (
            <motion.a key={l.key} href="#" className={l.active ? 'active' : ''} variants={fadeIn()}>
              {i > 0 && <span className="ndot" />}
              {l.label}
            </motion.a>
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
        <div className="toggles">
          <button className="on">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m4 14 6-6 5 5 7-7M21 13V6h-7" /></svg>
            {t.search.arrivals}
          </button>
          <button>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m20 14-6 6-5-5-7 7M3 13v7h7" /></svg>
            {t.search.departures}
          </button>
        </div>
        <div className="search-fields">
          <div className="field">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
            <div style={{ flex: 1 }}>
              <span className="field-label">{t.search.search}</span>
              <input type="text" placeholder={t.search.searchPh} />
            </div>
          </div>
          <div className="field">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
            <div style={{ flex: 1 }}>
              <span className="field-label">{t.search.date}</span>
              <input type="text" placeholder={t.search.datePh} />
            </div>
          </div>
          <div className="field">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="11" r="3" /><path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z" /></svg>
            <div style={{ flex: 1 }}>
              <span className="field-label">{t.search.terminal}</span>
              <input type="text" placeholder={t.search.terminalPh} />
            </div>
          </div>
        </div>
        <Magnetic as="button" className="btn-gold" strength={0.35}>
          {t.search.button}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </Magnetic>
      </motion.div>

      <motion.div className="stats-bar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.8 }} key={`stats-${lang}`}>
        {[
          {
            icon: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5"><path d="M22 16.92V20a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 2 4.18 2 2 0 0 1 4 2h3.08l2 5-2.5 1.5a16 16 0 0 0 7 7L15 13l5 2v1.92z" /></svg>),
            label: t.stats.flightsToday,
            value: (<>{t.stats.flightsTodayValue}&nbsp;<span style={{ color: 'var(--gold)' }}>·</span> {t.stats.flightsTodayValueSub}</>),
          },
          {
            icon: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5"><path d="M12 9v4M12 17h.01" /><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /></svg>),
            label: t.stats.activeAlerts,
            value: (<>{t.stats.activeAlertsValue} <span style={{ color: 'var(--muted)', fontSize: 13, fontWeight: 300 }}>· {t.stats.activeAlertsValueSub}</span></>),
          },
          {
            icon: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5"><path d="M3 21h18M5 21V8l7-5 7 5v13M9 9h6M9 13h6M9 17h6" /></svg>),
            label: t.stats.terminalStatus,
            value: (<>{t.stats.terminalStatusValue} <span style={{ color: '#34d399' }}>●</span> {t.stats.terminalStatusValueSub}</>),
          },
          {
            icon: (<svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>),
            label: t.stats.onTime,
            value: (<>{t.stats.onTimeValue} <span style={{ color: 'var(--gold-2)', fontSize: 13, fontStyle: 'italic', fontFamily: 'Cormorant Garamond' }}>{t.stats.onTimeNote}</span></>),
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
