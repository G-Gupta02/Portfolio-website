import React, { useRef, useEffect } from 'react';

/**
 * AnimatedBackground — renders a full-viewport canvas behind all content.
 * Draws floating dot particles and a subtle grid that pulses,
 * inspired by Nothing OS wallpapers and widget aesthetics.
 */
export default function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];
    const PARTICLE_COUNT = 60;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Seed particles
    const initParticles = () => {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          radius: Math.random() * 1.2 + 0.4,
          alpha: Math.random() * 0.3 + 0.05,
          pulseSpeed: Math.random() * 0.008 + 0.003,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
    };
    initParticles();

    let time = 0;

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw subtle grid (very faint, pulsing)
      const gridAlpha = 0.015 + Math.sin(time * 0.005) * 0.005;
      ctx.strokeStyle = `rgba(255, 42, 42, ${gridAlpha})`;
      ctx.lineWidth = 0.5;
      const gridSize = 80;

      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw + marks at grid intersections (Nothing-style)
      ctx.font = '6px "Space Mono"';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let x = gridSize; x < canvas.width; x += gridSize * 2) {
        for (let y = gridSize; y < canvas.height; y += gridSize * 2) {
          const crossAlpha = 0.04 + Math.sin(time * 0.003 + x * 0.01 + y * 0.01) * 0.02;
          ctx.fillStyle = `rgba(255, 42, 42, ${crossAlpha})`;
          ctx.fillText('+', x, y);
        }
      }

      // Draw & animate particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Pulsing alpha
        const pulseAlpha = p.alpha + Math.sin(time * p.pulseSpeed + p.pulseOffset) * 0.08;
        const clampedAlpha = Math.max(0.02, Math.min(0.4, pulseAlpha));

        // Draw glow
        ctx.fillStyle = `rgba(255, 42, 42, ${clampedAlpha * 0.3})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
        ctx.fill();

        // Draw core dot
        ctx.fillStyle = `rgba(255, 42, 42, ${clampedAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw connection lines between nearby particles
      ctx.lineWidth = 0.3;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const lineAlpha = (1 - dist / 120) * 0.06;
            ctx.strokeStyle = `rgba(255, 42, 42, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
