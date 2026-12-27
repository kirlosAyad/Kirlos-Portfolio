import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isGold: boolean;
  alpha: number;
}

export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const createParticles = (): Particle[] => {
      const count = width < 640 ? 22 : width < 1024 ? 34 : 48;
      const list: Particle[] = [];
      for (let i = 0; i < count; i += 1) {
        const isGold = i % 3 === 0;
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          radius: isGold ? Math.random() * 1.3 + 1.1 : Math.random() * 1.1 + 0.8,
          isGold,
          alpha: isGold ? 0.45 + Math.random() * 0.3 : 0.22 + Math.random() * 0.2,
        });
      }
      return list;
    };

    let particles: Particle[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles();
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const maxDistance = width < 640 ? 115 : 155;
      const pointerRadius = 190;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;
        }

        // Draw links between nearby particles
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const strength = 1 - dist / maxDistance;
            const goldLink = p.isGold || q.isGold;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = goldLink
              ? `rgba(217, 169, 89, ${(strength * 0.16).toFixed(3)})`
              : `rgba(148, 163, 184, ${(strength * 0.09).toFixed(3)})`;
            ctx.lineWidth = goldLink ? 0.85 : 0.65;
            ctx.stroke();
          }
        }

        // Pointer proximity filaments
        if (pointer.active) {
          const pdx = p.x - pointer.x;
          const pdy = p.y - pointer.y;
          const pDist = Math.hypot(pdx, pdy);
          if (pDist < pointerRadius) {
            const pStrength = 1 - pDist / pointerRadius;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(229, 185, 102, ${(pStrength * 0.22).toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isGold
          ? `rgba(229, 185, 102, ${p.alpha.toFixed(2)})`
          : `rgba(182, 192, 208, ${p.alpha.toFixed(2)})`;
        ctx.fill();
      }
    };

    const tick = () => {
      if (!document.hidden && !prefersReducedMotion) {
        drawFrame(true);
      }
      animationFrameId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        drawFrame(false);
      }
    };

    resize();
    drawFrame(false);

    if (!prefersReducedMotion) {
      animationFrameId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('mouseleave', handlePointerLeave, { passive: true });
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseleave', handlePointerLeave);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle top ambient gold glow */}
      <div
        className="absolute -top-48 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full opacity-30 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(217,169,89,0.22) 0%, rgba(184,136,59,0.06) 45%, transparent 72%)',
        }}
      />
      {/* Bottom ambient charcoal-gold depth */}
      <div
        className="absolute -bottom-56 right-[-10%] h-[520px] w-[520px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(217,169,89,0.18) 0%, transparent 70%)',
        }}
      />
      {/* Faint architectural grid overlay */}
      <div className="bg-architectural-grid absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_88%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
