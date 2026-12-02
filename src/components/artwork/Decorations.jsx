import React from 'react';
import { motion } from 'framer-motion';

/**
 * Pastel bunting flags across the top of celebration scenes
 */
export function BuntingBanner() {
  const flags = [
    { fill: '#F8D46B', pattern: 'dots' },
    { fill: '#9DD6C5', pattern: 'stripes' },
    { fill: '#FCE4EC', pattern: 'dots' },
    { fill: '#F59E9E', pattern: 'dots' },
    { fill: '#C5B4E8', pattern: 'dots' },
    { fill: '#F8D46B', pattern: 'stripes' },
    { fill: '#F59E9E', pattern: 'dots' },
    { fill: '#9DD6C5', pattern: 'dots' },
    { fill: '#C5B4E8', pattern: 'stripes' },
  ];

  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="pointer-events-none absolute top-0 left-0 right-0 z-10 overflow-hidden"
    >
      <svg viewBox="0 0 900 95" className="w-full h-14 sm:h-20" preserveAspectRatio="none">
        <path
          d="M 0 10 Q 450 56 900 10"
          fill="none"
          stroke="#C8B4BF"
          strokeWidth="2.5"
        />
        {flags.map((flag, i) => {
          const x = 45 + i * 95;
          const yCurve = 12 + Math.sin(((i + 0.5) / flags.length) * Math.PI) * 23;
          return (
            <g key={i} transform={`translate(${x}, ${yCurve}) rotate(${(i - 4) * -2.2})`}>
              <polygon
                points="-32,0 32,0 0,58"
                fill={flag.fill}
                stroke="rgba(255,255,255,0.7)"
                strokeWidth="1.5"
              />
              {flag.pattern === 'dots' ? (
                <>
                  <circle cx="-10" cy="14" r="3" fill="rgba(255,255,255,0.65)" />
                  <circle cx="10" cy="14" r="3" fill="rgba(255,255,255,0.65)" />
                  <circle cx="0" cy="30" r="3" fill="rgba(255,255,255,0.65)" />
                </>
              ) : (
                <>
                  <line x1="-18" y1="16" x2="18" y2="16" stroke="rgba(255,255,255,0.6)" strokeWidth="2.5" />
                  <line x1="-10" y1="30" x2="10" y2="30" stroke="rgba(255,255,255,0.6)" strokeWidth="2.5" />
                </>
              )}
            </g>
          );
        })}
      </svg>
    </motion.div>
  );
}

/**
 * Floating pastel balloons cluster (or rising balloons in Scene 9)
 */
