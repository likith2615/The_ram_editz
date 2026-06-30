import React, { useEffect, useRef } from 'react';

export default function BackgroundCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track mouse coordinates
    const handleMouseMove = (e) => {
      mouseRef.current.tx = e.clientX;
      mouseRef.current.ty = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Setup background elements — increased particle count & alpha
    const particles = [];
    const particleCount = 80;
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.8 + 0.5,
        speedX: (Math.random() - 0.5) * 0.18,
        speedY: (Math.random() - 0.5) * 0.18,
        alpha: Math.random() * 0.55 + 0.15,
      });
    }

    // Shooting stars — increased frequency
    const shootingStars = [];
    const addShootingStar = () => {
      if (shootingStars.length < 3 && Math.random() < 0.008) {
        shootingStars.push({
          x: Math.random() * width * 0.8,
          y: -20,
          len: Math.random() * 80 + 40,
          dx: Math.random() * 4 + 4,
          dy: Math.random() * 4 + 4,
          opacity: 1,
        });
      }
    };

    // Ambient floating blobs — increased opacity
    const blobs = [
      { x: width * 0.2, y: height * 0.3, radius: 280, dx: 0.15, dy: 0.1, color: 'rgba(201, 168, 76, 0.06)' },
      { x: width * 0.8, y: height * 0.7, radius: 320, dx: -0.1, dy: 0.15, color: 'rgba(232, 184, 75, 0.05)' },
      { x: width * 0.5, y: height * 0.15, radius: 200, dx: 0.08, dy: -0.12, color: 'rgba(201, 168, 76, 0.04)' },
    ];

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Lerp mouse coordinates
      mouseRef.current.x += (mouseRef.current.tx - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.ty - mouseRef.current.y) * 0.08;

      // 1. Draw glowing blobs
      blobs.forEach((b) => {
        b.x += b.dx;
        b.y += b.dy;

        if (b.x < -b.radius || b.x > width + b.radius) b.dx *= -1;
        if (b.y < -b.radius || b.y > height + b.radius) b.dy *= -1;

        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
        grad.addColorStop(0, b.color);
        grad.addColorStop(1, 'rgba(8, 8, 8, 0)');
        
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Draw perspective grid — increased visibility
      ctx.strokeStyle = 'rgba(201, 168, 76, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      
      const offsetX = (mouseRef.current.x - width / 2) * 0.03;
      const offsetY = (mouseRef.current.y - height / 2) * 0.03;

      for (let x = offsetX % gridSize; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = offsetY % gridSize; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 3. Draw drifting dust particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 168, 76, ${p.alpha})`;
        ctx.fill();
      });

      // 4. Draw shooting stars
      addShootingStar();
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.x += s.dx;
        s.y += s.dy;
        s.opacity -= 0.015;

        if (s.opacity <= 0 || s.x > width || s.y > height) {
          shootingStars.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.len, s.y - s.len);
        grad.addColorStop(0, `rgba(232, 184, 75, ${s.opacity})`);
        grad.addColorStop(1, 'rgba(232, 184, 75, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.len, s.y - s.len);
        ctx.stroke();
      }

      // 5. Radial Mouse-reactive glow overlay — increased visibility
      const mouseGrad = ctx.createRadialGradient(
        mouseRef.current.x,
        mouseRef.current.y,
        0,
        mouseRef.current.x,
        mouseRef.current.y,
        450
      );
      mouseGrad.addColorStop(0, 'rgba(201, 168, 76, 0.04)');
      mouseGrad.addColorStop(1, 'rgba(8, 8, 8, 0)');

      ctx.fillStyle = mouseGrad;
      ctx.beginPath();
      ctx.arc(mouseRef.current.x, mouseRef.current.y, 450, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-50 bg-transparent pointer-events-none"
    />
  );
}
