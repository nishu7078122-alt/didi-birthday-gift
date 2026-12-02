import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TeddyBear from '../components/artwork/TeddyBear';
import { audioEngine } from '../utils/audioEngine';

export default function Scene3DarkRoom({ onNext }) {
  const [phase, setPhase] = useState('waiting'); // 'waiting' | 'dimming' | 'glowing'

  const stars = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        top: `${(i * 19 + 7) % 92}%`,
        left: `${(i * 31 + 11) % 95}%`,
        size: (i % 3) + 1.5,
        delay: (i % 7) * 0.4,
      })),
    []
  );

  const handleTurnOffLights = () => {
    if (phase !== 'waiting') return;
    setPhase('dimming');
    audioEngine.playSoftWhoosh();

    // Stay in dramatic dark briefly, then reveal glowing birthday message
    setTimeout(() => {
      setPhase('glowing');
      audioEngine.playSparkle();
    }, 1500);

    // Proceed smoothly to Scene 4 cake reveal
    setTimeout(() => {
      onNext();
    }, 3600);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="relative min-h-dvh w-full bg-dark-room flex flex-col items-center justify-center px-6 py-12 overflow-hidden text-center"
    >
      {/* Twinkling Starfield */}
      <div className="pointer-events-none absolute inset-0">
        {stars.map((s) => (
          <span
            key={s.id}
            style={{
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: `${s.delay}s`,
            }}
            className="animate-twinkle absolute rounded-full bg-[#FFF7D6]"
          />
        ))}
      </div>

      {/* Glowing Crescent Moon Top-Right */}
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-14 right-5 sm:top-14 sm:right-20"
      >
        <svg viewBox="0 0 90 90" className="w-14 h-14 sm:w-20 sm:h-20 drop-shadow-[0_0_24px_rgba(255,226,120,0.55)]">
          <path
            d="M54 14 C33 16 18 34 21 55 C24 72 40 82 59 78 C43 74 34 60 36 44 C38 30 45 20 54 14 Z"
            fill="#FFE280"
          />
          <circle cx="62" cy="24" r="2.2" fill="#FFF7D6" />
          <circle cx="70" cy="40" r="1.6" fill="#FFF7D6" />
        </svg>
      </motion.div>

      {/* Main Prompt Content */}
      <motion.div
        animate={phase !== 'waiting' ? { opacity: 0.12, scale: 0.96 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 1.0 }}
        className="relative z-20 max-w-md flex flex-col items-center"
      >
        <p className="font-handwritten text-3xl sm:text-4xl text-[#FFE17D] mb-2">
          Shhhh...
        </p>

        <h2 className="font-serif-display font-bold text-4xl sm:text-5xl text-white leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
          The room is
          <br />
          waiting for you.
        </h2>

        <p className="mt-4 text-sm sm:text-base text-[#C6CBEB]">
          Someone left the lights off on purpose.
        </p>

        <div className="mt-9">
          <button
            type="button"
            disabled={phase !== 'waiting'}
            onClick={handleTurnOffLights}
            className="btn-glow-gold"
          >
            Turn Off The Lights ✨
          </button>
        </div>
      </motion.div>

      {/* Cute Sleeping Teddy Bear in Bottom-Left Corner */}
      <motion.div
        animate={phase !== 'waiting' ? { opacity: 0.25 } : { opacity: 0.95 }}
        transition={{ duration: 0.9 }}
        className="pointer-events-none absolute bottom-4 left-3 sm:bottom-8 sm:left-12 z-20"
      >
        <TeddyBear mood="sleeping" className="w-28 h-32 sm:w-36 sm:h-40" />
      </motion.div>

      {/* Realistic Top-Down Lighting Sweep Overlay */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        animate={
          phase === 'dimming' || phase === 'glowing'
            ? { scaleY: 1, opacity: 0.94 }
            : { scaleY: 0, opacity: 0 }
        }
        transition={{ duration: 1.15, ease: [0.65, 0, 0.35, 1] }}
        style={{ transformOrigin: 'top center' }}
        className="pointer-events-none fixed inset-0 z-30 bg-gradient-to-b from-[#040614] via-[#06091E] to-[#080C26]"
      />

      {/* Glowing Magical Birthday Reveal in Darkness */}
      <AnimatePresence>
        {phase === 'glowing' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="pointer-events-none fixed inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
          >
            <div className="absolute w-72 h-72 rounded-full bg-[#FFE082]/20 blur-3xl" />
            <p className="font-handwritten text-3xl sm:text-4xl text-[#FFE17D] mb-2">
              Look closely... ✨
            </p>
            <h3 className="font-serif-display font-bold text-4xl sm:text-5xl text-white drop-shadow-[0_0_28px_rgba(255,224,130,0.65)]">
              A Birthday Glow
              <br />
              <span className="italic text-[#FF9EC0]">Just For Didi</span>
            </h3>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
