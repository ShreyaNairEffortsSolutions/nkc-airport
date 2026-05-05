'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import CountUp from './CountUp';
import { useI18n } from './I18n';

export default function Statement() {
  const ref = useRef(null);
  const { t } = useI18n();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1.0]);

  const blocks = [
    { num: 20, suf: '+', lbl: t.statement.airlines, sub: t.statement.airlinesSub },
    { num: 40, suf: '+', lbl: t.statement.destinations, sub: t.statement.destinationsSub },
    { num: 2.4, suf: 'M', dec: 1, lbl: t.statement.passengers, sub: t.statement.passengersSub },
  ];

  const milestones = t.statement.milestones || [
    { y: '1955', l: 'Founded as Nouakchott Aerodrome' },
    { y: '1996', l: 'International terminal opens' },
    { y: '2016', l: 'Oumtounsy modernization complete' },
    { y: '2024', l: 'Terminal expansion programme' },
    { y: '2026', l: 'Smart-airport rollout', active: true },
  ];

  return (
    <section ref={ref} className="statement">
      <div className="statement-left">
        <motion.div className="kicker" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false }} transition={{ duration: 0.8 }}>
          {t.statement.kicker}
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} transition={{ duration: 1, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}>
          {t.statement.titlePre}<em>{t.statement.titleEm}</em>{t.statement.titlePost}
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} transition={{ duration: 0.9, delay: 0.25 }}>
          {t.statement.body}
        </motion.p>
        <motion.div className="signature" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }} transition={{ duration: 1, delay: 0.4 }}>
          <div>
            {t.statement.ceo}<small>{t.statement.role}</small>
          </div>
        </motion.div>

        <motion.ol
          className="timeline"
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.3 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
          aria-label="Airport milestones"
        >
          {milestones.map((m) => (
            <motion.li
              key={m.y}
              className={`timeline-item ${m.active ? 'is-active' : ''}`}
              variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } } }}
            >
              <span className="timeline-dot" />
              <span className="timeline-year">{m.y}</span>
              <span className="timeline-label">{m.l}</span>
            </motion.li>
          ))}
        </motion.ol>

        <motion.div className="stat-blocks" initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.3 }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } } }}>
          {blocks.map((b) => (
            <motion.div key={b.lbl} className="stat-block" variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] } } }}>
              <div className="num">
                <CountUp to={b.num} decimals={b.dec || 0} />
                <small>{b.suf}</small>
              </div>
              <span className="lbl">{b.lbl}</span>
              <span className="lbl-sub">{b.sub}</span>
            </motion.div>
          ))}
        </motion.div>

        <svg className="pattern" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="lat" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
              <g fill="none" stroke="#C8922A" strokeWidth="0.8">
                <polygon points="25,3 30,18 45,18 33,28 38,45 25,35 12,45 17,28 5,18 20,18" />
                <circle cx="25" cy="25" r="22" />
                <path d="M3,25 L47,25 M25,3 L25,47 M9,9 L41,41 M41,9 L9,41" />
              </g>
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#lat)" />
        </svg>
      </div>
      <div className="statement-right">
        <motion.div className="statement-img" style={{ y: imgY, scale: imgScale }} />
        <motion.div className="statement-caption" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} transition={{ duration: 0.8, delay: 0.6 }}>
          <span>
            {t.statement.caption1}<br />
            {t.statement.caption2}
          </span>
          <strong>{t.statement.captionStrong}</strong>
        </motion.div>
      </div>
    </section>
  );
}
