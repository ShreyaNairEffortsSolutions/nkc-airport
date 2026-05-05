'use client';

// Highly stylized top-view aircraft silhouette. Same SVG path with width tweaks to represent different families.
const AIRCRAFT_FAMILY = (model = '') => {
  const m = model.toLowerCase();
  if (m.includes('777') || m.includes('787')) return 'wide';
  if (m.includes('a330') || m.includes('a340') || m.includes('a350')) return 'wide';
  if (m.includes('a380')) return 'jumbo';
  if (m.includes('a319') || m.includes('a320') || m.includes('a321')) return 'narrow';
  if (m.includes('737') || m.includes('757')) return 'narrow';
  return 'narrow';
};

export default function AircraftSilhouette({ model, className = '' }) {
  const family = AIRCRAFT_FAMILY(model);
  // viewBox stays the same, but we scale via CSS class
  return (
    <span className={`aircraft-silhouette ac-${family} ${className}`} aria-hidden>
      <svg viewBox="0 0 64 64" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        {/* Top-down plane silhouette */}
        <path d="M32 4c-1.6 0-2.4 1.6-2.6 3.4l-1 14.6L4 32v3l24.4-3.2 1 13.4-7.4 4v2.6l9-1.4 1 5h4l1-5 9 1.4v-2.6l-7.4-4 1-13.4L60 35v-3L35.6 22l-1-14.6C34.4 5.6 33.6 4 32 4z" />
      </svg>
    </span>
  );
}
