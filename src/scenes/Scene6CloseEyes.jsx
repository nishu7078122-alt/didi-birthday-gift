import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TeddyBear from '../components/artwork/TeddyBear';
import BirthdayCake from '../components/artwork/BirthdayCake';
import { SparkleSticker } from '../components/artwork/Decorations';
import { audioEngine } from '../utils/audioEngine';

export default function Scene6CloseEyes({ onWishBurst, onNext }) {
  const [wished, setWished] = useState(false);

  const handleWish = () => {
    if (wished) return;
    setWished(true);
    audioEngine.playSoftWhoosh();
    setTimeout(() => {
      audioEngine.playCelebration();
      onWishBurst?.();
    }, 350);

    setTimeout(() => {
      onNext();
    }, 2900);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.65 }}
      className="relative min-h-dvh w-full bg-storybook-cream flex flex-col items-center justify-center px-4 sm:px-5 pt-16 pb-10 overflow-hidden text-center"
    >
      {/* Warm Golden Aura Behind Bear & Cake */}
      <motion.div
        animate={{
          scale: wished ? [1, 1.35, 1.2] : [1, 1.08, 1],
          opacity: wished ? [0.55, 0.85, 0.7] : [0.45, 0.65, 0.45],
        }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#FFE194]/45 blur-3xl"
      />

      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 3.8, repeat: Infinity }}
        className="pointer-events-none absolute top-16 left-5 sm:left-24"
      >
        <SparkleSticker className="w-7 h-7 sm:w-8 sm:h-8" color="#F7CC66" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 4.3, repeat: Infinity }}
        className="pointer-events-none absolute top-20 right-5 sm:right-24"
      >
        <SparkleSticker className="w-8 h-8 sm:w-9 sm:h-9" color="#D9BDF4" />
      </motion.div>

      <div className="relative z-20 flex flex-col items-center max-w-xl w-full">
        {/* Teddy Bear + Cake Side-by-Side */}
        <div className="flex items-end justify-center gap-0 sm:gap-4 mb-4">
          <TeddyBear
            mood={wished ? 'wished' : 'praying'}
            className="w-32 h-36 sm:w-44 sm:h-48 -mr-4 sm:mr-0"
          />
          <BirthdayCake
            mode="whole"
            candlesLit={!wished}
            className="w-44 h-44 sm:w-60 sm:h-56"
          />
        </div>

        <motion.h2
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55 }}
          className="font-serif-display font-bold text-[2.15rem] sm:text-5xl text-[#241B22] leading-tight"
        >
          {wished ? 'Wish Sent to the Stars ✨' : 'Close Your Eyes...'}
        </motion.h2>

        <motion.p
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-2.5 text-sm sm:text-base text-[#6A5A65]"
        >
          {wished
            ? 'May every single wish in your heart come true, Didi.'
            : 'Make a little wish for the year ahead.'}
        </motion.p>

        <motion.div
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-7"
        >
          <button
            type="button"
            disabled={wished}
            onClick={handleWish}
            className="btn-pillow-rose"
          >
            {wished ? 'Making Magic... ✨' : 'I Made My Wish ✨'}
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
