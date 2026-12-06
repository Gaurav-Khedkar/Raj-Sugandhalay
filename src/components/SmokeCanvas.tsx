import React, { useEffect, useRef } from 'react';

interface SmokeWisp {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  growth: number;
  alpha: number;
  maxAlpha: number;
  life: number;
  maxLife: number;
  phase: number;
  frequency: number;
}

interface GoldEmber {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

/**
 * Lightweight HTML5 Canvas renderer for realistic curling incense smoke plumes
 * and slow-drifting golden dust particles. Respects prefers-reduced-motion and
 * pauses cleanly when scrolled out of the viewport.
 */
export function SmokeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    let time = 0;

    const wisps: SmokeWisp[] = [];
    const embers: GoldEmber[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnWisp = (initialProgress = 0): SmokeWisp => {
      const isMobile = width < 768;
      // Anchor plume gently above the burning incense ember area
      const originX = isMobile ? width * 0.56 : width * 0.62;
      const originY = isMobile ? height * 0.44 : height * 0.42;
      const maxLife = 220 + Math.random() * 140;
      const life = initialProgress * maxLife;
      return {
        x: originX + (Math.random() - 0.5) * 26,
        y: originY - life * (0.42 + Math.random() * 0.3),
        vx: (Math.random() - 0.35) * 0.24,
        vy: -(0.4 + Math.random() * 0.35),
        radius: 18 + initialProgress * 58 + Math.random() * 12,
        growth: 0.28 + Math.random() * 0.18,
        alpha: 0,
        maxAlpha: 0.042 + Math.random() * 0.028,
        life,
        maxLife,
        phase: Math.random() * Math.PI * 2,
        frequency: 0.011 + Math.random() * 0.009,
      };
    };

    const spawnEmber = (): GoldEmber => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -(0.1 + Math.random() * 0.22),
      size: 0.9 + Math.random() * 1.5,
      alpha: 0.14 + Math.random() * 0.32,
      phase: Math.random() * Math.PI * 2,
    });

    resize();

    const wispCount = width < 768 ? 16 : 24;
    const emberCount = width < 768 ? 14 : 24;

    for (let i = 0; i < wispCount; i++) {
      wisps.push(spawnWisp(i / wispCount));
    }
    for (let i = 0; i < emberCount; i++) {
      embers.push(spawnEmber());
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw silk elongated incense smoke wisps
      for (let i = 0; i < wisps.length; i++) {
        const w = wisps[i];
        w.life += 1;
        if (w.life >= w.maxLife) {
          wisps[i] = spawnWisp(0);
          continue;
        }

        const progress = w.life / w.maxLife;
        const fadeIn = Math.min(1, progress * 3.8);
        const fadeOut = Math.pow(1 - progress, 1.5);
        w.alpha = w.maxAlpha * fadeIn * fadeOut;

        const curl =
          Math.sin(time * w.frequency + w.phase + progress * 4.5) *
          (0.38 + progress * 0.9);
        w.x += w.vx + curl;
        w.y += w.vy;
        w.radius += w.growth;

        ctx.save();
        ctx.translate(w.x, w.y);
        ctx.rotate(curl * 0.18);
        ctx.scale(0.62, 1.38);

        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, w.radius);
        grad.addColorStop(0, `rgba(240, 224, 194, ${w.alpha})`);
        grad.addColorStop(0.5, `rgba(206, 173, 114, ${w.alpha * 0.48})`);
        grad.addColorStop(1, 'rgba(26, 17, 11, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, w.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw gentle floating golden ambient dust particles
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.x += e.vx + Math.sin(time * 0.015 + e.phase) * 0.12;
        e.y += e.vy;

        if (e.y < -10) {
          e.y = height + 10;
          e.x = Math.random() * width;
        }
        if (e.x < -10) e.x = width + 10;
        if (e.x > width + 10) e.x = -10;

        const twinkle = 0.55 + 0.45 * Math.sin(time * 0.03 + e.phase);
        const currentAlpha = e.alpha * twinkle;

        ctx.fillStyle = `rgba(223, 194, 126, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let lastFrameTime = 0;
    const tick = (now: number) => {
      if (isVisible && !document.hidden && now - lastFrameTime >= 33) {
        lastFrameTime = now;
        time += 1;
        drawFrame();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    if (prefersReduced) {
      drawFrame();
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="incense-smoke-canvas"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
