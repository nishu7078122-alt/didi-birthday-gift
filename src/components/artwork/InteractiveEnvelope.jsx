import React from 'react';
import { motion } from 'framer-motion';
import TeddyBear from './TeddyBear';
import Bunny from './Bunny';

/**
 * Interactive 3D Envelope with:
 * - Heart-shaped wax seal & lavender ribbon bow + floral sprigs
 * - Real CSS 3D flap rotation (rotateX)
 * - Sliding & unfolding letter card from inside the pocket
 * - Cute Teddy Bear and Bunny peeking beside the envelope
 */
export default function InteractiveEnvelope({
  isOpen = false,
  cardTitle = 'For You, Didi ❤️',
  cardSubtitle = 'for',
  showCompanions = true,
}) {
  return (
    <div className="relative mx-auto flex items-center justify-center w-full max-w-[420px] pt-20 sm:pt-24 pb-4 select-none">
      {/* Perspective Container */}
      <div
        className="relative w-[244px] sm:w-[330px] h-[168px] sm:h-[225px]"
        style={{ perspective: '1100px' }}
      >
        {/* Envelope Back Base */}
        <div
          className="absolute inset-0 rounded-2xl shadow-[0_24px_45px_-12px_rgba(95,55,70,0.22)]"
          style={{
            zIndex: 2,
            background: 'linear-gradient(180deg, #E8D7BC 0%, #DFCAAB 100%)',
            border: '1px solid rgba(205, 182, 152, 0.7)',
          }}
        />

        {/* Top Hinged Flap (when closed: covers front; when open: flips behind card) */}
        <motion.div
          initial={{ rotateX: 0 }}
          animate={{ rotateX: isOpen ? -175 : 0 }}
          transition={{ duration: 0.65, ease: [0.45, 0.05, 0.35, 1] }}
          style={{
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
            zIndex: isOpen ? 4 : 22,
          }}
          className="absolute top-0 left-0 right-0 h-[100px] sm:h-[132px] pointer-events-none"
        >
          <svg viewBox="0 0 330 132" className="w-full h-full drop-shadow-[0_6px_10px_rgba(105,70,55,0.12)]">
            <defs>
              <linearGradient id="topFlapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FAF2E4" />
                <stop offset="100%" stopColor="#EBDAC0" />
              </linearGradient>
            </defs>
            <path
              d="M 4 12 Q 4 2 16 2 L 314 2 Q 326 2 326 12 L 173 125 Q 165 131 157 125 Z"
              fill="url(#topFlapGrad)"
              stroke="#DCC5A7"
              strokeWidth="1.2"
            />
          </svg>
        </motion.div>

        {/* Sliding Inner Letter Card (ALWAYS stays behind the front pocket zIndex 15!) */}
        <motion.div
          initial={{ y: 24, scaleY: 0.9, opacity: 0 }}
          animate={
            isOpen
              ? {
                  y: -68,
                  scaleY: 1,
                  opacity: 1,
                }
              : { y: 24, scaleY: 0.9, opacity: 0 }
          }
          transition={{
            delay: isOpen ? 0.35 : 0,
            duration: 0.85,
            type: 'spring',
            stiffness: 115,
            damping: 17,
          }}
          style={{
            zIndex: 10,
            transformOrigin: 'bottom center',
            backgroundImage:
              'radial-gradient(#E8B8CA 1.4px, transparent 1.4px), linear-gradient(180deg, #FFFFFF 0%, #FFF7FA 100%)',
            backgroundSize: '18px 18px, 100% 100%',
          }}
          className="absolute left-4 right-4 sm:left-5 sm:right-5 top-3 h-[142px] sm:h-[190px] rounded-xl border border-[#EFE0E6] shadow-[0_8px_22px_rgba(92,50,70,0.14)] flex flex-col items-center justify-start pt-3.5 sm:pt-5 px-3 sm:px-4 text-center"
        >
          <span className="font-handwritten text-lg sm:text-2xl text-[#9B7E8C] leading-none">
            {cardSubtitle}
          </span>
          <span className="font-serif-display italic font-bold text-xl sm:text-3xl text-[#D94673] mt-0.5 sm:mt-1">
            {cardTitle}
          </span>
          <div className="mt-1 sm:mt-2 flex items-center gap-1.5 text-[#E8B14E] text-[10px] sm:text-xs">
            <span>✦</span>
            <span>✦</span>
            <span>✦</span>
          </div>
        </motion.div>

        {/* Envelope Side Flaps & Bottom Pocket (ALWAYS zIndex 15 in front of card!) */}
        <svg
          viewBox="0 0 330 225"
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 15 }}
        >
          <defs>
            <linearGradient id="envLeft" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F4E9D6" />
              <stop offset="100%" stopColor="#EADAC0" />
            </linearGradient>
            <linearGradient id="envRight" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#F4E9D6" />
              <stop offset="100%" stopColor="#EADAC0" />
            </linearGradient>
            <linearGradient id="envBottom" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F8EFE0" />
              <stop offset="100%" stopColor="#EAD7BA" />
            </linearGradient>
          </defs>

          {/* Left Flap */}
          <path
            d="M 2 14 Q 2 2 14 2 L 165 118 L 14 223 Q 2 223 2 210 Z"
            fill="url(#envLeft)"
            stroke="#DFCBB0"
            strokeWidth="1"
          />
          {/* Right Flap */}
          <path
            d="M 328 14 Q 328 2 316 2 L 165 118 L 316 223 Q 328 223 328 210 Z"
            fill="url(#envRight)"
            stroke="#DFCBB0"
            strokeWidth="1"
          />
          {/* Bottom Pocket Triangle */}
          <path
            d="M 6 223 L 165 106 L 324 223 Q 320 225 314 225 L 16 225 Q 10 225 6 223 Z"
            fill="url(#envBottom)"
            stroke="#DEC8AB"
            strokeWidth="1.2"
          />

          {/* Embroidered tiny flowers on left & right flaps */}
          <g transform="translate(46, 128) rotate(-14)">
            <path d="M0 24 Q-2 10 2 -6" stroke="#859A6E" strokeWidth="1.8" fill="none" />
            <ellipse cx="-6" cy="14" rx="5" ry="2.2" transform="rotate(-25 -6 14)" fill="#9BB082" />
            <ellipse cx="6" cy="10" rx="5" ry="2.2" transform="rotate(25 6 10)" fill="#9BB082" />
            <circle cx="0" cy="-6" r="4" fill="#F4A4B8" />
            <circle cx="-6" cy="2" r="3.5" fill="#F4A4B8" />
            <circle cx="8" cy="-1" r="3" fill="#B99CE4" />
            <circle cx="0" cy="-6" r="1.4" fill="#FFE07D" />
          </g>
          <g transform="translate(284, 128) rotate(14)">
            <path d="M0 24 Q2 10 -2 -6" stroke="#859A6E" strokeWidth="1.8" fill="none" />
            <ellipse cx="6" cy="14" rx="5" ry="2.2" transform="rotate(25 6 14)" fill="#9BB082" />
            <ellipse cx="-6" cy="10" rx="5" ry="2.2" transform="rotate(-25 -6 10)" fill="#9BB082" />
            <circle cx="0" cy="-6" r="4" fill="#F4A4B8" />
            <circle cx="6" cy="2" r="3.5" fill="#F4A4B8" />
            <circle cx="-8" cy="-1" r="3" fill="#B99CE4" />
            <circle cx="0" cy="-6" r="1.4" fill="#FFE07D" />
          </g>
        </svg>

        {/* Purple Ribbon, Dried Lavender Bouquet & Heart Wax Seal (front center) */}
        <motion.div
          animate={
            isOpen
              ? { scale: [1, 1.14, 0.96], y: 18, opacity: 1 }
              : { scale: 1, y: 0, opacity: 1 }
          }
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ zIndex: 25 }}
          className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center"
        >
          <svg viewBox="0 0 150 150" className="w-full h-full drop-shadow-[0_6px_12px_rgba(95,48,75,0.22)]">
            <defs>
              <radialGradient id="waxSeal" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FF9BB2" />
                <stop offset="55%" stopColor="#DF5B7B" />
                <stop offset="100%" stopColor="#B83757" />
              </radialGradient>
              <linearGradient id="ribbonPurple" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D7C3F2" />
                <stop offset="100%" stopColor="#9E82CC" />
              </linearGradient>
            </defs>

            {/* Floral Sprigs tucked behind wax seal */}
            <g transform="translate(75, 65)">
              <path d="M-2 10 L-12 -46" stroke="#89755C" strokeWidth="1.6" />
              <path d="M2 10 L14 -44" stroke="#89755C" strokeWidth="1.6" />
              <path d="M0 10 L2 -52" stroke="#89755C" strokeWidth="1.6" />
              {/* Lavender buds */}
              {[-46, -38, -30, -22].map((yy, i) => (
                <ellipse key={`l-${i}`} cx={-12 + i * 2} cy={yy} rx="3.4" ry="4.5" fill="#9E79CE" />
              ))}
              {[[-1, -52], [4, -46], [-4, -41], [6, -36]].map(([xx, yy], i) => (
                <ellipse key={`c-${i}`} cx={xx} cy={yy} rx="3.2" ry="4.2" fill="#8A64BC" />
              ))}
              {/* Baby's breath tiny cream dots */}
              {[[14, -44], [20, -38], [10, -35], [17, -28]].map(([xx, yy], i) => (
                <circle key={`b-${i}`} cx={xx} cy={yy} r="3" fill="#FFF7EA" stroke="#E5D5B8" strokeWidth="0.8" />
              ))}
            </g>

            {/* Purple Satin Ribbon Bow */}
            <g transform="translate(75, 80)">
              {/* Tails */}
              <path d="M-6 6 L-34 40 L-18 44 L-4 14 Z" fill="url(#ribbonPurple)" stroke="#8869B8" strokeWidth="0.9" />
              <path d="M6 6 L34 40 L18 44 L4 14 Z" fill="url(#ribbonPurple)" stroke="#8869B8" strokeWidth="0.9" />
              {/* Loops */}
              <path
                d="M-4 -2 C-38 -22 -46 14 -6 10 Z"
                fill="url(#ribbonPurple)"
                stroke="#8869B8"
                strokeWidth="1"
              />
              <path
                d="M4 -2 C38 -22 46 14 6 10 Z"
                fill="url(#ribbonPurple)"
                stroke="#8869B8"
                strokeWidth="1"
              />
            </g>

            {/* Heart-Shaped Wax Seal */}
            <g transform="translate(75, 76)">
              <path
                d="M 0 18 C 0 18 -20 6 -20 -6 C -20 -15 -12 -20 -5 -18 C -2 -17 0 -13 0 -13 C 0 -13 2 -17 5 -18 C 12 -20 20 -15 20 -6 C 20 6 0 18 0 18 Z"
                fill="url(#waxSeal)"
                stroke="#A52C4B"
                strokeWidth="1.2"
              />
              {/* Embossed inner heart */}
              <path
                d="M 0 9 C 0 9 -10 2 -10 -4 C -10 -9 -5 -11 -2 -9.5 C 0 -8.5 0 -7 0 -7 C 0 -7 0 -8.5 2 -9.5 C 5 -11 10 -9 10 -4 C 10 2 0 9 0 9 Z"
                fill="none"
                stroke="rgba(255,220,230,0.65)"
                strokeWidth="1.3"
              />
            </g>
          </svg>
        </motion.div>

        {/* Cute Teddy & Bunny Companions */}
        {showCompanions && (
          <>
            <motion.div
              initial={{ x: -24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              style={{ zIndex: 28 }}
              className="pointer-events-none absolute -left-6 sm:-left-14 -bottom-5 sm:-bottom-6"
            >
              <TeddyBear mood="holding-gift" className="w-20 h-24 sm:w-28 sm:h-32" />
            </motion.div>

            <motion.div
              initial={{ x: 24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              style={{ zIndex: 28 }}
              className="pointer-events-none absolute -right-5 sm:-right-12 -bottom-3 sm:-bottom-4"
            >
              <Bunny className="w-18 h-22 sm:w-24 sm:h-28" />
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
