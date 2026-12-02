import React, { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import ParticleCanvas from './components/artwork/ParticleCanvas';
import Scene1Envelope from './scenes/Scene1Envelope';
import Scene2Letter from './scenes/Scene2Letter';
import Scene3DarkRoom from './scenes/Scene3DarkRoom';
import Scene4CakeReveal from './scenes/Scene4CakeReveal';
import Scene5CakeCutting from './scenes/Scene5CakeCutting';
import Scene6CloseEyes from './scenes/Scene6CloseEyes';
import Scene7Memories from './scenes/Scene7Memories';
import Scene8SecondEnvelope from './scenes/Scene8SecondEnvelope';
import Scene9Finale from './scenes/Scene9Finale';
import { audioEngine } from './utils/audioEngine';

export default function App() {
  const [scene, setScene] = useState(1);
  const [burstKey, setBurstKey] = useState(0);
  const [cakeCutDone, setCakeCutDone] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const triggerBurst = useCallback(() => {
    setBurstKey((k) => k + 1);
  }, []);

  const handleToggleAudio = () => {
    const muted = audioEngine.toggleMute();
    setIsMuted(muted);
  };

  const handleReplay = () => {
    setCakeCutDone(false);
    setBurstKey(0);
    setScene(1);
  };

  const getParticleMode = () => {
    if (scene === 3) return 'magic';
    if (scene === 4 || scene === 9) return 'confetti';
    if (scene === 5) return cakeCutDone ? 'confetti' : 'sparkles';
    if (scene === 6) return 'magic';
    return 'sparkles';
  };

  const isDarkScene = scene === 3;

  return (
    <main className="relative min-h-dvh w-full overflow-x-hidden">
      {/* Ambient Particle & Confetti Layer */}
      <ParticleCanvas mode={getParticleMode()} burstKey={burstKey} />

      {/* Subtle Signature on the side */}
      <div
        className={`pointer-events-none fixed top-2.5 left-3 sm:top-4 sm:left-4 z-50 rounded-full px-2.5 py-1 text-[10px] sm:text-[11px] font-medium tracking-wide backdrop-blur-xs transition ${
          isDarkScene
            ? 'text-white/65 bg-white/10 border border-white/15'
            : 'text-[#7C6170]/90 bg-white/75 border border-[#EBD5DF]/80 shadow-xs'
        }`}
      >
        made by nishu ♥
      </div>

      {/* Subtle Music Status Pill (matching reference top bar) */}
      <button
        type="button"
        onClick={handleToggleAudio}
        aria-label={isMuted ? 'Unmute birthday music' : 'Mute birthday music'}
        className={`fixed top-2.5 right-3 sm:top-3.5 sm:right-3.5 z-50 inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-medium backdrop-blur-md transition cursor-pointer ${
          isDarkScene
            ? 'bg-white/15 text-white/90 border border-white/20 hover:bg-white/25'
            : 'bg-white/75 text-[#58424D] border border-[#EBD5DF] shadow-xs hover:bg-white'
        }`}
      >
        {isMuted ? (
          <>
            <VolumeX className="w-3.5 h-3.5 text-[#D94673]" />
            <span>Muted</span>
          </>
        ) : (
          <>
            <Volume2 className="w-3.5 h-3.5 text-[#D94673]" />
            <span>Playing</span>
          </>
        )}
      </button>

      {/* Strict 9-Scene Sequential Experience */}
      <AnimatePresence mode="wait">
        {scene === 1 && (
          <Scene1Envelope key="scene-1" onNext={() => setScene(2)} />
        )}
        {scene === 2 && (
          <Scene2Letter key="scene-2" onNext={() => setScene(3)} />
        )}
        {scene === 3 && (
          <Scene3DarkRoom key="scene-3" onNext={() => setScene(4)} />
        )}
        {scene === 4 && (
          <Scene4CakeReveal key="scene-4" onNext={() => setScene(5)} />
        )}
        {scene === 5 && (
          <Scene5CakeCutting
            key="scene-5"
            onCutBurst={() => {
              setCakeCutDone(true);
              triggerBurst();
            }}
            onNext={() => setScene(6)}
          />
        )}
        {scene === 6 && (
          <Scene6CloseEyes
            key="scene-6"
            onWishBurst={triggerBurst}
            onNext={() => setScene(7)}
          />
        )}
        {scene === 7 && (
          <Scene7Memories key="scene-7" onNext={() => setScene(8)} />
        )}
        {scene === 8 && (
          <Scene8SecondEnvelope key="scene-8" onNext={() => setScene(9)} />
        )}
        {scene === 9 && (
          <Scene9Finale key="scene-9" onReplay={handleReplay} />
        )}
      </AnimatePresence>
    </main>
  );
}
