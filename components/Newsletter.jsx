'use client';
import { motion } from 'framer-motion';
import { useI18n } from './I18n';

export default function Newsletter() {
  const { t } = useI18n();
  return (
    <section className="newsletter">
      <div className="newsletter-inner">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}>
          <div className="kicker">{t.newsletter.kicker}</div>
          <h3 style={{ marginTop: 18 }}>
            {t.newsletter.title}<em>{t.newsletter.titleEm}</em>
          </h3>
          <p>{t.newsletter.body}</p>
        </motion.div>
        <motion.form className="news-form" onSubmit={(e) => e.preventDefault()} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}>
          <input type="email" placeholder={t.newsletter.placeholder} required />
          <motion.button type="submit" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            {t.newsletter.button}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
