'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import PageNav from '@/components/PageNav';
import Footer from '@/components/Footer';
import CountUp from '@/components/CountUp';
import ScrollScene from '@/components/ScrollScene';
import { useI18n } from '@/components/I18n';
import { aboutPageCopy } from '@/lib/pageCopy';

const STATS = [
  { num: 2, suf: 'M', lbl: 'Annual capacity', sub: 'design throughput' },
  { num: 9, suf: '', lbl: 'Airlines', sub: 'scheduled carriers' },
  { num: 6, suf: '', lbl: 'Jet bridges', sub: 'wide-body capable' },
  { num: 30, suf: 'k', lbl: 'Terminal m²', sub: 'covered floor area' },
];

const MILESTONES = [
  { y: '2011', l: 'Government of Mauritania approves the new airport plan; Najah for Major Works (NMW SA) selected as project executor.' },
  { y: '2011', l: 'Mauritanian architect Omer Houessou commissioned to design the terminal complex.' },
  { y: '2016', l: 'Oumtounsy opens 23 June. First flight: Mauritania Airlines arrival from Zouérat at 12:00 local.' },
  { y: '2016', l: 'First international flight: Turkish Airlines from Istanbul–Atatürk — inaugurated by President Mohamed Ould Abdel Aziz.' },
  { y: '2016', l: 'Airport hosts air operations for the 27th Arab League Summit, held in Nouakchott in July.' },
  { y: '2019', l: 'Mauritania Airlines launches scheduled service to Néma, expanding the domestic network.' },
  { y: '2024', l: 'Network grows to nine carriers across Africa, Europe, the Maghreb, and the Canary Islands.', active: true },
];

const PILLARS = [
  {
    icon: 'M12 2 L4 7v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-5z M9 12l2 2 4-4',
    h: 'Sovereign gateway',
    p: 'Nouakchott–Oumtounsy is the principal civilian air gateway of the Islamic Republic of Mauritania, owned by the Government of Mauritania.',
  },
  {
    icon: 'M3 12h4l3-9 4 18 3-9h4',
    h: 'ASECNA airspace',
    p: 'Air traffic services are provided under the regional framework of ASECNA, the Agency for Aerial Navigation Safety in Africa and Madagascar.',
  },
  {
    icon: 'M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z M12 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    h: 'Mauritanian by design',
    p: 'Master-planned by Mauritanian architect Omer Houessou and constructed by local firm Najah for Major Works — the largest infrastructure project in the country since 1960.',
  },
  {
    icon: 'M4 12h16 M4 6h16 M4 18h16',
    h: 'Hub for Mauritania Airlines',
    p: 'NKC serves as the principal hub for Mauritania Airlines, the national carrier, alongside scheduled service from eight further airlines.',
  },
];

const CAPABILITIES = [
  { h: 'Passenger terminal', p: '30,000 m² covered floor area · six jet bridges · dedicated arrivals and departures concourses.', tag: 'Terminal' },
  { h: 'Runway 16/34', p: '3,400 m × 60 m primary runway — code-E capable for wide-body operations.', tag: 'Airfield' },
  { h: 'Runway 06/24', p: '2,400 m × 45 m crosswind runway, providing operational redundancy in prevailing wind conditions.', tag: 'Airfield' },
  { h: 'Cargo facility', p: 'A dedicated air-cargo terminal supporting freight and combination operations.', tag: 'Cargo' },
  { h: 'VIP & state', p: 'Purpose-built VIP reception and protocol pavilion for state, diplomatic, and dignitary movements.', tag: 'VIP' },
  { h: 'Surface access', p: 'Connected to central Nouakchott — 25 km south — via the Sheikh Zayed Road expressway.', tag: 'Access' },
];

