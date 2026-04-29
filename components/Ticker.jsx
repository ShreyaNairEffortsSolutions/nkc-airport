'use client';
import { useI18n } from './I18n';
const flights = [
  { route: 'CDG', airline: 'Air France', code: 'AF762', gate: 'Gate A4', dot: 's-on', status: 'On Time', color: '#34d399' },
  { route: 'CMN', airline: 'Royal Air Maroc', code: 'AT502', gate: 'Gate B2', dot: 's-de', status: 'Delayed 25m', color: '#f59e0b' },
  { route: 'IST', airline: 'Turkish Airlines', code: 'TK630', gate: 'Gate A7', dot: 's-on', status: 'Boarding', color: '#34d399' },
  { route: 'DKR', airline: 'Air Sénégal', code: 'HC402', gate: 'Gate B5', dot: 's-on', status: 'On Time', color: '#34d399' },
  { route: 'MAD', airline: 'Iberia', code: 'IB7821', gate: 'Gate A2', dot: 's-de', status: 'Delayed 1h', color: '#f59e0b' },
  { route: 'DXB', airline: 'Emirates', code: 'EK762', gate: 'Gate A1', dot: 's-on', status: 'On Time', color: '#34d399' },
  { route: 'JED', airline: 'Saudia', code: 'SV388', gate: '—', dot: 's-ca', status: 'Cancelled', color: '#ef4444' },
  { route: 'ABV', airline: 'Mauritania Airlines', code: 'L6201', gate: 'Gate B1', dot: 's-on', status: 'On Time', color: '#34d399' },
  { route: 'TUN', airline: 'Tunisair', code: 'TU408', gate: 'Gate A5', dot: 's-on', status: 'On Time', color: '#34d399' },
];

const Item = ({ f }) => (
  <span className="item">
    <span className="route">
      NKC <span className="arrow">→</span> {f.route}
    </span>
    <span className="airline">{f.airline}</span>
    <span className="code">{f.code}</span>
    <span className="gate">{f.gate.replace(' ', '\u00A0')}</span>
    <span className={`s-dot ${f.dot}`} />
    <span style={{ color: f.color }}>{f.status.replace(' ', '\u00A0')}</span>
  </span>
);

export default function Ticker() {
  const { t } = useI18n();
  const list = [...flights, ...flights];
  return (
    <div className="ticker-wrap">
      <div className="ticker-label">
        <span className="live-pulse" />
        {t.ticker.label}
      </div>
      <div className="ticker">
        <div className="ticker-track">
          {list.map((f, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
              <Item f={f} />
              <span className="sep">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
