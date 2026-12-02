import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { StarSticker, WavyUnderline } from '../components/artwork/Decorations';
import { audioEngine } from '../utils/audioEngine';

const LETTER_LINES = [
  'Happy Birthday, Didi!',
  'I wanted to create something special for you, something that could bring a smile to your face and remind you how special you are.',
  'Thank you for all the beautiful moments, the laughter, the care, and all the memories.',
  'You are truly one of the most special people in my life.',
  'I hope your life is always filled with happiness, success, love, and countless reasons to smile.',
  'May every dream of yours come true.',
  'Happy Birthday, Meri Pyari Didi! ❤️',
];

export default function Scene2Letter({ onNext }) {
  const [revealedCount, setRevealedCount] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (revealedCount >= LETTER_LINES.length) return undefined;
    const timer = setTimeout(
      () => setRevealedCount((c) => c + 1),
      revealedCount === 0 ? 350 : 520
    );
    return () => clearTimeout(timer);
  }, [revealedCount]);

  const allRevealed = revealedCount >= LETTER_LINES.length;

  const handleContinue = () => {
    if (leaving) return;
    setLeaving(true);
    audioEngine.playSoftWhoosh();
    setTimeout(() => onNext(), 450);
  };

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-dvh w-full bg-storybook-cream flex flex-col items-center justify-center px-4 pt-16 pb-10 sm:py-12 overflow-hidden"
    >
      {/* Cream Stationery Paper Card */}
      <motion.div
        initial={{ y: 36, rotateX: 12, opacity: 0 }}
        animate={{ y: 0, rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="letter-paper relative z-20 w-full max-w-xl rounded-2xl px-5 py-6 sm:px-10 sm:py-10"
      >
        {/* Top-Right Tiny Flower Bouquet Accent */}
        <svg
          viewBox="0 0 80 80"
          className="pointer-events-none absolute -top-3 -right-1 sm:-top-4 sm:-right-3 w-14 h-14 sm:w-16 sm:h-16 drop-shadow-sm"
        >
          <path d="M24 58 L54 22" stroke="#7A8E62" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M30 56 L62 34" stroke="#7A8E62" strokeWidth="2" strokeLinecap="round" />
          <circle cx="52" cy="24" r="6" fill="#F4A3B8" />
          <circle cx="43" cy="30" r="5" fill="#F7D07A" />
          <circle cx="59" cy="34" r="5.5" fill="#C4ADE8" />
          <circle cx="52" cy="24" r="2" fill="#FFF3B0" />
          {/* Cream Ribbon Bow */}
          <path d="M36 44 C24 38 24 52 36 48 Z" fill="#E8D8C2" stroke="#CBB79C" strokeWidth="1" />
          <path d="M36 44 C48 38 48 52 36 48 Z" fill="#E8D8C2" stroke="#CBB79C" strokeWidth="1" />
        </svg>

        {/* Bottom-Left Smiling Star Sticker */}
        <motion.div
          animate={{ rotate: [-6, 4, -6] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-4 -left-2 sm:-bottom-5 sm:-left-4"
        >
          <StarSticker className="w-10 h-10 sm:w-12 sm:h-12" />
        </motion.div>

        {/* Letter Header */}
        <p className="font-handwritten text-xl sm:text-2xl text-[#D64E79]">
          just for you
        </p>
        <h2 className="font-serif-display font-bold text-3xl sm:text-4xl text-[#271E24] mt-0.5">
          For You, <span className="italic text-[#D94673]">Didi ❤️</span>
        </h2>
        <WavyUnderline className="w-36 sm:w-48 h-3.5 mt-1 mb-4 sm:mb-5" />

        {/* Line-by-line Animated Letter Message */}
        <div className="space-y-2.5 sm:space-y-3.5 text-[#3F343B] text-[14.5px] sm:text-[16.5px] leading-relaxed font-serif-display">
          {LETTER_LINES.map((line, index) => {
            const isVisible = index < revealedCount;
            const isLast = index === LETTER_LINES.length - 1;
            const isFirst = index === 0;

            return (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className={`${isFirst ? 'font-bold text-[#241B22]' : ''} ${
                  isLast ? 'font-handwritten text-2xl sm:text-3xl text-[#D94673] pt-2' : ''
                }`}
              >
                {line}
              </motion.p>
            );
          })}
        </div>

        {/* Continue Button (appears smoothly after letter lines reveal) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={allRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.45 }}
          className="mt-8 flex justify-end"
        >
          <button
            type="button"
            disabled={!allRevealed || leaving}
            onClick={handleContinue}
            className="btn-pillow-rose text-sm sm:text-base"
          >
            Continue to Your Surprise →
          </button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
