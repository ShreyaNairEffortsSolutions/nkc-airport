'use client';
import { motion } from 'framer-motion';
import Reveal, { stagger, fadeUp } from './Reveal';
import { useI18n } from './I18n';

const styles = [
  { cls: '', badgeKey: 'critical', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <path d="M12 9v4M12 17h.01" />
    </svg>
  ) },
  { cls: 'warn', badgeKey: 'warning', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6M12 17h.01" />
    </svg>
  ) },
  { cls: 'info', badgeKey: 'info', icon: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7h.01" />
    </svg>
  ) },
];

export default function Alerts() {
  const { t } = useI18n();
  return (
    <section className="alerts">
      <Reveal className="section-head">
        <div className="section-head-l">
          <div className="section-num-row">
            <span className="section-num">{t.alerts.kicker}</span>
          </div>
          <h2 className="section-title">
            {t.alerts.title}<em>{t.alerts.titleEm}</em>
          </h2>
          <motion.span className="section-rule" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: false }} transition={{ duration: 0.9, delay: 0.3 }} />
        </div>
        <a className="gold-link" href="/alerts">
          {t.alerts.viewAll} <span>→</span>
        </a>
      </Reveal>

      <motion.div className="alerts-grid" variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.2 }}>
        {t.alerts.items.map((a, i) => {
          const s = styles[i] || styles[2];
          return (
            <motion.div key={i} className={`alert-card ${s.cls}`} variants={fadeUp} whileHover={{ y: -6 }}>
              <div className="alert-head">
                <div className="alert-medallion" aria-hidden>{s.icon}</div>
                <div className="alert-head-meta">
                  <span className="badge">{t.alerts.badges[s.badgeKey]}</span>
                  <span className="alert-time">{t.alerts.updated} · {a.time}</span>
                </div>
              </div>
              <h3>{a.h}</h3>
              <p>{a.p}</p>
              <div className="alert-foot">
                <span className="expiry">{a.exp ? `${t.alerts.expires} · ${a.exp}` : t.alerts.effective}</span>
                <a href="#">{t.alerts.readMore}</a>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
