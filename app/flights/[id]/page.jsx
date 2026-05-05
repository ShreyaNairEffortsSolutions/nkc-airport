'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import PageNav from '@/components/PageNav';
import Footer from '@/components/Footer';
import AirlineLogo from '@/components/AirlineLogo';
import AircraftSilhouette from '@/components/AircraftSilhouette';
import useWeather from '@/components/useWeather';
import { getFlight, STATUS_META } from '@/lib/flights';
import { useI18n } from '@/components/I18n';
import { flightDetailCopy, localeByLang, statusLabels } from '@/lib/pageCopy';

const Globe3D = dynamic(() => import('@/components/Globe3D'), { ssr: false, loading: () => <div className="globe3d-skeleton" aria-hidden /> });

// Airline → real-world tail registration prefix
const TAIL_PREFIX = {
  L6: '5T', AF: 'F', TK: 'TC', EK: 'A6', AT: 'CN', HC: '6V', IB: 'EC', SV: 'HZ', AH: '7T', QR: 'A7', BA: 'G', LH: 'D', KL: 'PH', MS: 'SU',
};

function activeStageIndex(f) {
  if (!f) return 0;
  switch (f.status) {
    case 'on-time': return f.dir === 'dep' ? 0 : 3;
    case 'boarding': return 1;
    case 'delayed': return 0;
    case 'landed': return 4;
    case 'cancelled': return 0;
    default: return 0;
  }
}

