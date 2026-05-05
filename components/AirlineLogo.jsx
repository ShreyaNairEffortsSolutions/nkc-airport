'use client';
import { useState } from 'react';
import { airlineLogoUrl, airlineLogoUrl2x } from '@/lib/airlineLogos';

/**
 * AirlineLogo — renders the airline brand logo from pics.avs.io (Aviasales).
 * Falls back to a navy chip with the IATA code if the image fails to load.
 *
 * Sizes: 'sm' (28), 'md' (40), 'lg' (64)
 */
export default function AirlineLogo({ code, name, size = 'md' }) {
  const [errored, setErrored] = useState(false);
  const dim = size === 'lg' ? 64 : size === 'sm' ? 28 : 40;
  const cls = `airline-logo airline-logo-${size}`;

  if (!code || errored) {
    return (
      <span className={`${cls} is-fallback`} aria-label={name || code} style={{ width: dim, height: dim }}>
        {code || '—'}
      </span>
    );
  }
  return (
    <span className={cls} style={{ width: dim, height: dim }} title={name}>
      <img
        src={airlineLogoUrl(code)}
        srcSet={`${airlineLogoUrl(code)} 1x, ${airlineLogoUrl2x(code)} 2x`}
        alt={name ? `${name} logo` : `${code} logo`}
        width={dim}
        height={dim}
        onError={() => setErrored(true)}
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}
