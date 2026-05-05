'use client';
import { motion } from 'framer-motion';
import Reveal, { stagger, fadeUp } from './Reveal';
import { useI18n } from './I18n';

const icons = [
  (<svg width="42" height="42" viewBox="0 0 24 24" fill="none" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.27 6.96 8.73 5.05 8.73-5.05M12 22.08V12"/></svg>),
  (<svg width="42" height="42" viewBox="0 0 24 24" fill="none" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 7V5a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v2"/><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M9 11v6M15 11v6"/></svg>),
  (<svg width="42" height="42" viewBox="0 0 24 24" fill="none" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="13" rx="2"/><path d="M2 13h20M6 17h2M16 17h2M5 7l1.5-3a2 2 0 0 1 1.8-1h7.4a2 2 0 0 1 1.8 1L19 7"/></svg>),
  (<svg width="42" height="42" viewBox="0 0 24 24" fill="none" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M14 16H9m10 0h2v-3.15a1 1 0 0 0-.84-.99L17 11l-2.7-3.6a1 1 0 0 0-.8-.4H5a2 2 0 0 0-2 1.85L2.14 16a1 1 0 0 0 1 1H5"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>),
  (<svg width="42" height="42" viewBox="0 0 24 24" fill="none" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21V11a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10M3 21h18M3 16h18M9 7V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3"/></svg>),
];

export default function Services() {
  const { t } = useI18n();
  return (
    <section id="services" className="services">
      <SectionHead num={t.services.kicker} title={<>{t.services.title}<em>{t.services.titleEm}</em></>} sub={t.services.sub} />
      <motion.div className="svc-grid" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.2 }}>
        {t.services.cards.map((c, i) => (
          <motion.div key={i} className="svc-card" variants={fadeUp} whileHover={{ y: -10, transition: { duration: 0.3 } }}>
            <div className="svc-num">{String(i + 1).padStart(2, '0')}</div>
            <div className="svc-icon">{icons[i]}</div>
            <div>
              <h3>{c.t}</h3>
              <small>{c.s}</small>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export function SectionHead({ num, title, sub, right }) {
  return (
    <Reveal className="section-head">
      <div className="section-head-l">
        <div className="section-num-row">
          <span className="section-num">— {num}</span>
        </div>
        <h2 className="section-title">{title}</h2>
        <motion.span
          className="section-rule"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </div>
      {sub && <p className="section-sub">{sub}</p>}
      {right}
    </Reveal>
  );
}
