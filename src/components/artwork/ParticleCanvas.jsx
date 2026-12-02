import React, { useEffect, useRef } from 'react';

/**
 * Full-viewport HTML5 Canvas particle engine supporting:
 * - "sparkles": soft floating gold/pink dust & four-point glints
 * - "confetti": colorful celebratory confetti burst & gentle rain
 * - "magic": glowing fireflies/stars for dark room & wish scenes
 */
export default function ParticleCanvas({ mode = 'sparkles', burstKey = 0, className = '' }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = (canvas.width = window.innerWidth * window.devicePixelRatio);
    let height = (canvas.height = window.innerHeight * window.devicePixelRatio);
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const viewW = () => window.innerWidth;
    const viewH = () => window.innerHeight;

    const handleResize = () => {
      width = canvas.width = window.innerWidth * window.devicePixelRatio;
      height = canvas.height = window.innerHeight * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };
    window.addEventListener('resize', handleResize);

    const palette =
      mode === 'magic'
        ? ['#FFE89E', '#FFD36E', '#E3D4FF', '#FFF6D1']
        : mode === 'confetti'
          ? ['#F45D8B', '#F9C74F', '#C7A9F5', '#8BE0C9', '#FF9AB5', '#FFD6A5']
          : ['#F6A6C1', '#F7D27A', '#C9B6F2', '#F47EA3', '#FFFFFF'];

    const createAmbient = (count) => {
      const list = [];
      for (let i = 0; i < count; i += 1) {
        list.push({
          x: Math.random() * viewW(),
          y: Math.random() * viewH(),
          vx: (Math.random() - 0.5) * 0.4,
          vy: mode === 'confetti' ? 0.9 + Math.random() * 1.4 : -0.2 - Math.random() * 0.45,
          size: mode === 'confetti' ? 4 + Math.random() * 5 : 2 + Math.random() * 3.5,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 0.35 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.08,
          isBurst: false,
          shape: mode === 'confetti' ? (Math.random() > 0.4 ? 'rect' : 'circle') : 'star',
        });
      }
      return list;
    };

    const count = mode === 'confetti' ? 75 : mode === 'magic' ? 42 : 28;
    particlesRef.current = createAmbient(count);

    // Extra burst if burstKey > 0
    if (burstKey > 0) {
      const cx = viewW() * 0.5;
      const cy = viewH() * 0.45;
      for (let i = 0; i < 65; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.5 + Math.random() * 6.5;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.5,
          size: 4 + Math.random() * 5,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 1,
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.16,
          isBurst: true,
          gravity: 0.12,
          shape: Math.random() > 0.3 ? 'rect' : 'star',
        });
      }
    }

    const drawStar = (x, y, r, color, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      const w = viewW();
      const h = viewH();

      particlesRef.current = particlesRef.current.filter((p) => {
        p.phase += 0.03;
        p.rot += p.rotSpeed;

        if (p.isBurst) {
          p.vy += p.gravity;
          p.vx *= 0.99;
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= 0.008;
          if (p.alpha <= 0) return false;
        } else {
          p.x += p.vx + Math.sin(p.phase) * 0.35;
          p.y += p.vy;
          if (mode === 'confetti') {
            if (p.y > h + 20) {
              p.y = -15;
              p.x = Math.random() * w;
            }
          } else if (p.y < -20) {
            p.y = h + 15;
            p.x = Math.random() * w;
          }
        }

        const pulseAlpha = p.isBurst ? p.alpha : p.alpha * (0.6 + 0.4 * Math.sin(p.phase * 1.4));

        if (p.shape === 'rect') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = Math.max(0, pulseAlpha);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
          ctx.restore();
        } else if (p.shape === 'circle') {
          ctx.save();
          ctx.globalAlpha = Math.max(0, pulseAlpha);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          drawStar(p.x, p.y, p.size * 1.35, p.color, Math.max(0, pulseAlpha));
        }
        return true;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [mode, burstKey]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-10 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
