import { useEffect, useRef } from 'react';

const TECH_GLYPHS = ['</>', '{ }', 'API', 'AI', 'Spring', 'MERN', '01', 'JWT', 'REST'];

export default function TechBackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = null;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999 };

    const particles = [];
    const glyphs = [];

    const initScene = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.length = 0;
      const count = Math.min(64, Math.max(28, Math.floor((width * height) / 21000)));
      for (let i = 0; i < count; i++) {
        const isGold = i % 5 === 0;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          r: isGold ? 2.4 : 1.9 + Math.random() * 1.4,
          isGold,
          pulse: Math.random() * Math.PI * 2,
        });
      }

      glyphs.length = 0;
      const glyphCount = width < 640 ? 7 : 12;
      for (let i = 0; i < glyphCount; i++) {
        glyphs.push({
          text: TECH_GLYPHS[i % TECH_GLYPHS.length],
          x: Math.random() * width,
          y: Math.random() * height,
          vy: -0.18 - Math.random() * 0.22,
          vx: (Math.random() - 0.5) * 0.14,
          alpha: 0.12 + Math.random() * 0.14,
          size: width < 640 ? 10 : 12,
        });
      }
    };

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    let t = 0;
    const render = () => {
      t += 0.012;
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural blueprint grid lines
      const gridStep = 68;
      ctx.strokeStyle = 'rgba(124, 58, 237, 0.045)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = (t * 8) % gridStep; x < width; x += gridStep) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = (t * 6) % gridStep; y < height; y += gridStep) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Floating tech glyphs
      ctx.font = '500 11px "JetBrains Mono", monospace';
      for (const g of glyphs) {
        g.x += g.vx;
        g.y += g.vy;
        if (g.y < -20) {
          g.y = height + 20;
          g.x = Math.random() * width;
        }
        if (g.x < -40) g.x = width + 30;
        if (g.x > width + 40) g.x = -30;

        ctx.fillStyle = `rgba(109, 40, 217, ${g.alpha})`;
        ctx.fillText(g.text, g.x, g.y);
      }

      // Constellation particles & links
      const linkDist = width < 640 ? 105 : 145;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += 0.04;

        // Subtle magnetic pull toward cursor
        const dxM = mouse.x - p.x;
        const dyM = mouse.y - p.y;
        const distM = Math.hypot(dxM, dyM);
        if (distM < 170 && distM > 1) {
          p.x += (dxM / distM) * 0.45;
          p.y += (dyM / distM) * 0.45;
        }

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * 0.24;
            ctx.strokeStyle =
              p.isGold || q.isGold
                ? `rgba(201, 162, 77, ${alpha * 1.15})`
                : `rgba(124, 58, 237, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        const glowR = p.r + Math.sin(p.pulse) * 0.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1.2, glowR), 0, Math.PI * 2);
        ctx.fillStyle = p.isGold
          ? 'rgba(201, 162, 77, 0.72)'
          : 'rgba(124, 58, 237, 0.56)';
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    initScene();
    render();

    window.addEventListener('resize', initScene);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseleave', handleLeave);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', initScene);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="tech-bg-canvas"
      aria-hidden="true"
    />
  );
}
