import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import TeddyBear from '../components/artwork/TeddyBear';
import Bunny from '../components/artwork/Bunny';
import { HeartSticker, SparkleSticker, StarSticker } from '../components/artwork/Decorations';
import { audioEngine } from '../utils/audioEngine';

const INITIAL_MEMORIES = [
  {
    id: 'm1',
    src: '/memories/memory-1.jpg',
    caption: 'always smiling together',
    rotate: '-3deg',
    tapeColor: 'bg-[#D7C3F2]/80',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'm2',
    src: '/memories/memory-2.jpg',
    caption: 'my favorite person ❤️',
    rotate: '2.5deg',
    tapeColor: 'bg-[#F8BBD0]/80',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'm3',
    src: '/memories/memory-3.jpg',
    caption: 'our cozy moments',
    rotate: '-2deg',
    tapeColor: 'bg-[#B2DFDB]/80',
    aspect: 'aspect-[5/4]',
  },
  {
    id: 'm4',
    src: '/memories/memory-4.jpg',
    caption: 'endless chaos & laughs',
    rotate: '3deg',
    tapeColor: 'bg-[#FFE082]/80',
    aspect: 'aspect-[5/4]',
  },
  {
    id: 'm5',
    src: '/memories/memory-5.jpg',
    caption: 'your warmth & grace',
    rotate: '-2.5deg',
    tapeColor: 'bg-[#F8BBD0]/80',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'm6',
    src: '/memories/memory-6.jpg',
    caption: 'shining bright, Didi',
    rotate: '2deg',
    tapeColor: 'bg-[#D7C3F2]/80',
    aspect: 'aspect-[5/4]',
  },
  {
    id: 'm7',
    src: '/memories/memory-7.jpg',
    caption: 'sisters forever ✨',
    rotate: '-1.5deg',
    tapeColor: 'bg-[#B2DFDB]/80',
    aspect: 'aspect-[5/4]',
  },
];

export default function Scene7Memories({ onNext }) {
  const [memories, setMemories] = useState(INITIAL_MEMORIES);
  const [selected, setSelected] = useState(null);

  const handleAddPhotos = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const extras = files.map((file, idx) => ({
      id: `upload-${Date.now()}-${idx}`,
      src: URL.createObjectURL(file),
      caption: 'precious memory ✨',
      rotate: idx % 2 === 0 ? '-2deg' : '2.5deg',
      tapeColor: idx % 2 === 0 ? 'bg-[#F8BBD0]/80' : 'bg-[#D7C3F2]/80',
      aspect: 'aspect-[4/5]',
    }));
    setMemories((prev) => [...prev, ...extras]);
    audioEngine.playSparkle();
    e.target.value = '';
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.65 }}
      className="relative min-h-dvh w-full bg-storybook-cream px-4 sm:px-8 pt-16 pb-12 overflow-hidden"
    >
      {/* Decorative Floating Stickers */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="pointer-events-none absolute top-14 left-4 sm:left-16"
      >
        <HeartSticker className="w-7 h-7 sm:w-9 sm:h-9" />
      </motion.div>

      <motion.div
        animate={{ rotate: [-6, 6, -6] }}
        transition={{ duration: 4.5, repeat: Infinity }}
        className="pointer-events-none absolute top-14 right-4 sm:right-16"
      >
        <StarSticker className="w-8 h-8 sm:w-10 sm:h-10" />
      </motion.div>

      <div className="relative z-20 mx-auto max-w-5xl flex flex-col items-center">
        {/* Cute peeking illustrations */}
        <div className="flex items-center justify-center gap-2 -mb-2">
          <Bunny className="w-16 h-18 sm:w-20 sm:h-24" />
          <TeddyBear mood="waving" className="w-20 h-22 sm:w-24 sm:h-26" />
        </div>

        <motion.h2
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55 }}
          className="font-serif-display font-bold text-3xl sm:text-5xl text-[#241B22] text-center leading-tight max-w-2xl"
        >
          Some Moments Are Worth Keeping Forever.
        </motion.h2>

        <motion.p
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-2.5 text-sm sm:text-base text-[#6A5A65] text-center max-w-md font-handwritten text-xl sm:text-2xl"
        >
          Here&apos;s to all the laughs, chaos, and little moments.
        </motion.p>

        {/* Polaroid Scrapbook Grid */}
        <div className="mt-9 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8 items-center justify-items-center">
          {memories.map((mem, idx) => (
            <motion.div
              key={mem.id}
              initial={{ opacity: 0, y: 28, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.55,
                delay: 0.15 + idx * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ scale: 1.04, rotate: '0deg', zIndex: 30 }}
              style={{ rotate: mem.rotate }}
              onClick={() => setSelected(mem)}
              className="polaroid-frame relative w-full max-w-[265px] cursor-pointer transition-shadow hover:shadow-2xl"
            >
              {/* Pastel Washi Tape */}
              <div
                className={`absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 ${mem.tapeColor} rounded-[2px] shadow-xs -rotate-1`}
              />

              {/* Sticker accents on select Polaroids */}
              {idx === 0 && (
                <HeartSticker className="pointer-events-none absolute -top-3 -left-3 w-8 h-8" />
              )}
              {idx === 2 && (
                <StarSticker className="pointer-events-none absolute -bottom-3 -right-3 w-9 h-9" />
              )}
              {idx === 4 && (
                <SparkleSticker className="pointer-events-none absolute -bottom-3 -left-3 w-8 h-8" color="#DFB6F2" />
              )}
              {idx === 6 && (
                <HeartSticker className="pointer-events-none absolute -top-3 -right-3 w-8 h-8" />
              )}

              {/* Real Photograph */}
              <div className={`w-full ${mem.aspect} overflow-hidden rounded-[2px] bg-[#F3EBEF]`}>
                <img
                  src={mem.src}
                  alt={mem.caption}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              {/* Handwritten Caption */}
              <p className="mt-3 text-center font-handwritten text-xl sm:text-2xl text-[#3E3038] leading-tight">
                {mem.caption}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <label className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC4CF] bg-white/80 px-4 py-2.5 text-sm font-medium text-[#6C5260] shadow-xs hover:bg-white cursor-pointer transition">
            <Plus className="w-4 h-4 text-[#D94673]" />
            <span>Add More Photos</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleAddPhotos}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSparkle();
              onNext();
            }}
            className="btn-pillow-rose"
          >
            Read Your Letter ❤️
          </button>
        </div>
      </div>

      {/* Lightbox Modal for Closer Inspection */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="polaroid-frame relative max-w-sm w-full"
            >
              <button
                type="button"
                aria-label="Close photo"
                onClick={() => setSelected(null)}
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-[#3D2E36] hover:bg-[#FCE8EF]"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={selected.src}
                alt={selected.caption}
                className="w-full max-h-[70vh] object-contain rounded-xs bg-[#FAF5F7]"
              />
              <p className="mt-3 text-center font-handwritten text-2xl text-[#3E3038]">
                {selected.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
