'use client';
import { useEffect, useState } from 'react';

const codeMap = {
  0: { en: 'Clear', fr: 'Dégagé', ar: 'صافٍ' },
  1: { en: 'Mainly clear', fr: 'Plutôt dégagé', ar: 'صافٍ غالباً' },
  2: { en: 'Partly cloudy', fr: 'Partiellement nuageux', ar: 'غائم جزئياً' },
  3: { en: 'Overcast', fr: 'Couvert', ar: 'ملبد بالغيوم' },
  45: { en: 'Foggy', fr: 'Brumeux', ar: 'ضباب' },
  48: { en: 'Foggy', fr: 'Brumeux', ar: 'ضباب' },
  51: { en: 'Light drizzle', fr: 'Bruine légère', ar: 'رذاذ خفيف' },
  53: { en: 'Drizzle', fr: 'Bruine', ar: 'رذاذ' },
  55: { en: 'Heavy drizzle', fr: 'Bruine dense', ar: 'رذاذ غزير' },
  61: { en: 'Light rain', fr: 'Pluie faible', ar: 'مطر خفيف' },
  63: { en: 'Rain', fr: 'Pluie', ar: 'مطر' },
  65: { en: 'Heavy rain', fr: 'Pluie forte', ar: 'مطر غزير' },
  71: { en: 'Light snow', fr: 'Neige faible', ar: 'ثلج خفيف' },
  73: { en: 'Snow', fr: 'Neige', ar: 'ثلج' },
  75: { en: 'Heavy snow', fr: 'Forte neige', ar: 'ثلج غزير' },
  80: { en: 'Showers', fr: 'Averses', ar: 'زخات مطر' },
  81: { en: 'Showers', fr: 'Averses', ar: 'زخات مطر' },
  82: { en: 'Heavy showers', fr: 'Fortes averses', ar: 'زخات غزيرة' },
  95: { en: 'Thunderstorm', fr: 'Orage', ar: 'عواصف رعدية' },
  96: { en: 'Thunderstorm', fr: 'Orage', ar: 'عواصف رعدية' },
  99: { en: 'Thunderstorm', fr: 'Orage', ar: 'عواصف رعدية' },
};

const dustWindow = (h) => h >= 11 && h <= 17; // local heuristic for sand-haze

export default function useWeather(lang = 'en') {
  const [w, setW] = useState({ temp: 32, label: 'Clear', wind: 0, loading: true });

  useEffect(() => {
    let alive = true;
    const fetchWeather = async () => {
      try {
        const r = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=18.07&longitude=-15.97&current=temperature_2m,weather_code,wind_speed_10m&timezone=Africa%2FNouakchott'
        );
        const j = await r.json();
        if (!alive) return;
        const code = j?.current?.weather_code ?? 0;
        const temp = Math.round(j?.current?.temperature_2m ?? 32);
        const wind = Math.round(j?.current?.wind_speed_10m ?? 0);
        const map = codeMap[code] || codeMap[0];
        let label = map[lang] || map.en;
        // Saharan dust haze hint: clear/partly + warm midday → suggest Hazy
        const hr = new Date().getUTCHours();
        if ((code === 0 || code === 1 || code === 2) && temp >= 30 && dustWindow(hr)) {
          label = lang === 'fr' ? 'Voile de sable' : lang === 'ar' ? 'غبار صحراوي' : 'Hazy';
        }
        setW({ temp, label, wind, loading: false });
      } catch {
        if (alive) setW((s) => ({ ...s, loading: false }));
      }
    };
    fetchWeather();
    const id = setInterval(fetchWeather, 10 * 60 * 1000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [lang]);

  return w;
}
