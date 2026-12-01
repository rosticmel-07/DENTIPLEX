'use client';
import { useEffect, useState } from 'react';
import { TOOTH_PATH } from './Tooth';
import { BRAND } from './client';

// Форма лоадера: зуб для стоматологій, «крапля» з першою літерою назви — для решти.
const DROP = 'M50 6 C80 6 94 30 94 60 C94 94 74 114 50 114 C26 114 6 94 6 60 C6 30 20 6 50 6 Z';
const SHAPE = BRAND.mark === 'tooth' ? TOOTH_PATH : DROP;

export default function Loader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    const start = performance.now();
    const DUR = 1900;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / DUR);
      const eased = 1 - Math.pow(1 - p, 3);
      setPct(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setTimeout(() => setLeaving(true), 380);
        setTimeout(() => {
          document.documentElement.style.overflow = '';
          onDone?.();
        }, 1250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = '';
    };
  }, [onDone]);

  const fillY = 120 - (pct / 100) * 112;

  return (
    <div className={`loader ${leaving ? 'is-leaving' : ''}`} aria-label="Завантаження">
      <div className="loader__stage">
        <svg className="loader__tooth" viewBox="-6 -6 112 132">
          <defs>
            <clipPath id="tclip">
              <path d={SHAPE} />
            </clipPath>
            <linearGradient id="enamel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: '#fff' }} />
              <stop offset="0.55" style={{ stopColor: 'var(--accent-soft)' }} />
              <stop offset="1" style={{ stopColor: 'var(--accent)' }} />
            </linearGradient>
            <linearGradient id="glint" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.9" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g clipPath="url(#tclip)">
            <rect x="0" y={fillY} width="100" height="130" fill="url(#enamel)" />
            <path
              className="loader__wave"
              d={`M-20 ${fillY} Q 5 ${fillY - 5} 30 ${fillY} T 80 ${fillY} T 130 ${fillY} V 130 H -20 Z`}
              style={{ fill: 'var(--accent-soft)' }}
              opacity="0.55"
            />
            {pct === 100 && <rect className="loader__glint" x="-60" y="0" width="40" height="130" fill="url(#glint)" transform="skewX(-18)" />}
          </g>
          <path className="loader__outline" d={SHAPE} fill="none" style={{ stroke: 'var(--accent)' }} strokeWidth="2.4" strokeLinejoin="round" pathLength="1" />
          {BRAND.mark !== 'tooth' && <text x="50" y="76" textAnchor="middle" fontSize="54" fontWeight="700" style={{ fill: 'var(--dark)', fontFamily: 'var(--fd)' }}>{BRAND.name[0]}</text>}
        </svg>
        <div className="loader__meta">
          <span className="loader__pct">{pct}</span>
          <span className="loader__label">{pct < 100 ? 'готуємо вільні години' : 'готово'}</span>
        </div>
      </div>
      <div className="loader__brand">{`${BRAND.name} · ${BRAND.city}`.toUpperCase()}</div>
    </div>
  );
}