const GOVERNANCE = [
  { role: 'Owner', name: 'Government of Mauritania', bio: 'The airport is publicly owned by the Mauritanian state — built and inaugurated under public mandate in 2016.' },
  { role: 'Designer', name: 'Omer Houessou', bio: 'Mauritanian architect responsible for the master plan and architectural identity of the Oumtounsy terminal complex.' },
  { role: 'Constructor', name: 'Najah for Major Works (NMW SA)', bio: 'Mauritanian construction firm selected by government decree in October 2011 to deliver the project.' },
  { role: 'Air Navigation', name: 'ASECNA', bio: 'The Agency for Aerial Navigation Safety in Africa and Madagascar provides air traffic services for Mauritanian airspace.' },
  { role: 'Principal hub carrier', name: 'Mauritania Airlines', bio: 'The national flag carrier — operator of the inaugural arrival on 23 June 2016 and the largest scheduled operator at NKC.' },
  { role: 'Inauguration', name: '23 June 2016', bio: 'Opened by President Mohamed Ould Abdel Aziz, with the first international arrival operated by Turkish Airlines from Istanbul.' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } },
};
const stagger = (s = 0.08) => ({
  hidden: {},
  show: { transition: { staggerChildren: s, delayChildren: 0.05 } },
});

function SplitWords({ text, delay = 0, replay = false }) {
  const words = text.split(' ');
  const inner = (i) => ({
    initial: { y: '110%' },
    transition: { duration: 0.85, delay: delay + i * 0.07, ease: [0.2, 0.8, 0.2, 1] },
  });
  return (
    <span className="split-words">
      {words.map((w, i) => (
        <span key={i} className="split-word">
          {replay ? (
            <motion.span
              initial={{ y: '110%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: false, amount: 0.4 }}
              transition={inner(i).transition}
            >
              {w}{i < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          ) : (
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={inner(i).transition}
            >
              {w}{i < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          )}
        </span>
      ))}
    </span>
  );
}

export default function AboutPage() {
  const heroRef = useRef(null);
  const tlRef = useRef(null);
  const { lang } = useI18n();
  const copy = aboutPageCopy[lang] || aboutPageCopy.en;
  const stats = STATS.map((item, index) => ({ ...item, ...copy.stats.items[index] }));
  const milestones = MILESTONES.map((item, index) => ({ ...item, ...copy.timeline.items[index] }));
  const pillars = PILLARS.map((item, index) => ({ ...item, ...copy.pillars.items[index] }));
  const capabilities = CAPABILITIES.map((item, index) => ({ ...item, ...copy.capabilities.items[index] }));
  const governance = GOVERNANCE.map((item, index) => ({ ...item, ...copy.governance.items[index] }));

  const { scrollYProgress: heroProg } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroVisualY = useTransform(heroProg, [0, 1], [0, -26]);
  const heroVisualScale = useTransform(heroProg, [0, 1], [1, 1.035]);
  const heroContentY = useTransform(heroProg, [0, 1], [0, -18]);
  const heroContentOp = useTransform(heroProg, [0, 1], [1, 0.55]);

  const { scrollYProgress: tlProg } = useScroll({ target: tlRef, offset: ['start 70%', 'end 30%'] });
  const tlFill = useSpring(tlProg, { stiffness: 80, damping: 22, mass: 0.6 });
  const tlFillH = useTransform(tlFill, (v) => `${v * 100}%`);

  useEffect(() => {
    document.title = copy.title;
  }, [copy.title]);

  return (
    <main className="page-shell about-page-shell">
      <PageNav active="about" overlay />

      {/* HERO */}
      <section ref={heroRef} className="info-hero about-hero">
        <div className="info-hero-tint about-hero-tint" />
        <div className="about-hero-grid" aria-hidden />
        <motion.div
          className="info-hero-inner about-hero-inner"
          style={{ y: heroContentY, opacity: heroContentOp }}
        >
          <div className="about-stage">
            <div className="about-stage-copy">
              <motion.div
                className="kicker"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <span>05</span> {copy.hero.kicker}
              </motion.div>

              <h1 className="info-hero-title about-hero-title">
                <SplitWords text={copy.hero.headline1} />
                <em><SplitWords text={copy.hero.headline2} delay={0.35} /></em>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {copy.hero.body}
              </motion.p>

              <motion.div
                className="about-hero-strip"
                initial="hidden"
                animate="show"
                variants={stagger(0.08)}
              >
                {copy.hero.strip.map((item) => (
                  <motion.div key={item.k} variants={fadeUp}>
                    <small>{item.k}</small>
                    <strong>{item.v}</strong>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <motion.aside
              className="about-stage-card"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
              style={{ y: heroVisualY, scale: heroVisualScale }}
            >
              <div className="about-stage-photo" aria-hidden>
                <span className="about-stage-photo-badge">{copy.hero.badge}</span>
              </div>
              <div className="about-stage-card-body">
                <div className="about-stage-card-head">
                  <small>{copy.hero.dossierEyebrow}</small>
                  <strong>{copy.hero.dossierTitle}</strong>
                </div>
                <div className="about-stage-mini-grid">
                  {copy.hero.mini.map((item) => (
                    <div key={item.k} className="about-stage-mini">
                      <small>{item.k}</small>
                      <strong>{item.v}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </motion.aside>
          </div>

          <motion.div
            className="about-stage-ribbon"
            initial="hidden"
            animate="show"
            variants={stagger(0.06)}
          >
            {copy.hero.ribbon.map((item) => (
              <motion.div key={item} className="about-stage-ribbon-item" variants={fadeUp}>
                {item}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* OVERVIEW */}
      <section className="info-shell about-overview">
        <ScrollScene mode="reveal" amount={0.6}>
        <motion.div
          className="about-overview-grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.2 }}
          variants={stagger(0.12)}
        >
          <motion.div className="info-block-head" variants={fadeUp}>
            <div className="kicker"><span>01</span> {copy.overview.kicker}</div>
            <h2 className="section-title">{copy.overview.title}<em>{copy.overview.titleEm}</em></h2>
            <p>{copy.overview.p1}</p>
            <p>{copy.overview.p2}</p>
            <div className="about-overview-note">
              <small>{copy.overview.noteEyebrow}</small>
              <strong>{copy.overview.note}</strong>
            </div>
          </motion.div>

          <motion.aside className="about-overview-card" variants={fadeUp}>
            <div className="about-overview-photo" aria-hidden>
              <span className="about-overview-stamp">N&thinsp;K&thinsp;C</span>
              <span className="about-overview-photo-meta">{copy.overview.photoMeta}</span>
            </div>
            {copy.overview.details.map((item) => (
              <div key={item.k} className="about-overview-card-row">
                <small>{item.k}</small>
                <strong>{item.v}</strong>
              </div>
            ))}
          </motion.aside>
        </motion.div>
        </ScrollScene>
      </section>

      {/* PILLARS */}
      <section className="info-shell about-vision">
        <ScrollScene mode="zoom" amount={0.5}>
        <div className="info-block-head">
          <div className="kicker"><span>02</span> {copy.pillars.kicker}</div>
          <h2 className="section-title">{copy.pillars.title}<em>{copy.pillars.titleEm}</em></h2>
          <p>{copy.pillars.sub}</p>
        </div>
        <motion.div
          className="about-pillars"
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.2 }}
          variants={stagger(0.1)}
        >
          {pillars.map((v, i) => (
            <motion.article key={v.h} className="about-pillar" variants={fadeUp}>
              <span className="about-pillar-index">0{i + 1}</span>
              <div className="about-pillar-icon" aria-hidden>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={v.icon} />
                </svg>
              </div>
              <h3>{v.h}</h3>
              <p>{v.p}</p>
              <span className="about-pillar-glow" aria-hidden />
            </motion.article>
          ))}
        </motion.div>
        </ScrollScene>
      </section>

      {/* STATS */}
      <section className="about-stats-section">
        <div className="about-stats-bg-glow" aria-hidden />
        <ScrollScene mode="pinch" amount={0.4} className="about-stats-inner">
          <div className="about-stats-head">
            <div className="kicker"><span>03</span> {copy.stats.kicker}</div>
            <h2 className="section-title about-stats-title">{copy.stats.title}<em>{copy.stats.titleEm}</em></h2>
            <p className="about-stats-sub">{copy.stats.sub}</p>
          </div>
          <motion.div
            className="about-stats"
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.3 }}
            variants={stagger(0.12)}
          >
            {stats.map((s) => (
              <motion.div key={s.lbl} className="about-stat" variants={fadeUp}>
                <div className="num">
                  <CountUp to={s.num} />
                  <small>{s.suf}</small>
                </div>
                <span className="lbl">{s.lbl}</span>
                <span className="lbl-sub">{s.sub}</span>
              </motion.div>
            ))}
          </motion.div>
        </ScrollScene>
      </section>

      {/* TIMELINE */}
      <section ref={tlRef} className="info-shell about-timeline-section">
        <div className="info-block-head">
          <div className="kicker"><span>04</span> {copy.timeline.kicker}</div>
          <h2 className="section-title">{copy.timeline.title}<em>{copy.timeline.titleEm}</em></h2>
          <p>{copy.timeline.sub}</p>
        </div>
        <ol className="about-timeline" aria-label={copy.timeline.aria}>
          <motion.span className="about-tl-rail" style={{ height: tlFillH }} aria-hidden />
          {milestones.map((m, i) => (
            <motion.li
              key={i}
              className={`about-tl-item ${m.active ? 'is-active' : ''}`}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <span className="about-tl-dot" />
              <span className="about-tl-year">{m.y}</span>
              <span className="about-tl-label">{m.l}</span>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* CAPABILITIES */}
      <section className="info-shell about-capabilities">
        <ScrollScene mode="zoom" amount={0.5}>
        <div className="info-block-head">
          <div className="kicker"><span>05</span> {copy.capabilities.kicker}</div>
          <h2 className="section-title">{copy.capabilities.title}<em>{copy.capabilities.titleEm}</em></h2>
          <p>{copy.capabilities.sub}</p>
        </div>
        <motion.div
          className="about-cap-grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.15 }}
          variants={stagger(0.08)}
        >
          {capabilities.map((c, i) => (
            <motion.article key={c.h} className="about-cap" variants={fadeUp}>
              <div className="about-cap-head">
                <span className="about-cap-tag">{c.tag}</span>
                <span className="about-cap-num">0{i + 1}</span>
              </div>
              <h3>{c.h}</h3>
              <p>{c.p}</p>
              <span className="about-cap-rule" aria-hidden />
            </motion.article>
          ))}
        </motion.div>
        </ScrollScene>
      </section>

      {/* GOVERNANCE */}
      <section className="info-shell about-leadership">
        <ScrollScene mode="reveal" amount={0.5}>
        <div className="info-block-head">
          <div className="kicker"><span>06</span> {copy.governance.kicker}</div>
          <h2 className="section-title">{copy.governance.title}<em>{copy.governance.titleEm}</em></h2>
          <p>{copy.governance.sub}</p>
        </div>
        <motion.div
          className="about-team"
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.15 }}
          variants={stagger(0.08)}
        >
          {governance.map((p) => (
            <motion.article key={p.role} className="about-person" variants={fadeUp}>
              <div className="about-person-avatar" aria-hidden>
                {p.name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()}
              </div>
              <div className="about-person-meta">
                <small>{p.role}</small>
                <h3>{p.name}</h3>
                <p>{p.bio}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
        </ScrollScene>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <ScrollScene mode="zoom" amount={0.4} className="about-cta-inner">
          <motion.div
            className="about-cta-l"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="kicker"><span>07</span> {copy.cta.kicker}</div>
            <h2 className="section-title about-cta-title">{copy.cta.title}<em>{copy.cta.titleEm}</em></h2>
            <p>{copy.cta.body}</p>
          </motion.div>
          <motion.div
            className="about-cta-r"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <Link href="/flights" className="btn-gold about-cta-primary">
              <span>{copy.cta.primary}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </Link>
            <a className="btn-outline about-cta-outline" href="mailto:partnerships@nkc-airport.mr">
              {copy.cta.secondary}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
          </motion.div>
        </ScrollScene>
      </section>

      <Footer />
    </main>
  );
}
