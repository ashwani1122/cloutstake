'use client'; // <--- This is crucial for Next.js

import React, { useEffect, useRef } from 'react';

export default function HeroPage() {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Ensure we are in the browser environment
    if (typeof window === 'undefined') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId :any;

    // Handle Resize
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initialize size

    // --- Configuration ---
    const config = {
      cometFreq: 40, // Higher number = fewer comets
      colors: ['#FF0055', '#00DDFF', '#AA00FF', '#FFCC00'],
      speedBase: 3,
      speedVar: 2,
    };

    let comets = [];
    let particles = [];

    // --- Classes ---
    class Comet {
      constructor() {
        this.x = Math.random() * width;
        this.y = -50;
        this.speed = config.speedBase + Math.random() * config.speedVar;
        this.dx = this.speed * 0.5;
        this.dy = this.speed;
        this.radius = 2 + Math.random() * 2;
        this.color = config.colors[Math.floor(Math.random() * config.colors.length)];
        this.trail = [];
        this.trailLength = 15;
      }

      update() {
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > this.trailLength) this.trail.shift();

        this.x += this.dx;
        this.y += this.dy;

        // Collision with bottom
        if (this.y >= height) {
          createBurst(this.x, height, this.color);
          return false;
        }

        // Out of bounds right
        if (this.x > width + 50) return false;
        return true;
      }

      draw() {
        for (let i = 0; i < this.trail.length; i++) {
          const point = this.trail[i];
          const alpha = i / this.trail.length;
          ctx.globalAlpha = alpha;
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(point.x, point.y, this.radius * alpha, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    class Particle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;
        this.dx = Math.cos(angle) * speed;
        this.dy = Math.sin(angle) * speed - 2;
        this.life = 1.0;
        this.decay = Math.random() * 0.03 + 0.01;
      }

      update() {
        this.x += this.dx;
        this.y += this.dy;
        this.dy += 0.1;
        this.life -= this.decay;
        return this.life > 0;
      }

      draw() {
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    function createBurst(x, y, color) {
      for (let i = 0; i < 12; i++) {
        particles.push(new Particle(x, y, color));
      }
    }

    // --- Animation Loop ---
    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      if (frame % config.cometFreq === 0) {
        comets.push(new Comet());
      }

      for (let i = comets.length - 1; i >= 0; i--) {
        if (!comets[i].update()) comets.splice(i, 1);
        else comets[i].draw();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        if (!particles[i].update()) particles.splice(i, 1);
        else particles[i].draw();
      }

      frame++;
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative flex pt-20 justify-center w-full h-screen overflow-hidden">
      {/* Canvas Layer */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
      />

      {/* Content Layer */}
      <div className="relative z-10 flex flex-col items-center w-[90%] md:w-[55%]">
        <div className="text-4xl md:text-6xl font-bold flex py-4 px-4 text-center justify-center">
          Post And Tweet on your favorite social media app and earn money
        </div>
        <p className="text-lg md:text-xl px-4 text-center justify-center w-full p-6 md:p-10">
          Now you can earn by your post and tweet by just betting the number of views or likes it gets in a given time
        </p>
      </div>
    </div>
  );
}