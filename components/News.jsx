'use client';
import { motion } from 'framer-motion';
import { SectionHead } from './Services';
import { stagger, fadeUp } from './Reveal';
import Magnetic from './Magnetic';
import { useI18n } from './I18n';

const sideImgs = [
  'https://images.unsplash.com/photo-1583416750470-965b2707b355?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&w=600&q=80',
];

export default function News() {
  const { t } = useI18n();
  const f = t.news.featured;
  const initials = (f.byline || '').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase() || '✈';
  return (
    <section className="news">
      <SectionHead num={t.news.kicker} title={<>{t.news.title}<em>{t.news.titleEm}</em></>} sub={t.news.sub} />
      <div className="news-grid">
        <motion.article className="featured" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.2 }} transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }} whileHover={{ y: -6 }}>
          <div className="featured-img">
            <img src="https://images.unsplash.com/photo-1556388158-158ea5ccacbd?auto=format&fit=crop&w=1800&q=80" alt="" />
            <div className="featured-img-overlay">
              <span className="cat-pill gold">{f.cat}</span>
              <span className="read-time">{f.readTime}</span>
            </div>
          </div>
          <div className="featured-body">
            <h3>{f.h}</h3>
            <p>{f.p}</p>
            <div className="byline">
              <div className="byline-avatar">{initials || 'YT'}</div>
              <div className="byline-meta">
                <strong>{f.byline}</strong>
                {f.role}
              </div>
            </div>
          </div>
        </motion.article>

        <motion.div className="side-news" variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.15 }}>
          {t.news.side.map((s, i) => (
            <motion.article key={i} className="side-card" variants={fadeUp} whileHover={{ x: 8 }}>
              <div className="side-thumb"><img src={sideImgs[i]} alt="" /></div>
              <div className="side-body">
                <span className="cat">{s.cat}</span>
                <h4>{s.h}</h4>
                <span className="date">{s.d}</span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
      <div className="center">
        <Magnetic className="btn-outline" href="/news" strength={0.4}>
          {t.news.viewAll}{' '}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Magnetic>
      </div>
    </section>
  );
}
