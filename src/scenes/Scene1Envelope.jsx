import React, { useState } from 'react';
import { motion } from 'framer-motion';
import InteractiveEnvelope from '../components/artwork/InteractiveEnvelope';
import { HeartSticker, SparkleSticker } from '../components/artwork/Decorations';
import { audioEngine } from '../utils/audioEngine';

export default function Scene1Envelope({ onNext }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    audioEngine.startMusic();
    audioEngine.playSparkle();
    setTimeout(() => {
      onNext();
    }, 1750);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.65, ease: 'easeInOut' }}
      className="relative min-h-dvh w-full bg-storybook-cream flex flex-col items-center justify-center px-4 sm:px-5 pt-16 pb-10 overflow-hidden"
    >
      {/* Floating Decorative Stickers */}
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [-8, 4, -8] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-16 left-5 sm:left-16 opacity-85"
      >
        <SparkleSticker className="w-7 h-7 sm:w-8 sm:h-8" color="#E8B8DE" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0], rotate: [10, -4, 10] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-20 right-5 sm:right-20 opacity-90"
      >
        <SparkleSticker className="w-8 h-8 sm:w-9 sm:h-9" color="#D6BEF2" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-8 left-5 sm:bottom-12 sm:left-20"
      >
        <HeartSticker className="w-8 h-8 sm:w-9 sm:h-9" />
      </motion.div>

      {/* Main Content with Camera Zoom when Envelope Opens */}
      <motion.div
        animate={isOpening ? { scale: 1.04, y: -6 } : { scale: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex flex-col items-center text-center max-w-lg w-full"
      >
        <motion.p
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="font-handwritten text-2xl sm:text-3xl text-[#D64E79] tracking-wide mb-1"
        >
          A Little Something ✦
        </motion.p>

        <motion.h1
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif-display font-bold text-[2.15rem] sm:text-5xl text-[#241B22] leading-[1.12] tracking-tight"
        >
          There&apos;s Something{' '}
          <span className="italic text-[#D94673]">for You</span>
        </motion.h1>

        <motion.p
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-3 text-sm sm:text-base text-[#6A5A65] max-w-xs sm:max-w-sm"
        >
          A tiny birthday surprise, made just for you.
        </motion.p>

        {/* Interactive 3D Envelope */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="w-full my-2"
        >
          <InteractiveEnvelope
            isOpen={isOpening}
            cardSubtitle="for"
            cardTitle="Didi ❤️"
          />
        </motion.div>

        {/* Action Button */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-6"
        >
          <button
            type="button"
            disabled={isOpening}
            onClick={handleOpen}
            className="btn-pillow-rose"
          >
            <span>{isOpening ? 'Opening Surprise...' : 'Open Your Surprise 💌'}</span>
          </button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
