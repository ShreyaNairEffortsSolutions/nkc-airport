'use client';
import { Fragment, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageNav from '@/components/PageNav';
import Footer from '@/components/Footer';
import AirlineLogo from '@/components/AirlineLogo';
import { useI18n } from '@/components/I18n';
import { airportInfoCopy } from '@/lib/pageCopy';

const TABS = [
  { key: 'terminals', label: 'Terminals' },
  { key: 'checkin', label: 'Check-in' },
  { key: 'baggage', label: 'Baggage' },
  { key: 'parking', label: 'Parking & Transport' },
  { key: 'services', label: 'Airport Services' },
];

const TERMINAL_AIRLINES = [
  { code: 'AF', name: 'Air France', routes: 'Paris CDG · daily', country: 'FR' },
  { code: 'L6', name: 'Mauritania Airlines', routes: 'Casablanca, Dakar, Nouadhibou', country: 'MR' },
  { code: 'AT', name: 'Royal Air Maroc', routes: 'Casablanca · 5×weekly', country: 'MA' },
  { code: 'TK', name: 'Turkish Airlines', routes: 'Istanbul · 4×weekly', country: 'TR' },
  { code: 'EK', name: 'Emirates', routes: 'Dubai · daily (T2)', country: 'AE' },
  { code: 'HC', name: 'Air Senegal', routes: 'Dakar · 14×weekly', country: 'SN' },
  { code: 'IB', name: 'Iberia', routes: 'Madrid · 5×weekly', country: 'ES' },
  { code: 'SV', name: 'Saudia', routes: 'Jeddah · 3×weekly (T2)', country: 'SA' },
];

const FLAG_EMOJI = { FR: '🇫🇷', MR: '🇲🇷', MA: '🇲🇦', TR: '🇹🇷', AE: '🇦🇪', SN: '🇸🇳', ES: '🇪🇸', SA: '🇸🇦' };

const CHECKIN_TIPS = [
  { h: 'Online check-in', p: 'Open 24h before departure on most airlines. Save time at the airport.', icon: 'M9 12l2 2 4-4 M21 12c0 5-4 9-9 9s-9-4-9-9 4-9 9-9 9 4 9 9z' },
  { h: 'Counter cut-off', p: 'Arrive 2h before short-haul, 3h before long-haul. Counters close 45 min prior.', icon: 'M12 6v6l4 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z' },
  { h: 'Self-service kiosks', p: '12 self check-in kiosks in the T1 main hall accept printed and mobile boarding passes.', icon: 'M3 4h18v14H3z M8 22h8 M12 18v4' },
  { h: 'Special assistance', p: 'Request mobility, unaccompanied minor, or medical assistance at least 48h ahead.', icon: 'M12 2v4 M12 18v4 M4.93 4.93l2.83 2.83 M16.24 16.24l2.83 2.83 M2 12h4 M18 12h4' },
];

const BAGGAGE_TIPS = [
  { h: 'Allowance', p: 'Cabin: 1 piece up to 7kg + 1 personal item. Hold: airline-specific (typically 23kg).' },
  { h: 'Restricted items', p: 'Liquids over 100ml, sharp objects, lithium batteries above 100Wh — declare or remove.' },
  { h: 'Lost & found', p: 'Located in the arrivals concourse, T1 ground floor. Open 24/7. +222 45 25 25 12.' },
  { h: 'Oversized & special', p: 'Sports equipment, musical instruments, and pets handled at counter S — pre-book.' },
];

const TRANSPORT = [
  { h: 'Taxi', sub: 'Official rank · curbside arrivals', price: 'MRU 350–600', eta: '15 min to city centre', icon: 'M5 16h14l-1.5-5h-11L5 16z M5 16v3h2v-2h10v2h2v-3 M7 11l1.5-3h7L17 11' },
  { h: 'Bus', sub: 'Line A · every 30 min', price: 'MRU 50', eta: '35 min to city centre', icon: 'M5 17V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10 M5 17h14 M5 17v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2 M15 17v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2' },
  { h: 'Car Rental', sub: '6 partners · arrivals hall', price: 'from MRU 1,400/day', eta: 'Same-day pickup', icon: 'M5 16h14l-1.5-5h-11L5 16z M7 16v2 M17 16v2' },
  { h: 'Parking', sub: 'P1 short-stay · P2 long-stay', price: 'MRU 100/h · 800/day', eta: '2 min walk to T1', icon: 'M6 4h7a4 4 0 0 1 0 8H10v8H6V4z M10 8h3a1 1 0 0 0 0-2h-3' },
];

const SERVICES = [
  { h: 'Wi-Fi', sub: 'Free · 4 hours', icon: 'M5 13a10 10 0 0 1 14 0 M8.5 16.5a5 5 0 0 1 7 0 M12 20h.01' },
  { h: 'Prayer Room', sub: 'T1 & T2', icon: 'M12 3l4 4-4 4-4-4 4-4z M12 11v10 M8 21h8' },
  { h: 'Currency Exchange', sub: '07:00–23:00 daily', icon: 'M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' },
  { h: 'Lounges', sub: '2 premium lounges', icon: 'M3 10h18v8H3z M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4' },
  { h: 'Restaurants', sub: '14 outlets · 06:00–00:00', icon: 'M4 3v8a4 4 0 0 0 8 0V3 M8 3v18 M16 3c-2 0-3 2-3 5s1 5 3 5v8' },
  { h: 'Shops', sub: 'Duty-free + 18 retail', icon: 'M3 7h18l-2 13H5L3 7z M8 7V5a4 4 0 0 1 8 0v2' },
  { h: 'Medical', sub: '24/7 clinic · level 1', icon: 'M12 4v16 M4 12h16' },
  { h: 'Lost & Found', sub: 'Arrivals concourse', icon: 'M12 8v4 M12 16h.01 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z' },
];

export default function AirportInfo() {
  const [tab, setTab] = useState('terminals');
  const { lang } = useI18n();
  const copy = airportInfoCopy[lang] || airportInfoCopy.en;
  const tabs = TABS.map((item) => ({ ...item, label: copy.tabs[item.key] }));
  const terminalAirlines = TERMINAL_AIRLINES.map((item, index) => ({ ...item, routes: copy.terminals.routes[index] }));
  const checkinTips = CHECKIN_TIPS.map((item, index) => ({ ...item, ...copy.checkin.items[index] }));
  const baggageTips = BAGGAGE_TIPS.map((item, index) => ({ ...item, ...copy.baggage.items[index] }));
  const transport = TRANSPORT.map((item, index) => ({ ...item, ...copy.parking.items[index] }));
  const services = SERVICES.map((item, index) => ({ ...item, ...copy.services.items[index] }));

  useEffect(() => {
    document.title = copy.title;
  }, [copy.title]);

  return (
    <>
      <main className="page-shell airport-page-shell">
        <PageNav active="travel" overlay />

        <section className="info-hero airport-hero">
          <div className="info-hero-bg" />
          <div className="info-hero-tint" />
          <div className="airport-hero-grid" aria-hidden />
          <div className="info-hero-inner airport-hero-inner">
            <div className="airport-hero-stage">
              <motion.div
                className="airport-hero-copy"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className="kicker"><span>04</span> {copy.hero.kicker}</div>
                <h1 className="info-hero-title">{copy.hero.title}<em>{copy.hero.titleEm}</em></h1>
                <p>{copy.hero.body}</p>
                <div className="airport-hero-facts">
                  {copy.hero.facts.map((item) => (
                    <div key={item.k}>
                      <small>{item.k}</small>
                      <strong>{item.v}</strong>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.aside
                className="airport-hero-card"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className="airport-hero-card-head">
                  <small>{copy.hero.panelEyebrow}</small>
                  <strong>{copy.hero.panelTitle}</strong>
                </div>
                <p>{copy.hero.panelBody}</p>
                <div className="airport-hero-mini">
                  {copy.hero.mini.map((item) => (
                    <div key={item.k} className="airport-hero-mini-item">
                      <small>{item.k}</small>
                      <strong>{item.v}</strong>
                    </div>
                  ))}
                </div>
              </motion.aside>
            </div>

            <motion.div
              className="airport-hero-ribbon"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {copy.hero.ribbon.map((item) => (
                <div key={item} className="airport-hero-ribbon-item">{item}</div>
              ))}
            </motion.div>
          </div>
        </section>

        <nav className="info-tabs" role="tablist" aria-label="Airport information sections">
          <div className="info-tabs-inner">
            {tabs.map((tt) => (
              <button key={tt.key} role="tab" aria-selected={tab === tt.key} className={tab === tt.key ? 'on' : ''} onClick={() => setTab(tt.key)}>
                {tt.label}
              </button>
            ))}
          </div>
        </nav>

        <section className="info-shell">
          <AnimatePresence mode="sync">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {tab === 'terminals' && (
                <div className="info-block">
                  <div className="info-block-head">
                    <div className="kicker"><span>{copy.terminals.kickerLabel}</span> {copy.terminals.kicker}</div>
                    <h2 className="section-title">{copy.terminals.title}<em>{copy.terminals.titleEm}</em></h2>
                    <p>{copy.terminals.body}</p>
                  </div>
                  <motion.div className="terminal-grid" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.18, delayChildren: 0.15 } } }}>
                    <motion.div className="terminal-specs" variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } } }}>
                      <motion.div
                        className="terminal-specs-grid"
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.2, delayChildren: 0.1 } } }}
                      >
                        {copy.terminals.specs.map((s, idx) => (
                          <Fragment key={s.mark}>
                            <motion.article
                              className="terminal-spec-card"
                              data-mark={s.mark}
                              variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } } }}
                            >
                              <span className="terminal-spec-corner" aria-hidden />
                              <header className="terminal-spec-head">
                                <motion.span
                                  className="terminal-spec-mark"
                                  aria-hidden
                                  initial={{ opacity: 0, letterSpacing: '0.4em' }}
                                  whileInView={{ opacity: 1, letterSpacing: '0.01em' }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 0.9, delay: 0.15 + idx * 0.15, ease: [0.2, 0.8, 0.2, 1] }}
                                >
                                  {s.mark}
                                </motion.span>
                                <div>
                                  <h4 className="terminal-spec-name">{s.name}</h4>
                                  <p className="terminal-spec-focus">{s.focus}</p>
                                </div>
                              </header>
                              <motion.dl
                                className="terminal-spec-rows"
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.4 }}
                                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 + idx * 0.15 } } }}
                              >
                                {s.rows.map((r) => (
                                  <motion.div
                                    key={r.k}
                                    className="terminal-spec-row"
                                    variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] } } }}
                                  >
                                    <dt>{r.k}</dt>
                                    <dd>{r.v}</dd>
                                  </motion.div>
                                ))}
                              </motion.dl>
                            </motion.article>
                            {idx === 0 && (
                              <div className="terminal-specs-bridge" aria-hidden>
                                <motion.span
                                  className="terminal-specs-bridge-line"
                                  initial={{ scaleX: 0 }}
                                  whileInView={{ scaleX: 1 }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 1.1, delay: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                                />
                                <motion.span
                                  className="terminal-specs-bridge-label"
                                  initial={{ opacity: 0, y: 6 }}
                                  whileInView={{ opacity: 1, y: 0 }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 0.6, delay: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                                >
                                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                  </svg>
                                  {copy.terminals.transferLabel}
                                </motion.span>
                              </div>
                            )}
                          </Fragment>
                        ))}
                      </motion.div>
                      <div className="terminal-specs-foot">
                        <span className="terminal-specs-runway">{copy.terminals.runwayLabel}</span>
                      </div>
                    </motion.div>
                    <motion.div className="airlines-list" variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } } }}>
                      <h4>{copy.terminals.airlinesHeading}</h4>
                      <ul>
                        {terminalAirlines.map((a) => (
                          <li key={a.code}>
                            <AirlineLogo code={a.code} name={a.name} size="md" />
                            <div>
                              <strong>{a.name} <span className="al-flag" aria-hidden>{FLAG_EMOJI[a.country]}</span></strong>
                              <small>{a.routes}</small>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </motion.div>
                </div>
              )}

              {tab === 'checkin' && (
                <div className="info-block">
                  <div className="info-block-head">
                    <div className="kicker"><span>02</span> {copy.checkin.kicker}</div>
                    <h2 className="section-title">{copy.checkin.title}<em>{copy.checkin.titleEm}</em></h2>
                    <p>{copy.checkin.body}</p>
                  </div>
                  <motion.div className="tip-grid" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}>
                    {checkinTips.map((t) => (
                      <motion.div key={t.h} className="tip-card" variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0.8, 0.2, 1] } } }}>
                        <div className="tip-icon" aria-hidden>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={t.icon} /></svg>
                        </div>
                        <h4>{t.h}</h4>
                        <p>{t.p}</p>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              )}

              {tab === 'baggage' && (
                <div className="info-block">
                  <div className="info-block-head">
                    <div className="kicker"><span>03</span> {copy.baggage.kicker}</div>
                    <h2 className="section-title">{copy.baggage.title}<em>{copy.baggage.titleEm}</em></h2>
                    <p>{copy.baggage.body}</p>
                  </div>
                  <motion.div className="tip-grid" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}>
                    {baggageTips.map((t) => (
                      <motion.div key={t.h} className="tip-card" variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0.8, 0.2, 1] } } }}>
                        <div className="tip-icon" aria-hidden>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="5" y="7" width="14" height="13" rx="2" />
                            <path d="M9 7V4h6v3M9 11v6M15 11v6" />
                          </svg>
                        </div>
                        <h4>{t.h}</h4>
                        <p>{t.p}</p>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              )}

              {tab === 'parking' && (
                <div className="info-block">
                  <div className="info-block-head">
                    <div className="kicker"><span>04</span> {copy.parking.kicker}</div>
                    <h2 className="section-title">{copy.parking.title}<em>{copy.parking.titleEm}</em></h2>
                    <p>{copy.parking.body}</p>
                  </div>
                  <motion.div className="transport-grid" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}>
                    {transport.map((t) => (
                      <motion.div key={t.h} className="transport-card" variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] } } }}>
                        <div className="transport-icon" aria-hidden>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={t.icon} /></svg>
                        </div>
                        <h4>{t.h}</h4>
                        <small>{t.sub}</small>
                        <div className="journey-strip" aria-hidden>
                          <span className="js-pin" />
                          <span>NKC</span>
                          <span className="js-line" />
                          <span>City</span>
                          <span className="js-pin" />
                        </div>
                        <div className="transport-meta">
                          <span><strong>{t.price}</strong></span>
                          <span>{t.eta}</span>
                        </div>
                        <a href="#" className="gold-link">{copy.parking.learnMore} <span>→</span></a>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              )}

              {tab === 'services' && (
                <div className="info-block">
                  <div className="info-block-head">
                    <div className="kicker"><span>05</span> {copy.services.kicker}</div>
                    <h2 className="section-title">{copy.services.title}<em>{copy.services.titleEm}</em></h2>
                    <p>{copy.services.body}</p>
                  </div>
                  <motion.div className="svc-mini-grid" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}>
                    {services.map((s) => (
                      <motion.div key={s.h} className="svc-mini" variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] } } }}>
                        <div className="svc-mini-icon" aria-hidden>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={s.icon} /></svg>
                        </div>
                        <h4>{s.h}</h4>
                        <small>{s.sub}</small>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>

        <Footer />
      </main>
    </>
  );
}
