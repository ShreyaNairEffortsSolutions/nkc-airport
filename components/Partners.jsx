'use client';
import { motion } from 'framer-motion';
import AirlineLogo from './AirlineLogo';

const PARTNERS = [
  { code: 'AF', name: 'Air France' },
  { code: 'TK', name: 'Turkish Airlines' },
  { code: 'EK', name: 'Emirates' },
  { code: 'AT', name: 'Royal Air Maroc' },
  { code: 'L6', name: 'Mauritania Airlines' },
  { code: 'TU', name: 'Tunisair' },
  { code: 'SV', name: 'Saudia' },
  { code: 'IB', name: 'Iberia' },
  { code: 'HC', name: 'Air Sénégal' },
  { code: 'AH', name: 'Air Algérie' },
];

const easing = [0.2, 0.8, 0.2, 1];

export default function Partners() {
  return (
    <section className="partners">
      <div className="partners-inner">
        <motion.div
          className="partners-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.8, ease: easing }}
        >
          <div className="kicker"><span>—</span> Partner Carriers</div>
          <h3>Connecting you with<em>the world's finest airlines</em></h3>
        </motion.div>
        <motion.div
          className="partners-grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.2 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
        >
          {PARTNERS.map((p) => (
            <motion.div
              key={p.code}
              className="partner-cell"
              title={p.name}
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easing } } }}
            >
              <AirlineLogo code={p.code} name={p.name} size="md" />
              <small>{p.name}</small>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

