import React from 'react';
import { motion } from 'framer-motion';
import BirthdayCake from '../components/artwork/BirthdayCake';
import { BuntingBanner, HeartSticker, SparkleSticker } from '../components/artwork/Decorations';
import { audioEngine } from '../utils/audioEngine';

export default function Scene4CakeReveal({ onNext }) {
  const handleCelebrate = () => {
    audioEngine.playCelebration();
    onNext();
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.7 }}
      className="relative min-h-dvh w-full bg-pastel-stripes flex flex-col items-center justify-center px-5 pt-20 pb-10 overflow-hidden text-center"
    >
      <BuntingBanner />

      {/* Warm radiant glow behind cake */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#FFE8B6]/45 blur-3xl" />

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-28 left-6 sm:left-16"
      >
        <SparkleSticker className="w-8 h-8" color="#F7C76E" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-32 right-6 sm:right-20"
      >
        <HeartSticker className="w-8 h-8" />
      </motion.div>

      <div className="relative z-20 flex flex-col items-center max-w-lg w-full">
        <motion.p
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="font-handwritten text-2xl sm:text-3xl text-[#D64E79]"
        >
          Look who&apos;s having a birthday...
        </motion.p>

        <motion.h2
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif-display font-bold text-4xl sm:text-5xl text-[#241B22] mt-1"
        >
          There&apos;s More... 🎂
        </motion.h2>

        <motion.div
          initial={{ scale: 0.78, y: 24, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.2, type: 'spring', stiffness: 120 }}
          className="my-5"
        >
          <BirthdayCake mode="whole" candlesLit className="w-64 h-60 sm:w-72 sm:h-68" />
        </motion.div>

        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button type="button" onClick={handleCelebrate} className="btn-pillow-rose">
            Let&apos;s Celebrate! ✨
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
