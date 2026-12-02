import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Pastel 3-tier Birthday Cake SVG supporting:
 * - mode="whole" (Scene 4 reveal, Scene 6 wishing + candle blow out + smoke, Scene 9 finale)
 * - mode="cuttable" (Scene 5 interactive drag/swipe top-to-bottom cutting!)
 */
export default function BirthdayCake({
  mode = 'whole',
  candlesLit = true,
  isCut = false,
  onCutComplete,
  className = 'w-64 h-64 sm:w-72 sm:h-72',
}) {
  const containerRef = useRef(null);
  const draggingRef = useRef(false);
  const startYRef = useRef(null);
  const [cutProgress, setCutProgress] = useState(0); // 0 to 1 while dragging

  const handlePointerDown = (e) => {
    if (mode !== 'cuttable' || isCut) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    draggingRef.current = true;
    const relY = (e.clientY - rect.top) / rect.height;
    startYRef.current = Math.min(Math.max(relY, 0.05), 0.62);
    setCutProgress(Math.max(0.08, relY));
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if synthetic event
    }
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current || mode !== 'cuttable' || isCut) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relY = (e.clientY - rect.top) / rect.height;
    const clamped = Math.min(Math.max(relY, 0), 1);
    setCutProgress((prev) => Math.max(prev, clamped));

    // Trigger valid top-to-bottom cut once user swipes down across the cake
    if (startYRef.current !== null && clamped - startYRef.current >= 0.34 && clamped >= 0.62) {
      draggingRef.current = false;
      setCutProgress(1);
      onCutComplete?.();
    }
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (!isCut) {
      setCutProgress(0);
      startYRef.current = null;
    }
  };

  const candles = [
    { x: 108, y: 40, color: '#9CC7F7' },
    { x: 128, y: 36, color: '#F59BB9' },
    { x: 162, y: 36, color: '#9DD6C5' },
    { x: 182, y: 40, color: '#FFD67A' },
  ];

  const renderCandles = (side) =>
    candles
      .filter((c) => (side === 'left' ? c.x < 145 : c.x > 145))
      .map((c, idx) => (
        <g key={`${side}-${idx}`}>
          {/* Candle body */}
          <rect x={c.x - 4} y={c.y} width="8" height="32" rx="3" fill="#FFFDFB" stroke="#E8D8DE" strokeWidth="0.8" />
          <path d={`M${c.x - 4} ${c.y + 8} L${c.x + 4} ${c.y + 4} M${c.x - 4} ${c.y + 18} L${c.x + 4} ${c.y + 14} M${c.x - 4} ${c.y + 28} L${c.x + 4} ${c.y + 24}`} stroke={c.color} strokeWidth="2.8" />
          {/* Wick */}
          <line x1={c.x} y1={c.y} x2={c.x} y2={c.y - 5} stroke="#5B443E" strokeWidth="1.5" />

          {/* Glowing Flame */}
          {candlesLit ? (
            <g className="flame-flicker" style={{ transformOrigin: `${c.x}px ${c.y - 5}px` }}>
              <circle cx={c.x} cy={c.y - 12} r="13" fill="rgba(255, 215, 100, 0.35)" />
              <path
                d={`M${c.x} ${c.y - 23} Q${c.x + 7} ${c.y - 12} ${c.x} ${c.y - 5} Q${c.x - 7} ${c.y - 12} ${c.x} ${c.y - 23} Z`}
                fill="#FFAA2B"
              />
              <path
                d={`M${c.x} ${c.y - 18} Q${c.x + 3.5} ${c.y - 11} ${c.x} ${c.y - 6} Q${c.x - 3.5} ${c.y - 11} ${c.x} ${c.y - 18} Z`}
                fill="#FFF7B2"
              />
            </g>
          ) : (
            /* Smoke wisps rising after candles blow out! */
            <g>
              <motion.path
                d={`M ${c.x} ${c.y - 6} Q ${c.x - 6} ${c.y - 22} ${c.x + 3} ${c.y - 38} T ${c.x - 2} ${c.y - 60}`}
                fill="none"
                stroke="rgba(180, 172, 185, 0.72)"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0, y: 6 }}
                animate={{ pathLength: [0, 1], opacity: [0, 0.85, 0], y: -16 }}
                transition={{ duration: 2.2, delay: idx * 0.12, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.circle
                cx={c.x + 2}
                cy={c.y - 18}
                r="4"
                fill="rgba(210, 204, 215, 0.55)"
                initial={{ y: 0, scale: 0.6, opacity: 0.8 }}
                animate={{ y: -38, scale: 1.8, opacity: 0 }}
                transition={{ duration: 1.8, delay: idx * 0.1, repeat: Infinity, ease: 'easeOut' }}
              />
            </g>
          )}
        </g>
      ));

  const renderCakeHalf = (side) => {
    const isLeft = side === 'left';
    return (
      <g clipPath={isLeft ? 'url(#clipLeftCake)' : 'url(#clipRightCake)'}>
        {/* Plate */}
        <ellipse cx="145" cy="242" rx="108" ry="15" fill="#EDE4E8" />
        <ellipse cx="145" cy="238" rx="105" ry="12" fill="#FFFFFF" stroke="#EFE6EA" strokeWidth="1" />

        {/* Bottom Tier (Cream sponge + Rose Pink Frosting + Sprinkles) */}
        <rect x="52" y="176" width="186" height="58" rx="10" fill="#FFF7F2" stroke="#F0DCE2" strokeWidth="1" />
        {/* Sprinkles */}
        <circle cx="75" cy="212" r="2.2" fill="#F2799B" />
        <circle cx="96" cy="222" r="2.2" fill="#9CC7F7" />
        <circle cx="122" cy="216" r="2.2" fill="#FFD166" />
        <circle cx="170" cy="218" r="2.2" fill="#9DD6C5" />
        <circle cx="195" cy="210" r="2.2" fill="#C7A9F5" />
        <circle cx="216" cy="222" r="2.2" fill="#F2799B" />
        {/* Rose Pink Scalloped Drip */}
        <path
          d="M 52 184 Q 52 174 62 174 L 228 174 Q 238 174 238 184 L 238 197 Q 228 206 218 197 Q 208 208 198 197 Q 188 206 178 197 Q 168 207 158 197 Q 145 206 132 197 Q 122 207 112 197 Q 102 206 92 197 Q 82 207 72 197 Q 62 205 52 197 Z"
          fill="#EC6A8E"
        />

        {/* Middle Tier (Lavender sponge + White Scalloped Frosting) */}
        <rect x="74" y="122" width="142" height="52" rx="9" fill="#D5C8F5" stroke="#C5B4E8" strokeWidth="1" />
        <circle cx="92" cy="160" r="2.4" fill="#FFFFFF" opacity="0.7" />
        <circle cx="114" cy="165" r="2.4" fill="#FFFFFF" opacity="0.7" />
        <circle cx="178" cy="162" r="2.4" fill="#FFFFFF" opacity="0.7" />
        <circle cx="200" cy="158" r="2.4" fill="#FFFFFF" opacity="0.7" />
        {/* White Frosting */}
        <path
          d="M 74 130 Q 74 120 84 120 L 206 120 Q 216 120 216 130 L 216 144 Q 206 152 196 144 Q 186 153 176 144 Q 166 152 156 144 Q 145 152 134 144 Q 124 153 114 144 Q 104 152 94 144 Q 84 152 74 144 Z"
          fill="#FFFFFF"
        />

        {/* Top Tier (Butter Yellow sponge + Rose Frosting) */}
        <rect x="96" y="72" width="98" height="48" rx="8" fill="#FCE08B" stroke="#F0CC69" strokeWidth="1" />
        <path
          d="M 96 80 Q 96 70 106 70 L 184 70 Q 194 70 194 80 L 194 94 Q 186 102 177 94 Q 168 102 159 94 Q 145 102 131 94 Q 122 102 113 94 Q 104 102 96 94 Z"
          fill="#F2799B"
        />

        {/* Fresh strawberries/cherries on top */}
        {[102, 126, 164, 188].map((cx, i) => (
          <g key={i}>
            <circle cx={cx} cy="70" r="6" fill="#D93D5E" />
            <circle cx={cx - 1.8} cy="68" r="1.6" fill="rgba(255,255,255,0.55)" />
          </g>
        ))}

        {renderCandles(side)}
      </g>
    );
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative mx-auto select-none ${
        mode === 'cuttable' && !isCut ? 'cursor-ns-resize touch-none' : ''
      } ${className}`}
    >
      <svg viewBox="0 0 290 265" className="w-full h-full overflow-visible drop-shadow-[0_14px_24px_rgba(95,55,70,0.16)]">
        <defs>
          <clipPath id="clipLeftCake">
            <rect x="0" y="0" width="145" height="265" />
          </clipPath>
          <clipPath id="clipRightCake">
            <rect x="145" y="0" width="145" height="265" />
          </clipPath>
        </defs>

        {/* Cross-section layered sponge inside when cake splits open! */}
        {isCut && (
          <motion.g
            initial={{ opacity: 0, scaleX: 0.2 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            style={{ transformOrigin: '145px 155px' }}
          >
            {/* Inside Top Tier */}
            <rect x="122" y="74" width="46" height="46" fill="#FFE7A1" />
            <rect x="122" y="92" width="46" height="7" fill="#F2799B" />
            {/* Inside Middle Tier */}
            <rect x="120" y="122" width="50" height="52" fill="#E3D7FA" />
            <rect x="120" y="143" width="50" height="8" fill="#FFFFFF" />
            {/* Inside Bottom Tier */}
            <rect x="118" y="176" width="54" height="58" fill="#FFE5EC" />
            <rect x="118" y="198" width="54" height="8" fill="#EC6A8E" />
            <rect x="118" y="216" width="54" height="6" fill="#FCE08B" />
          </motion.g>
        )}

        {/* Left Half of Cake */}
        <motion.g
          animate={
            isCut
              ? { x: -24, rotate: -2.2 }
              : { x: 0, rotate: 0 }
          }
          transition={{ type: 'spring', stiffness: 120, damping: 14 }}
          style={{ transformOrigin: '145px 235px' }}
        >
          {renderCakeHalf('left')}
        </motion.g>

        {/* Right Half of Cake */}
        <motion.g
          animate={
            isCut
              ? { x: 24, rotate: 2.2 }
              : { x: 0, rotate: 0 }
          }
          transition={{ type: 'spring', stiffness: 120, damping: 14 }}
          style={{ transformOrigin: '145px 235px' }}
        >
          {renderCakeHalf('right')}
        </motion.g>

        {/* Interactive Dotted Cutting Guide (Scene 5 before cut) */}
        {mode === 'cuttable' && !isCut && (
          <g>
            {/* Subtle dashed line top-to-bottom */}
            <line
              x1="145"
              y1="52"
              x2="145"
              y2="240"
              stroke="#8B6E7D"
              strokeWidth="2"
              strokeDasharray="5 5"
              opacity="0.7"
            />
            {/* Active golden slice progress line as user drags */}
            {cutProgress > 0 && (
              <line
                x1="145"
                y1="52"
                x2="145"
                y2={52 + cutProgress * 188}
                stroke="#F55B89"
                strokeWidth="4"
                strokeLinecap="round"
              />
            )}
            {/* Pulsing top guide ring */}
            <motion.g
              animate={
                cutProgress > 0
                  ? { y: cutProgress * 175 }
                  : { y: [0, 12, 0] }
              }
              transition={
                cutProgress > 0
                  ? { duration: 0.05 }
                  : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
              }
            >
              <circle cx="145" cy="52" r="9" fill="#FFFFFF" stroke="#E04E79" strokeWidth="2.5" />
              <circle cx="145" cy="52" r="3.5" fill="#E04E79" />
            </motion.g>
          </g>
        )}
      </svg>
    </div>
  );
}