export function FloatingBalloons({ rising = false }) {
  const balloons = [
    { color: '#F9A886', highlight: '#FFD6C4', x: '8%', delay: 0, size: 54, pattern: 'heart' },
    { color: '#D3BCEF', highlight: '#EFE5FF', x: '16%', delay: 0.4, size: 46, pattern: 'flower' },
    { color: '#9FD8CF', highlight: '#D5F4EE', x: '23%', delay: 0.8, size: 50, pattern: 'heart' },
    { color: '#FCE29B', highlight: '#FFF3C9', x: '78%', delay: 0.2, size: 52, pattern: 'dots' },
    { color: '#F59BB9', highlight: '#FFD4E3', x: '87%', delay: 0.6, size: 48, pattern: 'heart' },
    { color: '#C6B7EE', highlight: '#EAE2FF', x: '93%', delay: 1.1, size: 42, pattern: 'dots' },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {balloons.map((b, idx) => (
        <motion.div
          key={idx}
          initial={
            rising
              ? { y: '115vh', opacity: 0.95, x: 0 }
              : { y: 40, opacity: 0 }
          }
          animate={
            rising
              ? {
                  y: ['110vh', '-25vh'],
                  x: [0, idx % 2 === 0 ? 18 : -18, 0],
                  opacity: [0.95, 1, 0.85],
                }
              : {
                  y: [0, -12, 0],
                  opacity: 1,
                }
          }
          transition={
            rising
              ? {
                  duration: 9 + (idx % 3) * 2.5,
                  repeat: Infinity,
                  delay: b.delay * 1.4,
                  ease: 'linear',
                }
              : {
                  duration: 4.2 + idx * 0.4,
                  repeat: Infinity,
                  delay: b.delay,
                  ease: 'easeInOut',
                }
          }
          style={{ left: b.x, bottom: rising ? undefined : `${14 + (idx % 3) * 8}%` }}
          className="absolute"
        >
          <svg width={b.size} height={b.size * 1.7} viewBox="0 0 64 110">
            <defs>
              <radialGradient id={`bal-${idx}`} cx="35%" cy="30%" r="68%">
                <stop offset="0%" stopColor={b.highlight} />
                <stop offset="55%" stopColor={b.color} />
                <stop offset="100%" stopColor={b.color} stopOpacity="0.9" />
              </radialGradient>
            </defs>
            <path
              d="M32 68 Q26 84 34 94 Q38 102 30 109"
              fill="none"
              stroke="#C9B2BD"
              strokeWidth="1.6"
            />
            <ellipse cx="32" cy="34" rx="25" ry="30" fill={`url(#bal-${idx})`} />
            <polygon points="28,63 36,63 32,68" fill={b.color} />
            <ellipse cx="22" cy="22" rx="6" ry="10" transform="rotate(-20 22 22)" fill="rgba(255,255,255,0.45)" />
            {b.pattern === 'heart' && (
              <path
                d="M32 42 C32 42 24 36 24 31 C24 28 27 26 29.5 28 C31 29 32 30.5 32 30.5 C32 30.5 33 29 34.5 28 C37 26 40 28 40 31 C40 36 32 42 32 42 Z"
                fill="rgba(255,255,255,0.55)"
              />
            )}
            {b.pattern === 'dots' && (
              <g fill="rgba(255,255,255,0.65)">
                <circle cx="24" cy="36" r="2.6" />
                <circle cx="38" cy="28" r="2.6" />
                <circle cx="36" cy="44" r="2.2" />
              </g>
            )}
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Smiling puffy gold star sticker (matches letter & scrapbook references)
 */
export function StarSticker({ className = 'w-11 h-11' }) {
  return (
    <svg viewBox="0 0 64 64" className={`${className} drop-shadow-md`}>
      <defs>
        <radialGradient id="starStickerGrad" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFF29C" />
          <stop offset="60%" stopColor="#FFD24C" />
          <stop offset="100%" stopColor="#F0A824" />
        </radialGradient>
      </defs>
      <path
        d="M32 4 L39.8 20.5 L58 23 L44.6 35.8 L48 54 L32 45.2 L16 54 L19.4 35.8 L6 23 L24.2 20.5 Z"
        fill="url(#starStickerGrad)"
        stroke="#E49B1B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="26.5" cy="31" r="2" fill="#5A3912" />
      <circle cx="37.5" cy="31" r="2" fill="#5A3912" />
      <ellipse cx="23.5" cy="34.5" rx="2.5" ry="1.4" fill="#FF8C82" opacity="0.7" />
      <ellipse cx="40.5" cy="34.5" rx="2.5" ry="1.4" fill="#FF8C82" opacity="0.7" />
      <path d="M28.5 35.5 Q32 39 35.5 35.5" fill="none" stroke="#5A3912" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Glossy puffy 3D heart sticker
 */
export function HeartSticker({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 64 64" className={`${className} drop-shadow-md`}>
      <defs>
        <radialGradient id="heartStickerGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FF9BB2" />
          <stop offset="45%" stopColor="#E94E77" />
          <stop offset="100%" stopColor="#BA244D" />
        </radialGradient>
      </defs>
      <path
        d="M32 54 C32 54 8 38 8 22 C8 13.5 14.8 8 22 8 C26.8 8 30.2 10.6 32 14 C33.8 10.6 37.2 8 42 8 C49.2 8 56 13.5 56 22 C56 38 32 54 32 54 Z"
        fill="url(#heartStickerGrad)"
      />
      <ellipse cx="21" cy="19" rx="5.5" ry="3.2" transform="rotate(-30 21 19)" fill="rgba(255,255,255,0.5)" />
    </svg>
  );
}

/**
 * Four-point lavender sparkle sticker
 */
export function SparkleSticker({ className = 'w-8 h-8', color = '#DFB6F2' }) {
  return (
    <svg viewBox="0 0 48 48" className={`${className} drop-shadow-sm`}>
      <path
        d="M24 3 Q25.5 21 45 24 Q25.5 27 24 45 Q22.5 27 3 24 Q22.5 21 24 3 Z"
        fill={color}
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/**
 * Hand-drawn golden wavy underline for letter heading
 */
export function WavyUnderline({ className = 'w-44 h-4' }) {
  return (
    <svg viewBox="0 0 220 18" className={className} fill="none">
      <path
        d="M4 10 Q 18 3, 32 10 T 60 10 T 88 10 T 116 10 T 144 10 T 172 10 T 200 10 T 216 9"
        stroke="#F6C84C"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
