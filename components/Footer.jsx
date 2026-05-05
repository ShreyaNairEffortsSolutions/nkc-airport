'use client';
import { motion } from 'framer-motion';
import Magnetic from './Magnetic';
import { useI18n } from './I18n';

export default function Footer() {
  const { t, lang } = useI18n();
  return (
    <>
      <div className="footer-line" />
      <footer id="contact">
        <span className="footer-wordmark" aria-hidden>NOUAKCHOTT</span>
        <motion.div className="footer-top" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} transition={{ duration: 0.9 }}>
          <div className="footer-name">
            {t.footer.nameEn}
            <small>{t.footer.nameEnSub}</small>
          </div>
          {lang !== 'ar' && (
            <div className="footer-name-ar" lang="ar" dir="rtl">
              مطار نواكشوط أم التونسي الدولي
              <small>NKC · GQNO</small>
            </div>
          )}
        </motion.div>

        <div className="footer-cols">
          <div>
            <h5>{t.footer.visit}</h5>
            <p className="contact-block">
              {t.footer.address1}<br />
              {t.footer.address2}
            </p>
            <p style={{ fontSize: 13 }}>
              +222&nbsp;45&nbsp;25&nbsp;25&nbsp;25<br />
              info@nkc-airport.mr<br />
              press@terminalsholding.mr
            </p>
          </div>
          {t.footer.cols.map((c, i) => (
            <div key={i}>
              <h5>{c.h}</h5>
              <ul>
                {c.items.map((it, j) => (
                  <li key={j}>
                    <a href="#">{it}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <small>{t.footer.copyright}<span className="footer-status"><span className="green-dot" /> {t.footer.systemStatus}</span></small>
          <div className="legal">
            {t.footer.legal.map((l, i) => (
              <a key={i} href="#">{l}</a>
            ))}
          </div>
          <div className="socials">
            <Magnetic href="#" aria-label="Facebook" strength={0.4}>
              <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
            </Magnetic>
            <Magnetic href="#" aria-label="Twitter" strength={0.4}>
              <svg viewBox="0 0 24 24"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
            </Magnetic>
            <Magnetic href="#" aria-label="Instagram" strength={0.4}>
              <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".5" fill="currentColor" /></svg>
            </Magnetic>
            <Magnetic href="#" aria-label="LinkedIn" strength={0.4}>
              <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" /></svg>
            </Magnetic>
          </div>
        </div>
      </footer>
    </>
  );
}
