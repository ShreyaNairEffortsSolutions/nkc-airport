'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import PageNav from '@/components/PageNav';
import Footer from '@/components/Footer';
import ScrollScene from '@/components/ScrollScene';
import { useI18n } from '@/components/I18n';
import { servicesPageCopy } from '@/lib/pageCopy';

const FEATURES = [
  {
    key: 'checkin',
    paths: ['M6 7V5a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v2', 'M3 7h18v14H3z', 'M9 11h6M9 15h6'],
  },
  {
    key: 'baggage',
    paths: ['M7 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2', 'M5 7h14v13H5z', 'M9 11v6M15 11v6'],
  },
  {
    key: 'access',
    paths: ['M5 16h14l-1.5-5h-11L5 16z', 'M7 16v2', 'M17 16v2', 'M7 11l1.5-3h7L17 11'],
  },
  {
    key: 'dwell',
    paths: ['M4 10h16v8H4z', 'M7 10V7a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v3', 'M9 14h6'],
  },
];

const AMENITIES = [
  {
    key: 'wifi',
    paths: ['M5 13a10 10 0 0 1 14 0', 'M8.5 16.5a5 5 0 0 1 7 0', 'M12 20h.01'],
  },
  {
    key: 'prayer',
    paths: ['M12 3l4 4-4 4-4-4 4-4z', 'M12 11v10', 'M8 21h8'],
  },
  {
    key: 'food',
    paths: ['M4 3v8a4 4 0 0 0 8 0V3', 'M8 3v18', 'M16 3c-2 0-3 2-3 5s1 5 3 5v8'],
  },
  {
    key: 'retail',
    paths: ['M3 7h18l-2 13H5L3 7z', 'M8 7V5a4 4 0 0 1 8 0v2'],
  },
  {
    key: 'medical',
    paths: ['M12 4v16', 'M4 12h16'],
  },
  {
    key: 'lostfound',
    paths: ['M12 8v4', 'M12 16h.01', 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z'],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] } },
};

const stagger = (delay = 0.08) => ({
  hidden: {},
  show: { transition: { staggerChildren: delay, delayChildren: 0.08 } },
});

function Glyph({ paths }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths.map((path) => <path key={path} d={path} />)}
    </svg>
  );
}

export default function ServicesPage() {
  const { lang } = useI18n();
  const copy = servicesPageCopy[lang] || servicesPageCopy.en;
  const featured = FEATURES.map((item, index) => ({ ...item, ...copy.featured.items[index] }));
  const amenities = AMENITIES.map((item, index) => ({ ...item, ...copy.amenities.items[index] }));

  useEffect(() => {
    document.title = copy.title;
  }, [copy.title]);

  return (
    <main className="page-shell services-page-shell">
      <PageNav active="services" overlay />

      <section className="info-hero services-route-hero">
        <div className="info-hero-bg" />
        <div className="info-hero-tint" />
        <div className="services-hero-grid" aria-hidden />
        <div className="info-hero-inner services-hero-inner">
          <div className="services-hero-stage">
            <motion.div
              className="services-hero-copy"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div className="kicker"><span>06</span> {copy.hero.kicker}</div>
              <h1 className="info-hero-title">{copy.hero.title}<em>{copy.hero.titleEm}</em></h1>
              <p>{copy.hero.body}</p>
              <div className="services-hero-facts">
                {copy.hero.facts.map((item) => (
                  <div key={item.k}>
                    <small>{item.k}</small>
                    <strong>{item.v}</strong>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.aside
              className="services-hero-card"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div className="services-hero-card-head">
                <small>{copy.hero.panelEyebrow}</small>
                <strong>{copy.hero.panelTitle}</strong>
              </div>
              <p>{copy.hero.panelBody}</p>
              <div className="services-hero-mini">
                {copy.hero.mini.map((item) => (
                  <div key={item.k} className="services-hero-mini-item">
                    <small>{item.k}</small>
                    <strong>{item.v}</strong>
                  </div>
                ))}
              </div>
            </motion.aside>
          </div>

          <motion.div
            className="services-hero-ribbon"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {copy.hero.ribbon.map((item) => (
              <div key={item} className="services-hero-ribbon-item">{item}</div>
            ))}
          </motion.div>
        </div>
      </section>

      <ScrollScene as="section" className="info-shell services-featured-section" mode="reveal" amount={0.55} style={{ position: 'relative' }}>
        <div className="info-block-head">
          <div className="kicker"><span>01</span> {copy.featured.kicker}</div>
          <h2 className="section-title">{copy.featured.title}<em>{copy.featured.titleEm}</em></h2>
          <p>{copy.featured.body}</p>
        </div>

        <motion.div className="services-featured-grid" initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.15 }} variants={stagger(0.08)}>
          {featured.map((item, index) => (
            <motion.article key={item.key} className="services-feature-card" variants={fadeUp}>
              <div className="services-feature-card-top">
                <span className="services-feature-index">{String(index + 1).padStart(2, '0')}</span>
                <div className="services-feature-icon"><Glyph paths={item.paths} /></div>
              </div>
              <small>{item.eyebrow}</small>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <strong>{item.meta}</strong>
            </motion.article>
          ))}
        </motion.div>
      </ScrollScene>

      <ScrollScene as="section" className="info-shell services-journey-section" mode="pan" amount={0.4} style={{ position: 'relative' }}>
        <div className="info-block-head">
          <div className="kicker"><span>02</span> {copy.journey.kicker}</div>
          <h2 className="section-title">{copy.journey.title}<em>{copy.journey.titleEm}</em></h2>
          <p>{copy.journey.body}</p>
        </div>

        <motion.div className="services-journey-grid" initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.15 }} variants={stagger(0.08)}>
          {copy.journey.items.map((item) => (
            <motion.article key={item.step} className="services-journey-card" variants={fadeUp}>
              <small>{item.step}</small>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </motion.article>
          ))}
        </motion.div>
      </ScrollScene>

      <ScrollScene as="section" className="info-shell services-amenities-section" mode="zoom" amount={0.45} style={{ position: 'relative' }}>
        <div className="info-block-head">
          <div className="kicker"><span>03</span> {copy.amenities.kicker}</div>
          <h2 className="section-title">{copy.amenities.title}<em>{copy.amenities.titleEm}</em></h2>
          <p>{copy.amenities.body}</p>
        </div>

        <motion.div className="svc-mini-grid services-amenity-grid" initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.18 }} variants={stagger(0.06)}>
          {amenities.map((item) => (
            <motion.article key={item.key} className="svc-mini services-amenity" variants={fadeUp}>
              <div className="svc-mini-icon"><Glyph paths={item.paths} /></div>
              <h4>{item.title}</h4>
              <small>{item.note}</small>
            </motion.article>
          ))}
        </motion.div>
      </ScrollScene>

      <section className="services-page-cta">
        <div className="services-page-cta-inner">
          <div className="services-page-cta-copy">
            <div className="kicker"><span>04</span> {copy.cta.kicker}</div>
            <h2 className="services-cta-title">{copy.cta.title}<em>{copy.cta.titleEm}</em></h2>
            <p>{copy.cta.body}</p>
          </div>
          <div className="services-page-cta-actions">
            <Link href="/flights" className="btn-gold">{copy.cta.primary}</Link>
            <Link href="/contact" className="about-cta-outline">{copy.cta.secondary}</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}