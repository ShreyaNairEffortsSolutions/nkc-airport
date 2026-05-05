'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import PageNav from '@/components/PageNav';
import Footer from '@/components/Footer';
import ScrollScene from '@/components/ScrollScene';
import { useI18n } from '@/components/I18n';
import { newsPageCopy, NEWS } from '@/lib/contentCopy';
import { localeByLang } from '@/lib/pageCopy';

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] } } };
const stagger = (delay = 0.08) => ({ hidden: {}, show: { transition: { staggerChildren: delay, delayChildren: 0.05 } } });

const PAGE_SIZE = 6;

function formatDate(iso, locale) {
  try { return new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(iso)); }
  catch { return new Date(iso).toISOString().slice(0, 10); }
}

function initials(name) {
  return (name || '').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase() || '✈';
}

export default function NewsPage() {
  const { lang } = useI18n();
  const copy = newsPageCopy[lang] || newsPageCopy.en;
  const locale = localeByLang?.[lang] || (lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar-MA' : 'en-GB');

  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE_SIZE);

  useEffect(() => { document.title = copy.title; }, [copy.title]);

  const articles = useMemo(() => NEWS.map((a) => ({ ...a, ...(copy.items[a.slug] || { title: a.slug, excerpt: '' }) })), [copy]);

  const featured = articles.find((a) => a.featured);
  const rest = articles.filter((a) => !a.featured);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rest
      .filter((a) => (category === 'all' ? true : a.category === category))
      .filter((a) => (q ? (a.title + ' ' + a.excerpt).toLowerCase().includes(q) : true));
  }, [rest, category, query]);

  const visible = filtered.slice(0, shown);
  const canLoadMore = shown < filtered.length;

  const catKeys = ['all', 'operations', 'tips', 'partnerships', 'events'];

  return (
    <main className="page-shell news-page-shell">
      <PageNav active="news" overlay />

      <section className="info-hero news-hero">
        <div className="info-hero-bg" />
        <div className="info-hero-tint" />
        <div className="contact-hero-grid" aria-hidden />
        <div className="info-hero-inner news-hero-inner">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.2, 0.8, 0.2, 1] }}>
            <div className="kicker"><span>05</span> {copy.hero.kicker}</div>
            <h1 className="info-hero-title">{copy.hero.title}<em>{copy.hero.titleEm}</em></h1>
            <p>{copy.hero.body}</p>
          </motion.div>
        </div>
      </section>

      <ScrollScene as="section" className="info-shell news-filter-section" mode="reveal" amount={0.4}>
        <div className="news-filter-bar">
          <div className="news-filter-cats" role="tablist">
            {catKeys.map((k) => (
              <button key={k} role="tab" aria-selected={category === k} className={`alerts-filter-chip${category === k ? ' on' : ''}`} onClick={() => { setCategory(k); setShown(PAGE_SIZE); }}>
                {copy.categories[k]}
              </button>
            ))}
          </div>
          <label className="news-search">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input type="search" placeholder={copy.search.placeholder} value={query} onChange={(e) => { setQuery(e.target.value); setShown(PAGE_SIZE); }} />
          </label>
        </div>
      </ScrollScene>

      {featured && category === 'all' && !query && (
        <ScrollScene as="section" className="info-shell news-featured-section" mode="zoom" amount={0.35}>
          <motion.article className="news-featured-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
            <Link href={`/news/${featured.slug}`} className="news-featured-link">
              <div className="news-featured-img">
                <img src={featured.image} alt="" />
                <span className="news-featured-pill">{copy.featured.label}</span>
              </div>
              <div className="news-featured-body">
                <span className="cat-pill gold">{copy.categories[featured.category]}</span>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <div className="news-featured-byline">
                  <div className="news-byline-avatar">{initials(featured.author)}</div>
                  <div className="news-byline-meta">
                    <strong>{featured.author}</strong>
                    <span>{featured.authorRole} · {formatDate(featured.publishedAt, locale)} · {featured.readTime} {copy.meta.readTime}</span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.article>
        </ScrollScene>
      )}

      <ScrollScene as="section" className="info-shell news-grid-section" mode="pan" amount={0.3}>
        <AnimatePresence mode="wait">
          {visible.length === 0 ? (
            <motion.div key="empty" className="alerts-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p>{copy.meta.noResults}</p>
            </motion.div>
          ) : (
            <motion.div key={`${category}-${query}`} className="news-grid-list" variants={stagger(0.08)} initial="hidden" animate="show">
              {visible.map((a) => (
                <motion.article key={a.slug} className="news-grid-card" variants={fadeUp} whileHover={{ y: -6 }}>
                  <Link href={`/news/${a.slug}`} className="news-grid-link">
                    <div className="news-grid-img"><img src={a.image} alt="" loading="lazy" /></div>
                    <div className="news-grid-body">
                      <span className="cat-pill">{copy.categories[a.category]}</span>
                      <h3>{a.title}</h3>
                      <p>{a.excerpt}</p>
                      <div className="news-grid-byline">
                        <div className="news-byline-avatar sm">{initials(a.author)}</div>
                        <span><strong>{a.author}</strong> · {formatDate(a.publishedAt, locale)}</span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {canLoadMore && (
          <div className="center" style={{ marginTop: 32 }}>
            <button className="btn-outline" onClick={() => setShown((n) => n + PAGE_SIZE)}>
              {copy.meta.loadMore}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
            </button>
          </div>
        )}
      </ScrollScene>

      <Footer />
    </main>
  );
}
