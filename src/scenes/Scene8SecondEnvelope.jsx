import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import InteractiveEnvelope from '../components/artwork/InteractiveEnvelope';
import { HeartSticker, SparkleSticker, StarSticker, WavyUnderline } from '../components/artwork/Decorations';
import { audioEngine } from '../utils/audioEngine';

const SECOND_LETTER_LINES = [
  'My Dearest Didi,',
  'Having you in my life is one of the biggest blessings I could ever ask for. No matter how much time passes, every moment with you becomes a memory I hold close to my heart.',
  'Thank you for always guiding me, laughing with me over the silliest things, and standing beside me with so much warmth and love.',
  'Today is all yours — celebrate big, smile endlessly, and remember how deeply loved you are.',
  'Forever grateful for you, Meri Pyari Didi ❤️',
];

export default function Scene8SecondEnvelope({ onNext }) {
  const [stage, setStage] = useState('envelope'); // 'envelope' | 'opening' | 'letter'
  const [revealedCount, setRevealedCount] = useState(0);

  const handleOpenEnvelope = () => {
    if (stage !== 'envelope') return;
    setStage('opening');
    audioEngine.playSparkle();
    setTimeout(() => {
      setStage('letter');
    }, 1550);
  };

  useEffect(() => {
    if (stage !== 'letter') return undefined;
    if (revealedCount >= SECOND_LETTER_LINES.length) return undefined;
    const timer = setTimeout(
      () => setRevealedCount((c) => c + 1),
      revealedCount === 0 ? 350 : 520
    );
    return () => clearTimeout(timer);
  }, [stage, revealedCount]);

  const letterComplete = stage === 'letter' && revealedCount >= SECOND_LETTER_LINES.length;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.65 }}
      className="relative min-h-dvh w-full bg-storybook-cream flex flex-col items-center justify-center px-4 sm:px-5 pt-16 pb-10 overflow-hidden"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.2, repeat: Infinity }}
        className="pointer-events-none absolute top-16 left-5 sm:left-20"
      >
        <SparkleSticker className="w-7 h-7 sm:w-8 sm:h-8" color="#E5B7EA" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.8, repeat: Infinity }}
        className="pointer-events-none absolute bottom-10 right-5 sm:bottom-14 sm:right-20"
      >
        <HeartSticker className="w-8 h-8 sm:w-9 sm:h-9" />
      </motion.div>

      <AnimatePresence mode="wait">
        {stage !== 'letter' ? (
          <motion.div
            key="envelope-stage"
            initial={{ opacity: 0, y: 14 }}
            animate={
              stage === 'opening'
                ? { opacity: 1, scale: 1.04, y: -6 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.65 }}
            className="relative z-20 flex flex-col items-center text-center max-w-lg w-full"
          >
            <p className="font-handwritten text-2xl sm:text-3xl text-[#D64E79] mb-1">
              A Little Something ✦
            </p>
            <h2 className="font-serif-display font-bold text-[2.15rem] sm:text-5xl text-[#241B22] leading-tight">
              There&apos;s Something{' '}
              <span className="italic text-[#D94673]">for You</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#6A5A65]">
              A tiny birthday surprise, made just for you.
            </p>

            <div className="w-full my-2">
              <InteractiveEnvelope
                isOpen={stage === 'opening'}
                cardSubtitle="with love"
                cardTitle="Meri Didi ❤️"
              />
            </div>

            <div className="mt-6">
              <button
                type="button"
                disabled={stage !== 'envelope'}
                onClick={handleOpenEnvelope}
                className="btn-pillow-rose"
              >
                {stage === 'opening' ? 'Unfolding Letter...' : 'Open Your Surprise 💌'}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="letter-stage"
            initial={{ opacity: 0, scaleY: 0.72, y: 24 }}
            animate={{ opacity: 1, scaleY: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -24 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top center' }}
            className="letter-paper relative z-20 w-full max-w-xl rounded-2xl px-6 py-8 sm:px-10 sm:py-10"
          >
            <motion.div
              animate={{ rotate: [-5, 5, -5] }}
              transition={{ duration: 4.5, repeat: Infinity }}
              className="pointer-events-none absolute -bottom-5 -left-4"
            >
              <StarSticker className="w-11 h-11" />
            </motion.div>

            <p className="font-handwritten text-xl sm:text-2xl text-[#D64E79]">
              from my heart
            </p>
            <h2 className="font-serif-display font-bold text-3xl sm:text-4xl text-[#241B22]">
              For You, <span className="italic text-[#D94673]">Didi ❤️</span>
            </h2>
            <WavyUnderline className="w-36 sm:w-44 h-3.5 mt-1 mb-5" />

            <div className="space-y-3.5 text-[#3F343B] text-[15px] sm:text-[16.5px] leading-relaxed font-serif-display">
              {SECOND_LETTER_LINES.map((line, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={idx < revealedCount ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.5 }}
                  className={
                    idx === 0
                      ? 'font-bold text-[#241B22]'
                      : idx === SECOND_LETTER_LINES.length - 1
                        ? 'font-handwritten text-2xl sm:text-3xl text-[#D94673] pt-2'
                        : ''
                  }
                >
                  {line}
                </motion.p>
              ))}
            </div>

            {/* Revealed ONLY after the letter animation completes */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={letterComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.5 }}
              className="mt-8 pt-4 border-t border-[#E6D6C1] flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <span className="font-handwritten text-2xl text-[#8A6D7B]">
                One Last Thing...
              </span>
              <button
                type="button"
                disabled={!letterComplete}
                onClick={() => {
                  audioEngine.playCelebration();
                  onNext();
                }}
                className="btn-pillow-rose"
              >
                One Last Thing ✨
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
