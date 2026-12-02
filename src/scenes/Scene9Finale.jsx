import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import TeddyBear from '../components/artwork/TeddyBear';
import Bunny from '../components/artwork/Bunny';
import BirthdayCake from '../components/artwork/BirthdayCake';
import {
  BuntingBanner,
  FloatingBalloons,
  HeartSticker,
  SparkleSticker,
  StarSticker,
} from '../components/artwork/Decorations';
import { audioEngine } from '../utils/audioEngine';

export default function Scene9Finale({ onReplay }) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.85 }}
      className="relative min-h-dvh w-full bg-pastel-stripes flex flex-col items-center justify-center px-4 sm:px-5 pt-20 pb-10 overflow-hidden text-center"
    >
      <BuntingBanner />
      <FloatingBalloons rising />

      {/* Warm radiant halo */}
      <div className="pointer-events-none absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[460px] sm:h-[460px] rounded-full bg-white/75 blur-3xl" />

      {/* Glowing Stars & Stickers */}
      <motion.div
        animate={{ rotate: [-8, 8, -8], scale: [1, 1.08, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="pointer-events-none absolute top-20 left-4 sm:top-24 sm:left-20 z-10"
      >
        <StarSticker className="w-8 h-8 sm:w-12 sm:h-12" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3.6, repeat: Infinity }}
        className="pointer-events-none absolute top-24 right-4 sm:top-28 sm:right-20 z-10"
      >
        <HeartSticker className="w-8 h-8 sm:w-11 sm:h-11" />
      </motion.div>

      <motion.div
        animate={{ scale: [0.9, 1.15, 0.9] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="pointer-events-none absolute bottom-12 right-5 sm:bottom-20 sm:right-24 z-10"
      >
        <SparkleSticker className="w-7 h-7 sm:w-9 sm:h-9" color="#F4C752" />
      </motion.div>

      <div className="relative z-20 flex flex-col items-center max-w-2xl w-full">
        {/* Celebratory Teddy Bear + Cake + Bunny */}
        <motion.div
          initial={{ y: 24, scale: 0.86, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.85, type: 'spring', stiffness: 110 }}
          className="flex items-end justify-center gap-0 sm:gap-3 mb-2 sm:mb-3"
        >
          <TeddyBear
            mood="waving"
            withBalloon
            className="w-28 h-32 sm:w-40 sm:h-44 -mr-5 sm:mr-0"
          />
          <BirthdayCake
            mode="whole"
            candlesLit
            className="w-36 h-36 sm:w-48 sm:h-48"
          />
          <Bunny className="w-18 h-22 sm:w-28 sm:h-32 -ml-4 sm:ml-0" />
        </motion.div>

        {/* Secondary & Main Headings */}
        <motion.p
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="font-handwritten text-2xl sm:text-4xl text-[#D94673]"
        >
          Meri Pyari Didi
        </motion.p>

        <motion.h1
          initial={{ y: 16, scale: 0.92, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3, type: 'spring', stiffness: 120 }}
          className="font-serif-display font-extrabold text-[2.15rem] sm:text-6xl text-[#241B22] tracking-tight leading-tight mt-1"
        >
          HAPPY BIRTHDAY,{' '}
          <span className="italic text-[#D94673]">DIDI! ❤️</span>
        </motion.h1>

        {/* Heartfelt Finale Message */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.5 }}
          className="mt-5 space-y-3 text-sm sm:text-base text-[#4A3B44] max-w-lg leading-relaxed bg-white/65 backdrop-blur-xs rounded-2xl px-6 py-5 border border-white shadow-[0_12px_32px_rgba(120,60,88,0.1)]"
        >
          <p>
            May your life always be filled with happiness, endless smiles,
            beautiful memories, and all the love you deserve.
          </p>
          <p className="font-medium text-[#2F232A]">
            You deserve the very best, today and always.
          </p>
          <p className="font-handwritten text-2xl sm:text-3xl text-[#D94673] pt-1">
            Love you, Didi! ❤️
          </p>
        </motion.div>

        {/* Replay Pill Button matching final reference screenshot */}
        <motion.div
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.75 }}
          className="mt-7"
        >
          <button
            type="button"
            onClick={() => {
              audioEngine.playSparkle();
              onReplay();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-[#3C2C35] shadow-[0_8px_22px_rgba(95,48,70,0.14)] border border-[#F0DCE4] hover:bg-white hover:scale-105 active:scale-95 transition cursor-pointer"
          >
            <span>Replay the surprise</span>
            <RotateCcw className="w-4 h-4 text-[#D94673]" />
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
