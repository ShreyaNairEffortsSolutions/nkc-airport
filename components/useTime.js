'use client';
import { useEffect, useState } from 'react';

export default function useNouakchottTime(lang = 'en') {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const fmt = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-MR' : lang === 'fr' ? 'fr-FR' : 'en-GB', {
          hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Africa/Nouakchott',
        });
        setTime(fmt.format(new Date()) + (lang === 'ar' ? '' : ' GMT'));
      } catch {
        const d = new Date();
        const hh = String(d.getUTCHours()).padStart(2, '0');
        const mm = String(d.getUTCMinutes()).padStart(2, '0');
        setTime(`${hh}:${mm} GMT`);
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, [lang]);

  return time;
}
