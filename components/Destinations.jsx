'use client';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHead } from './Services';
import { stagger } from './Reveal';
import Magnetic from './Magnetic';
import { useI18n } from './I18n';

const destReveal = {
  hidden: { opacity: 0, y: 30, clipPath: 'inset(0 100% 0 0)' },
  show: {
    opacity: 1,
    y: 0,
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 1.1, ease: [0.77, 0, 0.175, 1] },
  },
};

const dests = [
  { iata: 'DXB', code: 'EK · daily', cls: 'd-1', region: 'me', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80' },
  { iata: 'CDG', code: 'AF', cls: 'd-2', region: 'eu', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80' },
  { iata: 'CMN', code: 'AT', cls: 'd-3', region: 'af', img: 'https://images.unsplash.com/photo-1577147443647-81856d5151af?auto=format&fit=crop&w=1200&q=80', fb: 'https://images.unsplash.com/photo-1553523500-09d3aafa9e1b?auto=format&fit=crop&w=1200&q=80' },
  { iata: 'IST', code: 'TK', cls: 'd-4', region: 'eu', img: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80' },
  { iata: 'JED', code: 'SV', cls: 'd-5', region: 'me', img: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1000&q=80' },
  { iata: 'DKR', code: 'HC · 14×weekly', cls: 'd-6', region: 'af', img: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1400&q=80' },
  { iata: 'MAD', code: 'IB · 5×weekly', cls: 'd-7', region: 'eu', img: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1600&q=80' },
  { iata: 'CAI', code: 'MS · daily', cls: 'd-8', region: 'af', img: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=1400&q=80' },
];

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'af', label: 'Africa' },
  { key: 'eu', label: 'Europe' },
  { key: 'me', label: 'Middle East' },
];

export default function Destinations() {
  const { t } = useI18n();
  const [filter, setFilter] = useState('all');
  const visible = useMemo(() => filter === 'all' ? dests : dests.filter((d) => d.region === filter), [filter]);

  return (
    <section className="destinations">
      <SectionHead num={t.destinations.kicker} title={<>{t.destinations.title}<em>{t.destinations.titleEm}</em></>} sub={t.destinations.sub} />

      <div className="dest-filter" role="tablist" aria-label="Filter destinations by region">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={filter === f.key}
            className={`dest-pill ${filter === f.key ? 'on' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
            <small>{f.key === 'all' ? dests.length : dests.filter((d) => d.region === f.key).length}</small>
          </button>
        ))}
      </div>

      <motion.div key={filter} className="dest-grid" variants={stagger(0.06)} initial="hidden" animate="show">
        {visible.map((d) => {
          const c = t.destinations.cities[d.iata];
          return (
            <motion.a key={d.iata} className="dest" href="#" variants={destReveal} whileHover={{ y: -6 }}>
              <span className="iata">{d.iata}</span>
              <img
                src={d.img}
                alt={c.city}
                loading="lazy"
                {...(d.fb ? { onError: (e) => { e.currentTarget.onerror = null; e.currentTarget.src = d.fb; } } : {})}
              />
              <div className="meta">
                <div className="meta-l">
                  <h4>{c.city}</h4>
                  <small>{c.meta}</small>
                </div>
                <div className="meta-r">{d.code}</div>
              </div>
            </motion.a>
          );
        })}
      </motion.div>
      <div className="center">
        <Magnetic className="btn-outline" href="#" strength={0.4}>
          {t.destinations.button}{' '}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Magnetic>
      </div>
    </section>
  );
}
