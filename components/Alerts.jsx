'use client';
import { motion } from 'framer-motion';
import Reveal, { stagger, fadeUp } from './Reveal';
import { useI18n } from './I18n';

const styles = [
  { cls: '', badgeKey: 'critical' },
  { cls: 'warn', badgeKey: 'warning' },
  { cls: 'info', badgeKey: 'info' },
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
          <motion.span className="section-rule" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.3 }} />
        </div>
        <a className="gold-link" href="#">
          {t.alerts.viewAll} <span>→</span>
        </a>
      </Reveal>

      <motion.div className="alerts-grid" variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
        {t.alerts.items.map((a, i) => {
          const s = styles[i] || styles[2];
          return (
            <motion.div key={i} className={`alert-card ${s.cls}`} variants={fadeUp} whileHover={{ y: -6 }}>
              <div className="alert-head">
                <span className="badge">{t.alerts.badges[s.badgeKey]}</span>
                <span className="alert-time">{t.alerts.updated} · {a.time}</span>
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
