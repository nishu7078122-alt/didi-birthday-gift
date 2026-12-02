import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BirthdayCake from '../components/artwork/BirthdayCake';
import { StarSticker } from '../components/artwork/Decorations';
import { audioEngine } from '../utils/audioEngine';

export default function Scene5CakeCutting({ onCutBurst, onNext }) {
  const [isCut, setIsCut] = useState(false);

  const handleCutComplete = () => {
    if (isCut) return;
    setIsCut(true);
    audioEngine.playCelebration();
    onCutBurst?.();
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.65 }}
      className="relative min-h-dvh w-full bg-storybook-cream flex flex-col items-center justify-center px-4 sm:px-5 pt-16 pb-10 overflow-hidden text-center"
    >
      <motion.div
        animate={{ rotate: [-6, 6, -6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-16 right-5 sm:right-20"
      >
        <StarSticker className="w-9 h-9 sm:w-10 sm:h-10" />
      </motion.div>

      <div className="relative z-20 flex flex-col items-center max-w-lg w-full">
        <p className="font-handwritten text-2xl sm:text-3xl text-[#D64E79]">
          Cake time
        </p>

        <motion.h2
          key={isCut ? 'cut' : 'uncut'}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="font-serif-display font-bold text-[2.15rem] sm:text-5xl text-[#241B22] mt-0.5 leading-tight"
        >
          {isCut ? 'You did it! 🎉' : 'Make the First Cut ✨'}
        </motion.h2>

        <p className="mt-2 text-sm sm:text-base text-[#6A5A65]">
          {isCut
            ? 'The first slice is always the sweetest one.'
            : 'Swipe down across the cake, top to bottom.'}
        </p>

        {/* Interactive Swipe-to-Cut Cake */}
        <div className="my-4 sm:my-5 relative">
          <BirthdayCake
            mode="cuttable"
            candlesLit
            isCut={isCut}
            onCutComplete={handleCutComplete}
            className="w-[260px] h-[245px] sm:w-80 sm:h-72"
          />

          {!isCut && (
            <motion.p
              animate={{ opacity: [0.45, 0.95, 0.45], y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="mt-1 text-xs font-medium tracking-wide text-[#B46E84]"
            >
              ↓ Drag or swipe down along the dotted line ↓
            </motion.p>
          )}
        </div>

        {/* Button appears ONLY after successful cake cut */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isCut ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-2 min-h-[56px]"
        >
          {isCut && (
            <button type="button" onClick={onNext} className="btn-pillow-rose">
              Make a Wish ✨
            </button>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}
