'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import PageNav from '@/components/PageNav';
import Footer from '@/components/Footer';
import AirlineLogo from '@/components/AirlineLogo';
import { ALL_FLIGHTS, STATUS_META } from '@/lib/flights';
import { useI18n } from '@/components/I18n';
import { flightsPageCopy, localeByLang, statusLabels } from '@/lib/pageCopy';

const STATUS_FILTERS = [
  { key: 'all' },
  { key: 'on-time' },
  { key: 'delayed' },
  { key: 'boarding' },
  { key: 'landed' },
  { key: 'cancelled' },
];

const PAGE_SIZE = 8;

function fmtClock(d, locale) {
  return d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', hour12: false });
}

function fmtDay(d, locale) {
  return d.toLocaleDateString(locale, { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
}

export default function FlightsPage() {
  const { lang } = useI18n();
  const copy = flightsPageCopy[lang] || flightsPageCopy.en;
  const locale = localeByLang[lang] || localeByLang.en;
  const statusText = statusLabels[lang] || statusLabels.en;
  const statusFilters = STATUS_FILTERS.map((item) => ({ ...item, label: copy.filters.status[item.key] }));
  const [tab, setTab] = useState('arr');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [shown, setShown] = useState(PAGE_SIZE);
  const [updatedAt, setUpdatedAt] = useState(null);
  const [now, setNow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));

  useEffect(() => {
    const current = new Date();
    setNow(current);
    setUpdatedAt(current);
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  const minutesAgo = now && updatedAt ? Math.max(0, Math.floor((now - updatedAt) / 60000)) : 0;

  const todayFlights = useMemo(() => ALL_FLIGHTS.filter((f) => f.date === date), [date]);
  const stats = useMemo(() => {
    const total = todayFlights.length;
    const onTime = todayFlights.filter((f) => f.status === 'on-time' || f.status === 'landed' || f.status === 'boarding').length;
    const delayed = todayFlights.filter((f) => f.status === 'delayed').length;
    const cancelled = todayFlights.filter((f) => f.status === 'cancelled').length;
    const pct = total ? Math.round((onTime / total) * 100) : 100;
    return { total, onTime, delayed, cancelled, pct };
  }, [todayFlights]);

  const liveStrip = useMemo(() => {
    return [...ALL_FLIGHTS]
      .filter((f) => f.date === date && (f.status === 'boarding' || f.status === 'on-time' || f.status === 'delayed'))
      .sort((a, b) => a.time.localeCompare(b.time))
      .slice(0, 8);
  }, [date]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_FLIGHTS.filter((f) => f.dir === tab)
      .filter((f) => (status === 'all' ? true : f.status === status))
      .filter((f) => (date ? f.date === date : true))
      .filter((f) => {
        if (!q) return true;
        return (
          f.flight.toLowerCase().includes(q) ||
          f.city.toLowerCase().includes(q) ||
          f.iata.toLowerCase().includes(q) ||
          f.airline.toLowerCase().includes(q)
        );
      });
  }, [tab, query, date, status]);

  useEffect(() => setShown(PAGE_SIZE), [tab, query, date, status]);

  useEffect(() => {
    document.title = copy.title;
  }, [copy.title]);

  const visible = filtered.slice(0, shown);

  const refresh = () => setUpdatedAt(new Date());
  const lastSyncLabel = !updatedAt || minutesAgo === 0 ? copy.hero.justNow : copy.hero.minutesAgo.replace('{n}', String(minutesAgo));
  const onTimeFoot = copy.hero.onTimeFoot.replace('{onTime}', String(stats.onTime)).replace('{total}', String(stats.total));

  return (
    <>
      <main className="page-shell flights-page-shell">
        <PageNav active="flights" overlay />

        <header className="flights-hero">
          <div className="flights-hero-bg" aria-hidden />
          <div className="flights-hero-tint" aria-hidden />
          <div className="flights-hero-grid" aria-hidden />

          <div className="flights-hero-inner">
            <div className="flights-hero-top">
              <div className="live-meta"><span className="live-dot" aria-hidden /> {copy.hero.live}</div>
              <div className="flights-hero-clock">
                <span className="fhc-time" suppressHydrationWarning>{now ? fmtClock(now, locale) : '--:--'}</span>
                <span className="fhc-zone">{copy.hero.clockZone}</span>
              </div>
            </div>

            <div className="flights-hero-body">
              <div className="kicker"><span>03</span> {copy.hero.kicker}</div>
              <h1 className="flights-hero-title">
                {copy.hero.title} <em>NKC</em>
              </h1>
              <p className="flights-hero-sub" suppressHydrationWarning>
                {now ? fmtDay(now, locale) : ''}{now ? '. ' : ''}{copy.hero.sub}
              </p>
            </div>

            <div className="ops-ribbon">
              <div className="ops-cell">
                <span className="ops-eyebrow">{copy.hero.movements}</span>
                <span className="ops-num">{stats.total}</span>
                <span className="ops-foot">{copy.hero.scheduledToday}</span>
              </div>
              <div className="ops-cell ops-cell-accent">
                <span className="ops-eyebrow">{copy.hero.onTime}</span>
                <span className="ops-num"><em>{stats.pct}</em>%</span>
                <span className="ops-foot">{onTimeFoot}</span>
              </div>
              <div className="ops-cell">
                <span className="ops-eyebrow">{copy.hero.delayed}</span>
                <span className="ops-num ops-num-warn">{stats.delayed}</span>
                <span className="ops-foot">{copy.hero.monitorDisplays}</span>
              </div>
              <div className="ops-cell">
                <span className="ops-eyebrow">{copy.hero.cancelled}</span>
                <span className="ops-num ops-num-bad">{stats.cancelled}</span>
                <span className="ops-foot">{copy.hero.contactAirline}</span>
              </div>
              <button className="ops-refresh" onClick={refresh} aria-label={copy.hero.refreshAria}>
                <span className="ops-refresh-meta">
                  <small>{copy.hero.lastSync}</small>
                  <strong>{lastSyncLabel}</strong>
                </span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12a9 9 0 0 1 15.5-6.3L21 8" />
                  <path d="M21 3v5h-5" />
                  <path d="M21 12a9 9 0 0 1-15.5 6.3L3 16" />
                  <path d="M3 21v-5h5" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {liveStrip.length > 0 && (
          <section className="now-rail" aria-label={copy.nowRail.aria}>
            <div className="now-rail-head">
              <div className="now-rail-eyebrow">
                <span className="nr-pulse" aria-hidden />
                {copy.nowRail.title}
              </div>
              <small>{copy.nowRail.sub}</small>
            </div>
            <div className="now-rail-track">
              <div className="now-rail-inner">
                {[...liveStrip, ...liveStrip].map((f, i) => {
                  const meta = STATUS_META[f.status];
                  return (
                    <Link key={`${f.id}-${i}`} href={`/flights/${f.id}`} className="now-card">
                      <div className="now-card-top">
                        <AirlineLogo code={f.airlineCode} name={f.airline} size="sm" />
                        <span className={`pill ${meta.cls}`}>{statusText[f.status]}</span>
                      </div>
                      <div className="now-card-route">
                        <strong>{f.dir === 'arr' ? f.iata : 'NKC'}</strong>
                        <span className="now-card-arrow" aria-hidden>
                          <svg width="22" height="10" viewBox="0 0 22 10" fill="none"><path d="M0 5h20m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                        </span>
                        <strong>{f.dir === 'arr' ? 'NKC' : f.iata}</strong>
                      </div>
                      <div className="now-card-foot">
                        <span className="now-card-time">{f.time}</span>
                        <span className="now-card-flight">{f.flight}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        <section className="board-shell">
          <div className="tabs-large" role="tablist">
            <button role="tab" aria-selected={tab === 'arr'} className={tab === 'arr' ? 'on' : ''} onClick={() => setTab('arr')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m20 14-6 6-5-5-7 7M3 13v7h7" /></svg>
              {copy.tabs.arr}
              <span className="tab-count">{ALL_FLIGHTS.filter((f) => f.dir === 'arr').length}</span>
            </button>
            <button role="tab" aria-selected={tab === 'dep'} className={tab === 'dep' ? 'on' : ''} onClick={() => setTab('dep')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m4 14 6-6 5 5 7-7M21 13V6h-7" /></svg>
              {copy.tabs.dep}
              <span className="tab-count">{ALL_FLIGHTS.filter((f) => f.dir === 'dep').length}</span>
            </button>
          </div>

          <div className="filters">
            <label className="f-input">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
              <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={copy.filters.searchPlaceholder} />
            </label>
            <label className="f-input f-date">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <div className="f-status">
              {statusFilters.map((s) => (
                <button key={s.key} className={status === s.key ? 'on' : ''} onClick={() => setStatus(s.key)}>{s.label}</button>
              ))}
            </div>
          </div>

          <div className="board-meta">
            <div className="board-count">
              <span className="board-count-num">{filtered.length}</span>
              <span className="board-count-lbl">{tab === 'arr' ? copy.board.count.arr : copy.board.count.dep}{status !== 'all' || query ? copy.board.matching : copy.board.today}</span>
            </div>
            <div className="board-legend" aria-hidden>
              <span><i className="lg-dot lg-on" /> {copy.board.legend.onTime}</span>
              <span><i className="lg-dot lg-bd" /> {copy.board.legend.boarding}</span>
              <span><i className="lg-dot lg-dl" /> {copy.board.legend.delayed}</span>
              <span><i className="lg-dot lg-cn" /> {copy.board.legend.cancelled}</span>
            </div>
          </div>

          <div className="board-table" role="table" aria-label={tab === 'arr' ? copy.board.aria.arr : copy.board.aria.dep}>
            <div className="board-row board-head" role="row">
              <div>{copy.board.headers.time}</div>
              <div>{copy.board.headers.flight}</div>
              <div>{tab === 'arr' ? copy.board.headers.arr : copy.board.headers.dep}</div>
              <div>{copy.board.headers.terminal}</div>
              <div>{copy.board.headers.gate}</div>
              <div className="ta-r">{copy.board.headers.status}</div>
            </div>

            <AnimatePresence mode="popLayout">
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <div key={`sk-${i}`} className="skeleton-row" aria-hidden>
                    <div className="skeleton sk-time" />
                    <div className="sk-flight">
                      <div className="skeleton sk-logo" />
                      <div className="sk-flight-text">
                        <div className="skeleton" style={{ width: '60%' }} />
                        <div className="skeleton" style={{ width: '40%', height: 10 }} />
                      </div>
                    </div>
                    <div className="sk-flight-text">
                      <div className="skeleton" style={{ width: '70%' }} />
                      <div className="skeleton" style={{ width: '30%', height: 10 }} />
                    </div>
                    <div className="skeleton" style={{ width: 40 }} />
                    <div className="skeleton" style={{ width: 32 }} />
                    <div className="skeleton sk-pill" />
                  </div>
                ))
              ) : visible.length === 0 ? (
                <motion.div key="empty" className="board-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="empty-icon" aria-hidden>
                    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4">
                      <circle cx="28" cy="28" r="16" />
                      <path d="M40 40l10 10" strokeLinecap="round" />
                      <path d="M24 22c-1.5 0-2.8 1.3-2.8 2.8" opacity=".5" />
                      <path d="M28 10l1.5 5L34 13l-2.5 4 5 1.5-4.5 2 2.5 4.5-4-2-1.5 5-1.5-5-4 2 2.5-4.5-4.5-2 5-1.5L22 13l4.5 2L28 10z" strokeWidth="1.2" />
                    </svg>
                  </div>
                  <h3>{copy.board.emptyTitle}</h3>
                  <p>{copy.board.emptyBody}</p>
                  <button className="btn-ghost" onClick={() => { setQuery(''); setStatus('all'); }}>{copy.filters.reset}</button>
                </motion.div>
              ) : (
                visible.map((f, i) => {
                  const meta = STATUS_META[f.status];
                  const isDelayed = f.status === 'delayed' && f.estimated && f.estimated !== '—';
                  return (
                    <motion.div
                      key={f.id}
                      role="row"
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, delay: i * 0.02 }}
                    >
                      <Link href={`/flights/${f.id}`} className={`board-row board-row-data ${f.status === 'boarding' ? 'is-boarding' : ''}`} data-airline={f.airlineCode}>
                        <div className="b-time">
                          <span className={isDelayed ? 'b-time-old' : ''}>{f.time}</span>
                          {isDelayed && <span className="b-time-new">{f.estimated}</span>}
                        </div>
                        <div className="b-flight">
                          <AirlineLogo code={f.airlineCode} name={f.airline} size="md" />
                          <div>
                            <strong>{f.flight}</strong>
                            <small>{f.airline}</small>
                          </div>
                        </div>
                        <div className="b-city">
                          <strong>{f.city}</strong>
                          <small>{f.iata}</small>
                        </div>
                        <div>{f.terminal}</div>
                        <div>{f.gate}</div>
                        <div className="ta-r"><span className={`pill ${meta.cls}`}>{statusText[f.status]}</span></div>
                      </Link>
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>

          {filtered.length > shown && (
            <div className="board-more">
              <button className="btn-outline-dark" onClick={() => setShown((n) => n + PAGE_SIZE)}>
                {copy.filters.showMore}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              <small>{copy.board.showing} {visible.length} {copy.board.of} {filtered.length}</small>
            </div>
          )}
        </section>

        <Footer />
      </main>
    </>
  );
}
