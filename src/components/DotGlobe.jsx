import React, { useRef, useEffect } from 'react';

export default function DotGlobe() {
  const canvasRef = useRef(null);
  const rotationRef = useRef({ x: 0.5, y: 0.5 });
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    // Build sphere points
    const points = [];
    const radius = 90;
    const rings = 12;
    const pointsPerRing = 18;

    for (let i = 1; i < rings; i++) {
      const theta = (i * Math.PI) / rings;
      for (let j = 0; j < pointsPerRing; j++) {
        const phi = (j * 2 * Math.PI) / pointsPerRing;
        points.push({
          x: radius * Math.sin(theta) * Math.cos(phi),
          y: radius * Math.cos(theta),
          z: radius * Math.sin(theta) * Math.sin(phi),
          ringIndex: i,
          pointIndex: j
        });
      }
    }

    // Add poles
    points.push({ x: 0, y: radius, z: 0, ringIndex: 0, pointIndex: 0 });
    points.push({ x: 0, y: -radius, z: 0, ringIndex: rings, pointIndex: 0 });

    const resize = () => {
      canvas.width = canvas.parentElement.clientWidth || 240;
      canvas.height = canvas.parentElement.clientHeight || 240;
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Update automatic rotation if not dragging
      if (!isDraggingRef.current) {
        rotationRef.current.y += 0.006;
        rotationRef.current.x += 0.002;
      }

      const cosX = Math.cos(rotationRef.current.x);
      const sinX = Math.sin(rotationRef.current.x);
      const cosY = Math.cos(rotationRef.current.y);
      const sinY = Math.sin(rotationRef.current.y);

      // Rotate and project points
      const projected = points.map(p => {
        // Rotate around Y axis
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.x * sinY + p.z * cosY;

        // Rotate around X axis
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = p.y * sinX + z1 * cosX;

        // Perspective scale
        const scale = 250 / (250 + z2);
        return {
          ...p,
          px: cx + x1 * scale,
          py: cy + y2 * scale,
          pz: z2,
          scale: scale
        };
      });

      // Draw wireframe grid rings
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.05)';
      ctx.lineWidth = 0.5;

      // Connect points in rings
      for (let i = 1; i < rings; i++) {
        ctx.beginPath();
        for (let j = 0; j < pointsPerRing; j++) {
          const idx = (i - 1) * pointsPerRing + j;
          const p = projected[idx];
          if (j === 0) {
            ctx.moveTo(p.px, p.py);
          } else {
            ctx.lineTo(p.px, p.py);
          }
        }
        // Connect back to start of ring
        const startIdx = (i - 1) * pointsPerRing;
        ctx.lineTo(projected[startIdx].px, projected[startIdx].py);
        ctx.stroke();
      }

      // Connect meridians (lines from top to bottom pole)
      const topPole = projected[projected.length - 2];
      const bottomPole = projected[projected.length - 1];

      for (let j = 0; j < pointsPerRing; j++) {
        ctx.beginPath();
        ctx.moveTo(topPole.px, topPole.py);
        for (let i = 1; i < rings; i++) {
          const idx = (i - 1) * pointsPerRing + j;
          ctx.lineTo(projected[idx].px, projected[idx].py);
        }
        ctx.lineTo(bottomPole.px, bottomPole.py);
        ctx.stroke();
      }

      // Draw dots
      projected.forEach(p => {
        // Opacity and color based on depth
        // Dots in front (pz < 0) are brighter red, dots in back (pz > 0) are darker red/gray
        const alpha = Math.max(0.1, 1 - (p.pz + radius) / (2 * radius));
        ctx.fillStyle = `rgba(239, 68, 68, ${alpha})`;
        
        const size = Math.max(0.8, p.scale * 1.5);
        ctx.beginPath();
        ctx.arc(p.px, p.py, size, 0, Math.PI * 2);
        ctx.fill();

        // Extra glowing dots in front
        if (p.pz < -radius * 0.5) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.beginPath();
          ctx.arc(p.px, p.py, size * 0.6, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    // Mouse handlers for dragging
    const handleMouseDown = (e) => {
      isDraggingRef.current = true;
      dragStartRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
      if (!isDraggingRef.current) return;
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      
      rotationRef.current.y += dx * 0.005;
      rotationRef.current.x += dy * 0.005;

      dragStartRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    canvas.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'grab' }}>
      <canvas 
        ref={canvasRef} 
        style={{ display: 'block', maxWidth: '100%', maxHeight: '100%' }}
      />
    </div>
  );
}
