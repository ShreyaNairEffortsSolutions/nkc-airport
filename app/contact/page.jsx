'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import PageNav from '@/components/PageNav';
import Footer from '@/components/Footer';
import ScrollScene from '@/components/ScrollScene';
import { useI18n } from '@/components/I18n';
import { contactPageCopy } from '@/lib/pageCopy';

const CHANNELS = [
  {
    key: 'switchboard',
    href: 'tel:+22245252525',
    external: true,
    paths: ['M22 16.92V20a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 2 4.18 2 2 0 0 1 4 2h3.08l2 5-2.5 1.5a16 16 0 0 0 7 7L15 13l5 2v1.92z'],
  },
  {
    key: 'general',
    href: 'mailto:info@nkc-airport.mr',
    external: true,
    paths: ['M4 6h16v12H4z', 'm4 7 8 6 8-6'],
  },
  {
    key: 'press',
    href: 'mailto:press@terminalsholding.mr',
    external: true,
    paths: ['M4 19h4l10-10-4-4L4 15v4z', 'M14 5l4 4', 'M3 21h18'],
  },
  {
    key: 'visit',
    href: '/airport-info',
    external: false,
    paths: ['M12 21s7-8 7-13a7 7 0 1 0-14 0c0 5 7 13 7 13z', 'M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
  },
];

const HELP_LINKS = [
  { key: 'flights', href: '/flights' },
  { key: 'travel', href: '/airport-info' },
  { key: 'services', href: '/services' },
  { key: 'about', href: '/about' },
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

function ActionLink({ href, external, className, children }) {
  if (external) {
    return <a href={href} className={className}>{children}</a>;
  }
  return <Link href={href} className={className}>{children}</Link>;
}

export default function ContactPage() {
  const { lang } = useI18n();
  const copy = contactPageCopy[lang] || contactPageCopy.en;
  const channels = CHANNELS.map((item, index) => ({ ...item, ...copy.channels.items[index] }));
  const help = HELP_LINKS.map((item, index) => ({ ...item, ...copy.help.items[index] }));

  useEffect(() => {
    document.title = copy.title;
  }, [copy.title]);

  return (
    <main className="page-shell contact-page-shell">
      <PageNav active="contact" overlay />

      <section className="info-hero contact-hero">
        <div className="info-hero-bg" />
        <div className="info-hero-tint" />
        <div className="contact-hero-grid" aria-hidden />
        <div className="info-hero-inner contact-hero-inner">
          <motion.div
            className="contact-hero-copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="kicker"><span>07</span> {copy.hero.kicker}</div>
            <h1 className="info-hero-title">{copy.hero.title}<em>{copy.hero.titleEm}</em></h1>
            <p>{copy.hero.body}</p>
            <motion.div
              className="contact-hero-facts"
              initial="hidden"
              animate="show"
              variants={stagger(0.08)}
            >
              {copy.hero.facts.map((item) => (
                <motion.div key={item.k} variants={fadeUp}>
                  <small>{item.k}</small>
                  <strong>{item.v}</strong>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <ScrollScene as="section" className="info-shell contact-channels-section" mode="reveal" amount={0.55} style={{ position: 'relative' }}>
        <div className="info-block-head">
          <div className="kicker"><span>01</span> {copy.channels.kicker}</div>
          <h2 className="section-title">{copy.channels.title}<em>{copy.channels.titleEm}</em></h2>
          <p>{copy.channels.body}</p>
        </div>

        <motion.div className="contact-channel-grid" initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.15 }} variants={stagger(0.08)}>
          {channels.map((item) => (
            <motion.article key={item.key} className="contact-channel-card" variants={fadeUp}>
              <div className="contact-channel-icon"><Glyph paths={item.paths} /></div>
              <small>{item.eyebrow}</small>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <ActionLink href={item.href} external={item.external} className="contact-channel-link">
                {item.cta}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </ActionLink>
            </motion.article>
          ))}
        </motion.div>
      </ScrollScene>

      <ScrollScene as="section" className="info-shell contact-visit-section" mode="pan" amount={0.42} style={{ position: 'relative' }}>
        <div className="info-block-head">
          <div className="kicker"><span>02</span> {copy.visit.kicker}</div>
          <h2 className="section-title">{copy.visit.title}<em>{copy.visit.titleEm}</em></h2>
          <p>{copy.visit.body}</p>
        </div>

        <div className="contact-visit-grid">
          <motion.article className="contact-visit-card" initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.65, ease: [0.2, 0.8, 0.2, 1] }}>
            <small>{copy.visit.panelEyebrow}</small>
            <h3>{copy.visit.panelTitle}</h3>
            <p>{copy.visit.panelBody}</p>
            <div className="contact-visit-stack">
              <strong>{copy.visit.addressTitle}</strong>
              <span>{copy.visit.addressLine1}</span>
              <span>{copy.visit.addressLine2}</span>
            </div>
          </motion.article>

          <motion.div className="contact-reference-grid" initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.2 }} variants={stagger(0.08)}>
            {copy.visit.items.map((item) => (
              <motion.article key={item.label} className="contact-reference-card" variants={fadeUp}>
                <small>{item.label}</small>
                <strong>{item.value}</strong>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </ScrollScene>

      <ScrollScene as="section" className="info-shell contact-help-section" mode="zoom" amount={0.45} style={{ position: 'relative' }}>
        <div className="info-block-head">
          <div className="kicker"><span>03</span> {copy.help.kicker}</div>
          <h2 className="section-title">{copy.help.title}<em>{copy.help.titleEm}</em></h2>
          <p>{copy.help.body}</p>
        </div>

        <motion.div className="contact-help-grid" initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.15 }} variants={stagger(0.08)}>
          {help.map((item, index) => (
            <motion.article key={item.key} className="contact-help-card" variants={fadeUp}>
              <small>{item.eyebrow || String(index + 1).padStart(2, '0')}</small>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <Link href={item.href} className="contact-help-link">
                {item.cta}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </ScrollScene>

      <section className="contact-page-cta">
        <div className="contact-page-cta-inner">
          <div className="contact-page-cta-copy">
            <div className="kicker"><span>04</span> {copy.cta.kicker}</div>
            <h2 className="contact-cta-title">{copy.cta.title}<em>{copy.cta.titleEm}</em></h2>
            <p>{copy.cta.body}</p>
          </div>
          <div className="contact-page-cta-actions">
            <Link href="/flights" className="btn-gold">{copy.cta.primary}</Link>
            <Link href="/airport-info" className="about-cta-outline">{copy.cta.secondary}</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}