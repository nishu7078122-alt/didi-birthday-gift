import React from 'react';
import { motion } from 'framer-motion';

/**
 * Cute 3D-shaded storybook Teddy Bear SVG with animatable moods:
 * - "holding-gift" : standing & holding a pink gift box
 * - "sleeping"     : peaceful sleeping bear in dark room with party hat
 * - "waving"       : cheering waving bear (with optional pink balloon)
 * - "praying"      : sitting teddy waiting to wish
 * - "wished"       : hands folded together, eyes closed, warm happy smile!
 */
export default function TeddyBear({
  mood = 'waving',
  withBalloon = false,
  className = 'w-40 h-44',
}) {
  const isSleeping = mood === 'sleeping';
  const isPraying = mood === 'praying';
  const isWished = mood === 'wished';
  const isGift = mood === 'holding-gift';
  const isWaving = mood === 'waving';

  return (
    <motion.div
      animate={
        isSleeping
          ? { y: [0, -3, 0], scale: [1, 1.015, 1] }
          : { y: [0, -5, 0] }
      }
      transition={{ duration: isSleeping ? 3.5 : 3.2, repeat: Infinity, ease: 'easeInOut' }}
      className={`relative select-none ${className}`}
    >
      <svg viewBox="0 0 220 240" className="w-full h-full overflow-visible drop-shadow-[0_12px_18px_rgba(88,52,32,0.18)]">
        <defs>
          <radialGradient id="bearFur" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFE19E" />
            <stop offset="55%" stopColor="#F0B75C" />
            <stop offset="100%" stopColor="#CE8C36" />
          </radialGradient>
          <radialGradient id="bearMuzzle" cx="45%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFF7EA" />
            <stop offset="100%" stopColor="#F5DFC2" />
          </radialGradient>
          <radialGradient id="bearPad" cx="45%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFC7CE" />
            <stop offset="100%" stopColor="#F291A3" />
          </radialGradient>
          <linearGradient id="hatStripe" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9ED8F5" />
            <stop offset="50%" stopColor="#F7A8BE" />
            <stop offset="100%" stopColor="#FDE48B" />
          </linearGradient>
          <radialGradient id="pinkBalloonGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFD2E2" />
            <stop offset="55%" stopColor="#F289AB" />
            <stop offset="100%" stopColor="#D65682" />
          </radialGradient>
        </defs>

        {/* Optional floating pink balloon (Final / Hero celebration) */}
        {withBalloon && (
          <motion.g
            animate={{ y: [0, -7, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '55px 125px' }}
          >
            <path d="M56 125 Q48 92 42 74" fill="none" stroke="#C59EA9" strokeWidth="2" />
            <ellipse cx="38" cy="46" rx="24" ry="29" transform="rotate(-12 38 46)" fill="url(#pinkBalloonGrad)" />
            <polygon points="40,73 46,71 44,77" fill="#D65682" />
            <ellipse cx="29" cy="36" rx="5.5" ry="9" transform="rotate(-24 29 36)" fill="rgba(255,255,255,0.45)" />
          </motion.g>
        )}

        {/* Sleeping Zzz */}
        {isSleeping && (
          <g>
            <motion.text
              x="156"
              y="72"
              fill="#FFE49E"
              fontSize="16"
              fontWeight="700"
              fontFamily="Caveat, cursive"
              animate={{ y: [72, 54], opacity: [0, 1, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
            >
              z
            </motion.text>
            <motion.text
              x="170"
              y="56"
              fill="#FFE49E"
              fontSize="21"
              fontWeight="700"
              fontFamily="Caveat, cursive"
              animate={{ y: [56, 36], opacity: [0, 1, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, delay: 0.7, ease: 'easeOut' }}
            >
              z
            </motion.text>
          </g>
        )}

        {/* Ground shadow */}
        <ellipse cx="110" cy="216" rx="58" ry="12" fill="rgba(90, 48, 30, 0.14)" />

        {/* Ears */}
        <g>
          <circle cx="67" cy="68" r="20" fill="url(#bearFur)" />
          <circle cx="68" cy="70" r="11" fill="url(#bearPad)" opacity="0.85" />
          <circle cx="153" cy="68" r="20" fill="url(#bearFur)" />
          <circle cx="152" cy="70" r="11" fill="url(#bearPad)" opacity="0.85" />
        </g>

        {/* Body */}
        <ellipse cx="110" cy="166" rx="44" ry="44" fill="url(#bearFur)" />
        <ellipse cx="110" cy="170" rx="28" ry="30" fill="url(#bearMuzzle)" opacity="0.92" />

        {/* Legs / Feet */}
        {isPraying || isWished || isSleeping ? (
          <g>
            {/* Sitting forward feet */}
            <ellipse cx="75" cy="200" rx="21" ry="17" transform="rotate(-18 75 200)" fill="url(#bearFur)" />
            <ellipse cx="74" cy="201" rx="13" ry="10" transform="rotate(-18 74 201)" fill="url(#bearPad)" />
            <ellipse cx="145" cy="200" rx="21" ry="17" transform="rotate(18 145 200)" fill="url(#bearFur)" />
            <ellipse cx="146" cy="201" rx="13" ry="10" transform="rotate(18 146 201)" fill="url(#bearPad)" />
          </g>
        ) : (
          <g>
            {/* Standing feet */}
            <ellipse cx="87" cy="206" rx="19" ry="13" fill="url(#bearFur)" />
            <ellipse cx="133" cy="206" rx="19" ry="13" fill="url(#bearFur)" />
          </g>
        )}

        {/* Head */}
        <ellipse cx="110" cy="100" rx="46" ry="41" fill="url(#bearFur)" />

        {/* Party Hat */}
        <g transform="translate(86, 22) rotate(-18 24 44)">
          <polygon points="24,4 4,50 44,50" fill="url(#hatStripe)" stroke="#FFF7FA" strokeWidth="1.5" />
          {/* Pom-pom */}
          <circle cx="24" cy="3" r="6.5" fill="#F4799B" />
          {/* Hat flower */}
          <g transform="translate(30, 44)">
            <circle cx="0" cy="-4" r="3" fill="#FFF" />
            <circle cx="4" cy="0" r="3" fill="#FFF" />
            <circle cx="0" cy="4" r="3" fill="#FFF" />
            <circle cx="-4" cy="0" r="3" fill="#FFF" />
            <circle cx="0" cy="0" r="2.6" fill="#FFD166" />
          </g>
        </g>

        {/* Muzzle */}
        <ellipse cx="110" cy="112" rx="20" ry="15" fill="url(#bearMuzzle)" />
        {/* Cute dark nose */}
        <ellipse cx="110" cy="106" rx="6.5" ry="4.6" fill="#5D3526" />
        <ellipse cx="108.5" cy="104.5" rx="2" ry="1.1" fill="rgba(255,255,255,0.45)" />

        {/* Rosy cheeks */}
        <ellipse cx="77" cy="109" rx="8.5" ry="5.5" fill="#FF8A9E" opacity="0.58" />
        <ellipse cx="143" cy="109" rx="8.5" ry="5.5" fill="#FF8A9E" opacity="0.58" />

        {/* Eyes & Mouth */}
        {isSleeping || isWished ? (
          <g>
            {/* Closed happy/sleeping curved eyes */}
            <path
              d={isWished ? 'M 83 97 Q 90 90 97 97' : 'M 83 96 Q 90 102 97 96'}
              fill="none"
              stroke="#4D2C20"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d={isWished ? 'M 123 97 Q 130 90 137 97' : 'M 123 96 Q 130 102 137 96'}
              fill="none"
              stroke="#4D2C20"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {isWished ? (
              <path
                d="M 101 116 Q 110 124 119 116"
                fill="none"
                stroke="#5D3526"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M 105 116 Q 110 119 115 116"
                fill="none"
                stroke="#5D3526"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            )}
          </g>
        ) : (
          <g>
            {/* Shiny open eyes */}
            <circle cx="89" cy="96" r="5.5" fill="#3B2219" />
            <circle cx="87.2" cy="94" r="2" fill="#FFFFFF" />
            <circle cx="131" cy="96" r="5.5" fill="#3B2219" />
            <circle cx="129.2" cy="94" r="2" fill="#FFFFFF" />
            {/* Smile */}
            <path
              d="M 103 115 Q 110 122 117 115"
              fill="none"
              stroke="#5D3526"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Arms depending on mood */}
        {isWaving && (
          <g>
            {/* Left arm */}
            <ellipse cx="64" cy="155" rx="15" ry="22" transform="rotate(28 64 155)" fill="url(#bearFur)" />
            {/* Right arm waving */}
            <motion.g
              animate={{ rotate: [-8, 16, -8] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '148px 150px' }}
            >
              <ellipse cx="160" cy="134" rx="15" ry="23" transform="rotate(35 160 134)" fill="url(#bearFur)" />
              <ellipse cx="166" cy="124" rx="8" ry="8" fill="url(#bearPad)" opacity="0.8" />
            </motion.g>
          </g>
        )}

        {isGift && (
          <g>
            {/* Gift box held in front */}
            <g transform="translate(86, 146)">
              <rect x="0" y="10" width="48" height="38" rx="6" fill="#FCE5EC" stroke="#E89CB4" strokeWidth="1.5" />
              <rect x="-3" y="4" width="54" height="12" rx="4" fill="#F8B5CA" stroke="#E389A5" strokeWidth="1.5" />
              <rect x="20" y="4" width="8" height="44" fill="#EB5A87" />
              <rect x="0" y="23" width="48" height="7" fill="#EB5A87" />
              <path d="M24 6 C14 -6 6 4 19 8" fill="#EB5A87" />
              <path d="M24 6 C34 -6 42 4 29 8" fill="#EB5A87" />
            </g>
            {/* Paws hugging box */}
            <ellipse cx="78" cy="166" rx="14" ry="12" fill="url(#bearFur)" />
            <ellipse cx="142" cy="166" rx="14" ry="12" fill="url(#bearFur)" />
          </g>
        )}

        {(isPraying || isWished) && (
          <g>
            {/* Left arm animating inward to folded wish gesture */}
            <motion.g
              animate={{
                x: isWished ? 14 : 0,
                rotate: isWished ? -18 : 6,
              }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              style={{ transformOrigin: '76px 155px' }}
            >
              <ellipse cx="83" cy="156" rx="14" ry="20" transform="rotate(-24 83 156)" fill="url(#bearFur)" />
            </motion.g>
            {/* Right arm animating inward to folded wish gesture */}
            <motion.g
              animate={{
                x: isWished ? -14 : 0,
                rotate: isWished ? 18 : -6,
              }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              style={{ transformOrigin: '144px 155px' }}
            >
              <ellipse cx="137" cy="156" rx="14" ry="20" transform="rotate(24 137 156)" fill="url(#bearFur)" />
            </motion.g>
          </g>
        )}

        {isSleeping && (
          <g>
            {/* Cozy paws tucked together */}
            <ellipse cx="94" cy="154" rx="15" ry="13" transform="rotate(-18 94 154)" fill="url(#bearFur)" />
            <ellipse cx="126" cy="154" rx="15" ry="13" transform="rotate(18 126 154)" fill="url(#bearFur)" />
          </g>
        )}
      </svg>
    </motion.div>
  );
}
