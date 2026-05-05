'use client';
import { useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import PageNav from '@/components/PageNav';
import Footer from '@/components/Footer';
import ScrollScene from '@/components/ScrollScene';
import { useI18n } from '@/components/I18n';
import { newsPageCopy, getArticle, relatedArticles } from '@/lib/contentCopy';
import { localeByLang } from '@/lib/pageCopy';

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] } } };
const stagger = (delay = 0.08) => ({ hidden: {}, show: { transition: { staggerChildren: delay, delayChildren: 0.05 } } });

function formatDate(iso, locale) {
  try { return new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(iso)); }
  catch { return new Date(iso).toISOString().slice(0, 10); }
}

function initials(name) {
  return (name || '').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase() || '✈';
}

export default function NewsDetail({ params }) {
  const { slug } = params;
  const router = useRouter();
  const { lang } = useI18n();
  const copy = newsPageCopy[lang] || newsPageCopy.en;
  const locale = localeByLang?.[lang] || (lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar-MA' : 'en-GB');

  const article = getArticle(slug);
  const articleCopy = article ? copy.items[slug] : null;
  const related = useMemo(() => relatedArticles(slug, 3).map((a) => ({ ...a, ...(copy.items[a.slug] || {}) })), [slug, copy]);

  useEffect(() => {
    if (!article) { router.replace('/news'); return; }
    document.title = `${articleCopy?.title || slug} · NKC News`;
  }, [article, articleCopy, slug, router]);

  if (!article || !articleCopy) return null;

  return (
    <main className="page-shell news-detail-shell">
      <PageNav active="news" overlay />

      <section className="news-detail-hero">
        <div className="news-detail-hero-img">
          <img src={article.image} alt="" />
          <div className="news-detail-hero-tint" />
        </div>
        <div className="news-detail-hero-inner">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
            <nav className="news-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">{copy.detail.breadcrumbHome}</Link>
              <span aria-hidden>/</span>
              <Link href="/news">{copy.detail.breadcrumbNews}</Link>
              <span aria-hidden>/</span>
              <span className="current">{articleCopy.title}</span>
            </nav>
            <span className="cat-pill gold">{copy.categories[article.category]}</span>
            <h1 className="news-detail-title">{articleCopy.title}</h1>
            <div className="news-detail-meta">
              <div className="news-byline-avatar">{initials(articleCopy.author)}</div>
              <div className="news-byline-meta">
                <strong>{articleCopy.author}</strong>
                <span>{articleCopy.authorRole} · {copy.detail.publishedOn} {formatDate(article.publishedAt, locale)} · {article.readTime} {copy.detail.readTime}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <ScrollScene as="article" className="info-shell news-detail-body-section" mode="reveal" amount={0.3}>
        <motion.div className="news-detail-body" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.1 }}>
          {articleCopy.body.map((block, i) => {
            if (block.type === 'h2') return <motion.h2 key={i} variants={fadeUp}>{block.text}</motion.h2>;
            if (block.type === 'quote') return (
              <motion.blockquote key={i} className="news-pull-quote" variants={fadeUp}>
                <p>"{block.text}"</p>
                {block.cite && <cite>— {block.cite}</cite>}
              </motion.blockquote>
            );
            return <motion.p key={i} variants={fadeUp}>{block.text}</motion.p>;
          })}
        </motion.div>

        <div className="news-detail-back">
          <Link href="/news" className="contact-channel-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
            {copy.detail.back}
          </Link>
        </div>
      </ScrollScene>

      {related.length > 0 && (
        <ScrollScene as="section" className="info-shell news-related-section" mode="pan" amount={0.3}>
          <div className="info-block-head">
            <div className="kicker"><span>—</span> {copy.detail.related.kicker}</div>
            <h2 className="section-title">{copy.detail.related.title}<em>{copy.detail.related.titleEm}</em></h2>
          </div>
          <motion.div className="news-grid-list" variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.15 }}>
            {related.map((a) => (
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
        </ScrollScene>
      )}

      <Footer />
    </main>
  );
}
