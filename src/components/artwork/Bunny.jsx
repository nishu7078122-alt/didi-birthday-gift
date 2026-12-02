import React from 'react';
import { motion } from 'framer-motion';

/**
 * Cute plush Bunny illustration with lavender party hat & rosy cheeks
 */
export default function Bunny({ className = 'w-28 h-32' }) {
  return (
    <motion.div
      animate={{ y: [0, -6, 0], rotate: [0, 1.5, 0] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      className={`select-none ${className}`}
    >
      <svg viewBox="0 0 180 210" className="w-full h-full overflow-visible drop-shadow-[0_10px_14px_rgba(90,55,70,0.14)]">
        <defs>
          <radialGradient id="bunnyFur" cx="40%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#FAF0E8" />
            <stop offset="100%" stopColor="#E9D6C9" />
          </radialGradient>
          <radialGradient id="bunnyEarInner" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#FFDCE4" />
            <stop offset="100%" stopColor="#F5A8BC" />
          </radialGradient>
        </defs>

        <ellipse cx="90" cy="190" rx="42" ry="10" fill="rgba(85, 45, 65, 0.12)" />

        {/* Long floppy bunny ears */}
        <g transform="rotate(-14 66 56)">
          <ellipse cx="64" cy="48" rx="15" ry="38" fill="url(#bunnyFur)" />
          <ellipse cx="64" cy="50" rx="8" ry="26" fill="url(#bunnyEarInner)" />
        </g>
        <g transform="rotate(18 114 56)">
          <ellipse cx="116" cy="50" rx="15" ry="38" fill="url(#bunnyFur)" />
          <ellipse cx="116" cy="52" rx="8" ry="26" fill="url(#bunnyEarInner)" />
        </g>

        {/* Lavender party hat */}
        <g transform="translate(76, 30) rotate(8 14 26)">
          <polygon points="14,2 0,32 28,32" fill="#B59CE8" stroke="#FFF" strokeWidth="1.5" />
          <circle cx="14" cy="2" r="4.5" fill="#FFD166" />
          <circle cx="10" cy="18" r="2.2" fill="#FFF" opacity="0.7" />
          <circle cx="18" cy="24" r="2.2" fill="#FFF" opacity="0.7" />
        </g>

        {/* Body */}
        <ellipse cx="90" cy="150" rx="34" ry="36" fill="url(#bunnyFur)" />
        <ellipse cx="90" cy="154" rx="20" ry="24" fill="#FFFDFB" />

        {/* Feet */}
        <ellipse cx="70" cy="182" rx="16" ry="10" fill="url(#bunnyFur)" />
        <ellipse cx="110" cy="182" rx="16" ry="10" fill="url(#bunnyFur)" />

        {/* Head */}
        <ellipse cx="90" cy="96" rx="38" ry="34" fill="url(#bunnyFur)" />

        {/* Cute paws */}
        <ellipse cx="64" cy="144" rx="11" ry="16" transform="rotate(24 64 144)" fill="url(#bunnyFur)" />
        <ellipse cx="116" cy="144" rx="11" ry="16" transform="rotate(-24 116 144)" fill="url(#bunnyFur)" />

        {/* Face */}
        <circle cx="74" cy="94" r="4.5" fill="#3D2622" />
        <circle cx="72.5" cy="92.5" r="1.6" fill="#FFFFFF" />
        <circle cx="106" cy="94" r="4.5" fill="#3D2622" />
        <circle cx="104.5" cy="92.5" r="1.6" fill="#FFFFFF" />

        {/* Rosy cheeks */}
        <ellipse cx="64" cy="103" rx="7" ry="4.5" fill="#FFA2B4" opacity="0.65" />
        <ellipse cx="116" cy="103" rx="7" ry="4.5" fill="#FFA2B4" opacity="0.65" />

        {/* Pink nose & smile */}
        <polygon points="86,102 94,102 90,107" fill="#F07B96" />
        <path d="M84 109 Q90 115 96 109" fill="none" stroke="#6E4540" strokeWidth="2.2" strokeLinecap="round" />

        {/* Tiny flower */}
        <g transform="translate(115, 134)">
          <circle cx="0" cy="-4" r="3" fill="#F79BB5" />
          <circle cx="4" cy="0" r="3" fill="#F79BB5" />
          <circle cx="0" cy="4" r="3" fill="#F79BB5" />
          <circle cx="-4" cy="0" r="3" fill="#F79BB5" />
          <circle cx="0" cy="0" r="2.5" fill="#FFE07A" />
        </g>
      </svg>
    </motion.div>
  );
}
