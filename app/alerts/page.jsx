'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import PageNav from '@/components/PageNav';
import Footer from '@/components/Footer';
import ScrollScene from '@/components/ScrollScene';
import { useI18n } from '@/components/I18n';
import { alertsPageCopy, ALERTS } from '@/lib/contentCopy';
import { localeByLang } from '@/lib/pageCopy';

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] } } };
const stagger = (delay = 0.08) => ({ hidden: {}, show: { transition: { staggerChildren: delay, delayChildren: 0.05 } } });

const SEVERITY_GLYPH = {
  critical: 'M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01',
  warning: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v6M12 17h.01',
  info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7h.01',
};

function SeverityGlyph({ severity }) {
  const d = SEVERITY_GLYPH[severity] || SEVERITY_GLYPH.info;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {d.split('M').filter(Boolean).map((seg, i) => <path key={i} d={'M' + seg.trim()} />)}
    </svg>
  );
}

function formatDate(iso, locale) {
  if (!iso) return null;
  try {
    return new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
  } catch {
    return new Date(iso).toISOString().slice(0, 16).replace('T', ' ');
  }
}

export default function AlertsPage() {
  const { lang } = useI18n();
  const copy = alertsPageCopy[lang] || alertsPageCopy.en;
  const locale = localeByLang?.[lang] || (lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar-MA' : 'en-GB');

  const [category, setCategory] = useState('all');
  const [activeOnly, setActiveOnly] = useState(true);

  useEffect(() => { document.title = copy.title; }, [copy.title]);

  const enriched = useMemo(() => ALERTS.map((a) => ({ ...a, ...(copy.items[a.id] || { title: a.id, body: '' }) })), [copy]);

  const pinned = enriched.filter((a) => a.pinned && a.active);
  const filtered = enriched.filter((a) => !a.pinned)
    .filter((a) => (category === 'all' ? true : a.category === category))
    .filter((a) => (activeOnly ? a.active : true));

  const catKeys = ['all', 'flight', 'security', 'service', 'general'];

  return (
    <main className="page-shell alerts-page-shell">
      <PageNav active="alerts" overlay />

      <section className="info-hero alerts-hero">
        <div className="info-hero-bg" />
        <div className="info-hero-tint" />
        <div className="contact-hero-grid" aria-hidden />
        <div className="info-hero-inner alerts-hero-inner">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.2, 0.8, 0.2, 1] }}>
            <div className="kicker"><span>08</span> {copy.hero.kicker}</div>
            <h1 className="info-hero-title">{copy.hero.title}<em>{copy.hero.titleEm}</em></h1>
            <p>{copy.hero.body}</p>
          </motion.div>
        </div>
      </section>

      <ScrollScene as="section" className="info-shell alerts-filter-section" mode="reveal" amount={0.4}>
        <div className="alerts-filter-bar">
          <div className="alerts-filter-cats" role="tablist" aria-label={copy.filters.categoryLabel}>
            {catKeys.map((k) => (
              <button key={k} role="tab" aria-selected={category === k} className={`alerts-filter-chip${category === k ? ' on' : ''}`} onClick={() => setCategory(k)}>
                {copy.filters.categories[k]}
              </button>
            ))}
          </div>
          <label className="alerts-toggle">
            <input type="checkbox" checked={activeOnly} onChange={(e) => setActiveOnly(e.target.checked)} />
            <span className="alerts-toggle-track" aria-hidden><span className="alerts-toggle-thumb" /></span>
            <span>{copy.filters.activeOnly}</span>
          </label>
        </div>
      </ScrollScene>

      {pinned.length > 0 && (
        <ScrollScene as="section" className="info-shell alerts-pinned-section" mode="zoom" amount={0.4}>
          <div className="info-block-head">
            <div className="kicker"><span>!</span> {copy.pinned.kicker}</div>
            <h2 className="section-title">{copy.pinned.label}</h2>
          </div>
          <motion.div className="alerts-pinned-grid" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.2 }}>
            {pinned.map((a) => (
              <motion.article key={a.id} className={`alert-page-card pinned sev-${a.severity}`} variants={fadeUp}>
                <div className="alert-page-medallion" aria-hidden><SeverityGlyph severity={a.severity} /></div>
                <div className="alert-page-body">
                  <div className="alert-page-meta">
                    <span className={`alert-page-badge sev-${a.severity}`}>{copy.severities[a.severity]}</span>
                    <span className="alert-page-time">{copy.meta.published} · {formatDate(a.publishedAt, locale)}</span>
                  </div>
                  <h3>{a.title}</h3>
                  <p>{a.body}</p>
                  <div className="alert-page-foot">
                    <span>{a.expiresAt ? `${copy.meta.expires} · ${formatDate(a.expiresAt, locale)}` : copy.meta.noExpiry}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </ScrollScene>
      )}

      <ScrollScene as="section" className="info-shell alerts-list-section" mode="pan" amount={0.3}>
        <div className="info-block-head">
          <div className="kicker"><span>01</span> {copy.list.kicker}</div>
        </div>

        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div key="empty" className="alerts-empty" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                <circle cx="32" cy="32" r="22" />
                <path d="M22 32h20M32 22v20" opacity=".25" />
              </svg>
              <p>{copy.list.empty}</p>
            </motion.div>
          ) : (
            <motion.div key={`${category}-${activeOnly}`} className="alerts-page-list" variants={stagger(0.06)} initial="hidden" animate="show">
              {filtered.map((a) => {
                const expired = !a.active;
                return (
                  <motion.article key={a.id} className={`alert-page-card sev-${a.severity}${expired ? ' expired' : ''}`} variants={fadeUp}>
                    <div className="alert-page-medallion" aria-hidden><SeverityGlyph severity={a.severity} /></div>
                    <div className="alert-page-body">
                      <div className="alert-page-meta">
                        <span className={`alert-page-badge sev-${expired ? 'expired' : a.severity}`}>{expired ? copy.severities.expired : copy.severities[a.severity]}</span>
                        <span className="alert-page-time">{copy.meta.published} · {formatDate(a.publishedAt, locale)}</span>
                      </div>
                      <h3>{a.title}</h3>
                      <p>{a.body}</p>
                      <div className="alert-page-foot">
                        <span>{a.expiresAt ? `${copy.meta.expires} · ${formatDate(a.expiresAt, locale)}` : copy.meta.noExpiry}</span>
                      </div>
                      {expired && <span className="alert-page-watermark" aria-hidden>{copy.meta.expired}</span>}
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </ScrollScene>

      <section className="contact-page-cta">
        <div className="contact-page-cta-inner">
          <div className="contact-page-cta-copy">
            <div className="kicker"><span>02</span> {copy.cta.kicker}</div>
            <h2 className="contact-cta-title">{copy.cta.title}<em>{copy.cta.titleEm}</em></h2>
            <p>{copy.cta.body}</p>
          </div>
          <div className="contact-page-cta-actions">
            <Link href="/contact" className="btn-gold">{copy.cta.primary}</Link>
            <Link href="/flights" className="about-cta-outline">{copy.cta.secondary}</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