export default function FlightDetail({ params }) {
  const { id } = params;
  const router = useRouter();
  const f = getFlight(id);
  const { lang } = useI18n();
  const copy = flightDetailCopy[lang] || flightDetailCopy.en;
  const locale = localeByLang[lang] || localeByLang.en;
  const statusText = statusLabels[lang] || statusLabels.en;
  const stages = copy.stages;

  if (!f) {
    return (
      <main className="page-shell">
        <PageNav active="flights" />
        <section className="detail-shell">
          <h1 className="page-title">{copy.notFoundTitle}</h1>
          <p className="page-sub">{copy.notFoundBody.replace('{id}', id)}</p>
          <Link href="/flights" className="btn-outline-dark" style={{ marginTop: 24, display: 'inline-flex' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            {copy.backToFlights}
          </Link>
        </section>
        <Footer />
      </main>
    );
  }

  const meta = STATUS_META[f.status];
  const activeIdx = activeStageIndex(f);
  const showAlert = f.status === 'delayed' || f.status === 'cancelled';

  // Deterministic mock metrics from flight code
  const seed = f.flight.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const distanceKm = 920 + (seed % 53) * 118;
  const durHrs = Math.floor(distanceKm / 780);
  const durMin = Math.max(5, Math.round((distanceKm % 780) / 13));
  const tailReg = `${TAIL_PREFIX[f.airlineCode] || '5T'}-${String.fromCharCode(67 + (seed % 18))}${String.fromCharCode(65 + (seed % 26))}${String.fromCharCode(65 + ((seed * 3) % 26))}`;
  const progress = activeIdx <= 1 ? 0 : activeIdx === 2 ? 0.15 : activeIdx === 3 ? 0.55 : 1;
  const fmtDate = new Date(f.date).toLocaleDateString(locale, { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });

  useEffect(() => {
    document.title = copy.title.replace('{flight}', f.flight).replace('{airline}', f.airline);
  }, [copy.title, f]);

  return (
    <>
      <main className="page-shell flight-detail-page-shell">
        <PageNav active="flights" overlay />

        <section className="detail-shell">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">{copy.breadcrumbs.home}</Link>
            <span>›</span>
            <Link href="/flights">{copy.breadcrumbs.flights}</Link>
            <span>›</span>
            <span>{f.dir === 'arr' ? copy.breadcrumbs.arr : copy.breadcrumbs.dep}</span>
            <span>›</span>
            <span className="crumb-current">{copy.breadcrumbs.flight.replace('{flight}', f.flight)}</span>
          </nav>

          <button className="back-btn" onClick={() => router.back()}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            {copy.back}
          </button>

          <motion.div className="flight-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
            <div className="flight-card-l">
              <AirlineLogo code={f.airlineCode} name={f.airline} size="lg" />
              <div className="flight-card-meta">
                <small className="kicker"><span>{f.dir === 'arr' ? copy.dir.arr : copy.dir.dep}</span></small>
                <h1 className="flight-no">{f.flight}</h1>
                <div className="flight-airline">{f.airline}</div>
              </div>
            </div>

            <div className="route">
              <div className="route-end">
                <strong>{f.dir === 'arr' ? f.iata : 'NKC'}</strong>
                <small>{f.dir === 'arr' ? f.city : copy.nouakchott}</small>
              </div>
              <div className="route-line" aria-hidden>
                <span className="route-plane">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5C13 2.7 12.3 2 11.5 2S10 2.7 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5L21 16z" /></svg>
                </span>
              </div>
              <div className="route-end">
                <strong>{f.dir === 'arr' ? 'NKC' : f.iata}</strong>
                <small>{f.dir === 'arr' ? copy.nouakchott : f.city}</small>
              </div>
            </div>

            <div className="flight-card-r">
              <span className={`pill pill-lg ${meta.cls}`}>{statusText[f.status]}</span>
              <small className="flight-date">{fmtDate}</small>
            </div>
          </motion.div>

          <motion.div className="fdx-globe-row" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
            <div className="fdx-globe" aria-hidden>
              <div className="fdx-globe-eyebrow"><span className="fdx-pulse" /> {copy.trackingLive}</div>
              <div className="fdx-globe-meta">
                <span className="fdx-globe-meta-l">{f.dir === 'arr' ? f.iata : 'NKC'}</span>
                <span className="fdx-globe-meta-arrow">→</span>
                <span className="fdx-globe-meta-r">{f.dir === 'arr' ? 'NKC' : f.iata}</span>
              </div>
              <svg className="fdx-globe-svg-hidden" style={{ display: 'none' }} aria-hidden />
              <div className="fdx-globe-3d">
                <Globe3D origin={f.dir === 'arr' ? f.iata : 'NKC'} dest={f.dir === 'arr' ? 'NKC' : f.iata} height={420} />
                <div className="fdx-globe-3d-labels" aria-hidden>
                  <div className="fdx-globe-3d-pin fdx-globe-3d-pin-l">
                    <strong>{f.dir === 'arr' ? f.iata : 'NKC'}</strong>
                    <small>{f.dir === 'arr' ? f.city : copy.nouakchott}</small>
                  </div>
                  <div className="fdx-globe-3d-pin fdx-globe-3d-pin-r">
                    <strong>{f.dir === 'arr' ? 'NKC' : f.iata}</strong>
                    <small>{f.dir === 'arr' ? copy.nouakchott : f.city}</small>
                  </div>
                </div>
              </div>

              <div className="fdx-globe-stats">
                <div>
                  <small>{copy.stats.distance}</small>
                  <strong>{distanceKm.toLocaleString()}<em> km</em></strong>
                </div>
                <div className="fdx-divide" />
                <div>
                  <small>{copy.stats.blockTime}</small>
                  <strong>{durHrs}<em>h</em> {durMin}<em>m</em></strong>
                </div>
                <div className="fdx-divide" />
                <div>
                  <small>{copy.stats.aircraft}</small>
                  <strong>{f.aircraft.split(' ')[0]}<em> {f.aircraft.split(' ').slice(1).join(' ')}</em></strong>
                </div>
              </div>
            </div>

            <aside className="fdx-brief" aria-label="Flight brief">
              <div className="fdx-brief-head">
                <div>
                  <small>{f.dir === 'arr' ? copy.brief.arr : copy.brief.dep}</small>
                  <strong>{f.airline}</strong>
                </div>
                <span className="fdx-pass-tag">{f.dir === 'arr' ? copy.dir.inbound : copy.dir.outbound}</span>
              </div>

              <div className="fdx-brief-route">
                <div>
                  <span>{f.dir === 'arr' ? f.iata : 'NKC'}</span>
                  <small>{f.dir === 'arr' ? f.city : copy.nouakchott}</small>
                </div>
                <svg className="fdx-pass-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                <div>
                  <span>{f.dir === 'arr' ? 'NKC' : f.iata}</span>
                  <small>{f.dir === 'arr' ? copy.nouakchott : f.city}</small>
                </div>
              </div>

              <div className="fdx-brief-fields">
                <div><small>{copy.brief.flight}</small><strong>{f.flight}</strong></div>
                <div><small>{copy.brief.date}</small><strong>{fmtDate}</strong></div>
                <div><small>{copy.brief.terminal}</small><strong>{f.terminal}</strong></div>
                <div><small>{copy.brief.gate}</small><strong>{f.gate}</strong></div>
                <div><small>{copy.brief.aircraft}</small><strong>{f.aircraft.split(' ')[0]}</strong></div>
                <div><small>{copy.brief.tail}</small><strong>{tailReg}</strong></div>
              </div>

              <NkcWeatherStrip />
            </aside>
          </motion.div>

          <motion.div className="fdx-clock-strip" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.4 }} transition={{ duration: 0.6 }}>
            <div className="fdx-clock-cell">
              <small>{copy.clock.scheduled}</small>
              <strong>{f.time}</strong>
              <span>{f.dir === 'arr' ? copy.clock.arrivalTime : copy.clock.departureTime}</span>
            </div>
            <div className={`fdx-clock-cell ${f.status === 'delayed' ? 'is-warn' : 'is-accent'}`}>
              <small>{copy.clock.estimated}</small>
              <strong>{f.estimated || f.time}</strong>
              <span>{f.status === 'delayed' ? `${statusText.delayed} +${(() => { const [h1, m1] = f.time.split(':').map(Number); const [h2, m2] = (f.estimated || f.time).split(':').map(Number); return Math.max(0, (h2 * 60 + m2) - (h1 * 60 + m1)); })()}m` : copy.clock.onSchedule}</span>
            </div>
            <div className="fdx-clock-cell">
              <small>{copy.clock.actual}</small>
              <strong>{f.actual || '—'}</strong>
              <span>{f.actual ? copy.clock.recorded : copy.clock.pending}</span>
            </div>
            <div className="fdx-clock-cell fdx-clock-status">
              <small>{copy.clock.status}</small>
              <span className={`pill pill-lg ${meta.cls}`}>{statusText[f.status]}</span>
              <span>{f.terminal} · Gate {f.gate}</span>
            </div>
          </motion.div>

          <motion.div className="fdx-prog-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.6 }}>
            <div className="fdx-prog-head">
              <div>
                <small>{copy.progress.eyebrow}</small>
                <h3>{copy.progress.stage} {activeIdx + 1} {copy.progress.of} {stages.length} · <em>{stages[activeIdx]}</em></h3>
              </div>
              <div className="fdx-prog-pct">{Math.round(progress * 100)}<em>%</em></div>
            </div>
            <ol className="hsteps" aria-label="Flight stages">
              {stages.map((s, i) => (
                <li key={s} className={`${i < activeIdx ? 'done' : ''} ${i === activeIdx ? 'current' : ''}`}>
                  <span className="hstep-dot" aria-hidden />
                  <span className="hstep-label">{s}</span>
                </li>
              ))}
            </ol>
          </motion.div>

          <motion.div className="fdx-tile-grid" initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.2 }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}>
            <motion.div className="fdx-tile fdx-tile-aircraft" variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
              <div className="fdx-tile-eyebrow">{copy.tiles.equipment}</div>
              <div className="fdx-aircraft-row">
                <AircraftSilhouette model={f.aircraft} />
                <div>
                  <h4>{f.aircraft}</h4>
                  <p>Reg. <strong>{tailReg}</strong> · {f.airline}</p>
                </div>
              </div>
              <ul className="fdx-tile-list">
                <li><small>Range</small><strong>{distanceKm.toLocaleString()} km</strong></li>
                <li><small>Cruise</small><strong>~ {Math.round(distanceKm / Math.max(1, durHrs * 60 + durMin) * 60)} km/h</strong></li>
                <li><small>Operator</small><strong>{f.airline}</strong></li>
              </ul>
            </motion.div>

            <motion.div className="fdx-tile fdx-tile-baggage" variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
              <div className="fdx-tile-eyebrow">{copy.tiles.baggage}</div>
              <div className="fdx-baggage-hero">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="5" y="7" width="14" height="13" rx="2" />
                  <path d="M9 7V4h6v3M9 11v6M15 11v6" />
                </svg>
                {f.dir === 'arr' && f.baggage ? (
                  <h4>{copy.tiles.carousel} <em>{f.baggage}</em></h4>
                ) : (
                  <h4 className="fdx-muted">{copy.tiles.carousel} <em>—</em></h4>
                )}
              </div>
              <p>{f.dir === 'arr' && f.baggage
                ? copy.tiles.baggageReady
                : copy.tiles.baggagePending}</p>
            </motion.div>

            {showAlert && (
              <motion.div className={`fdx-tile fdx-tile-alert ${f.status === 'cancelled' ? 'is-bad' : 'is-warn'}`} variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
                <div className="fdx-tile-eyebrow">{f.status === 'cancelled' ? copy.tiles.cancellation : copy.tiles.serviceNotice}</div>
                <h4>{f.status === 'cancelled' ? copy.tiles.cancelledTitle : `${statusText.delayed} ${f.estimated}`}</h4>
                <p>{f.status === 'cancelled'
                  ? copy.tiles.cancelledBody
                  : copy.tiles.delayedBody}</p>
              </motion.div>
            )}

            <motion.div className="fdx-tile fdx-tile-help" variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
              <div className="fdx-tile-eyebrow">{copy.tiles.needAssistance}</div>
              <h4>{copy.tiles.guestAgent}</h4>
              <p>{copy.tiles.concierge}</p>
              <div className="fdx-help-actions">
                <Link href="/contact" className="fdx-help-btn">{copy.tiles.contact} <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
                <Link href="/services" className="fdx-help-btn fdx-help-btn-ghost">{copy.tiles.services}</Link>
              </div>
            </motion.div>
          </motion.div>
        </section>

        <Footer />
      </main>
    </>
  );
}

function NkcWeatherStrip() {
  const { lang } = useI18n();
  const copy = flightDetailCopy[lang] || flightDetailCopy.en;
  const w = useWeather(lang);
  if (!w || w.loading) {
    return (
      <div className="fdx-brief-wx is-loading" aria-hidden>
        <span className="fdx-brief-wx-eyebrow">{copy.weather.live}</span>
        <span className="fdx-brief-wx-skel" />
      </div>
    );
  }
  return (
    <div className="fdx-brief-wx">
      <div className="fdx-brief-wx-l">
        <span className="fdx-brief-wx-eyebrow"><span className="fdx-pulse" /> {copy.weather.live}</span>
        <strong>{Math.round(w.temp)}<em>°C</em></strong>
      </div>
      <div className="fdx-brief-wx-r">
        <span>{w.label}</span>
        <small>{copy.weather.wind} {Math.round(w.wind || 0)} km/h</small>
      </div>
    </div>
  );
}
