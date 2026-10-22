import React, { useEffect, useRef } from 'react';

/**
 * Lightweight floating particle canvas for soft dreamy hearts & golden sparkles.
 * Automatically respects prefers-reduced-motion and throttles on low-end screens.
 */
export default function HeartParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Respect user motion preferences
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle types: hearts, sparkles, stars
    const particleCount = Math.min(Math.floor(window.innerWidth / 40), 30);
    const particles = [];

    const colors = [
      'rgba(255, 182, 193, ', // light pink
      'rgba(244, 114, 182, ', // rose
      'rgba(216, 180, 254, ', // lavender
      'rgba(253, 224, 71, ',  // gold
      'rgba(254, 215, 170, '  // peach
    ];

    class Particle {
      constructor() {
        this.reset();
        this.y = Math.random() * height; // initial spread
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + 20;
        this.size = Math.random() * 12 + 8;
        this.speedY = Math.random() * 0.7 + 0.3;
        this.speedX = Math.sin(Math.random() * Math.PI * 2) * 0.4;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = Math.random() * 0.4 + 0.2;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.02;
        this.type = Math.random() > 0.4 ? 'heart' : 'sparkle';
      }

      update() {
        this.y -= this.speedY;
        this.x += this.speedX + Math.sin(this.y * 0.01) * 0.3;
        this.rotation += this.rotSpeed;

        if (this.y < -30 || this.x < -30 || this.x > width + 30) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = `${this.color}${this.opacity})`;

        if (this.type === 'heart') {
          // Draw mini heart path
          const s = this.size / 16;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-4 * s, -6 * s, -10 * s, -2 * s, -10 * s, 4 * s);
          ctx.bezierCurveTo(-10 * s, 8 * s, -4 * s, 12 * s, 0, 16 * s);
          ctx.bezierCurveTo(4 * s, 12 * s, 10 * s, 8 * s, 10 * s, 4 * s);
          ctx.bezierCurveTo(10 * s, -2 * s, 4 * s, -6 * s, 0, 0);
          ctx.fill();
        } else {
          // 4-point sparkle star
          const s = this.size * 0.5;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(0, 0, s, 0);
          ctx.quadraticCurveTo(0, 0, 0, s);
          ctx.quadraticCurveTo(0, 0, -s, 0);
          ctx.quadraticCurveTo(0, 0, 0, -s);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
        opacity: 0.8
      }}
      aria-hidden="true"
    />
  );
}
