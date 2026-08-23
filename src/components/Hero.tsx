import React, { useEffect, useRef } from 'react';
import { ArrowRight, MessageSquare, Terminal, Compass } from 'lucide-react';

export interface HeroProps {
  onEnterWorld: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onEnterWorld }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Canvas Orb animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = 450);
    let height = (canvas.height = 450);

    const particles: {
      angle: number;
      speed: number;
      radiusX: number;
      radiusY: number;
      size: number;
      orbitSpeed: number;
      color: string;
      z: number;
    }[] = [];

    // Initialize orbital particles
    for (let i = 0; i < 40; i++) {
      particles.push({
        angle: Math.random() * Math.PI * 2,
        speed: 0.005 + Math.random() * 0.015,
        radiusX: 80 + Math.random() * 110,
        radiusY: 30 + Math.random() * 60, // Gives a 3D tilted ellipse look
        size: Math.random() * 2 + 1,
        orbitSpeed: 0.002 + Math.random() * 0.005,
        color: i % 3 === 0 ? 'rgba(0, 255, 102, 0.9)' : 'rgba(0, 255, 102, 0.45)',
        z: Math.random() * 2 - 1, // Depth layer
      });
    }

    const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.targetX = width / 2;
      mouse.targetY = height / 2;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const drawOrb = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse coordinate tracking
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      const cx = width / 2;
      const cy = height / 2;

      // Draw glowing central AI core
      const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 60);
      coreGlow.addColorStop(0, 'rgba(0, 255, 102, 0.2)');
      coreGlow.addColorStop(0.3, 'rgba(0, 255, 102, 0.05)');
      coreGlow.addColorStop(1, 'rgba(0, 255, 102, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, 80, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(0, 255, 102, 0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 35, 0, Math.PI * 2);
      ctx.stroke();

      // Render orbiting particles
      // Sort by depth (z) to simulate real 3D overlap
      particles.sort((a, b) => a.z - b.z);

      particles.forEach((p, idx) => {
        p.angle += p.speed;
        
        // Tilt orbits depending on index to create a spherical shell
        const tilt = (idx * Math.PI) / particles.length;
        const cosTilt = Math.cos(tilt);
        const sinTilt = Math.sin(tilt);

        // Parametric coordinates of standard ellipse
        const rawX = Math.cos(p.angle) * p.radiusX;
        const rawY = Math.sin(p.angle) * p.radiusY;

        // Apply tilt rotation
        const x = cx + (rawX * cosTilt - rawY * sinTilt) + (mouse.x - cx) * 0.15;
        const y = cy + (rawX * sinTilt + rawY * cosTilt) + (mouse.y - cy) * 0.15;

        // Calculate depth scaling
        const scale = 1 + Math.sin(p.angle) * 0.3;
        const size = p.size * scale;
        
        // Particle glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(0, 255, 102, 0.8)';

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();

        // Reset shadow
        ctx.shadowBlur = 0;

        // Draw connections to nearby particles
        particles.forEach((other, otherIdx) => {
          if (idx === otherIdx) return;
          const otherTilt = (otherIdx * Math.PI) / particles.length;
          const otherCosTilt = Math.cos(otherTilt);
          const otherSinTilt = Math.sin(otherTilt);
          const otherRawX = Math.cos(other.angle) * other.radiusX;
          const otherRawY = Math.sin(other.angle) * other.radiusY;
          const ox = cx + (otherRawX * otherCosTilt - otherRawY * otherSinTilt) + (mouse.x - cx) * 0.15;
          const oy = cy + (otherRawX * otherSinTilt + otherRawY * otherCosTilt) + (mouse.y - cy) * 0.15;

          const dx = x - ox;
          const dy = y - oy;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 60) {
            ctx.strokeStyle = `rgba(0, 255, 102, ${(1 - dist / 60) * 0.15})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(ox, oy);
            ctx.stroke();
          }
        });
      });

      animationFrameId = requestAnimationFrame(drawOrb);
    };

    drawOrb();

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const scrollToWorks = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('works');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Radial Glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '10%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(0, 255, 102, 0.05) 0%, rgba(0, 0, 0, 0) 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />

      <div
        className="container hero-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '40px',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Left Side: Typography */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
          }}
        >
          {/* Greeting pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: '50px',
              background: 'rgba(0, 255, 102, 0.06)',
              border: '1px solid rgba(0, 255, 102, 0.2)',
              fontSize: '0.9rem',
              fontWeight: 500,
              color: 'var(--accent-color)',
              marginBottom: '24px',
              boxShadow: '0 0 15px rgba(0, 255, 102, 0.05)',
            }}
          >
            <Terminal size={14} /> Hi! I'm Vishnu
          </div>

          <h1
            style={{
              fontSize: 'clamp(3rem, 5vw, 4.8rem)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.04em',
              marginBottom: '20px',
              textAlign: 'left',
            }}
          >
            Software <br /> Developer & <br />
            <span className="text-accent">AI Enthusiast</span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
              color: 'var(--text-secondary)',
              maxWidth: '560px',
              textAlign: 'left',
              lineHeight: 1.6,
              marginBottom: '36px',
            }}
          >
            I design and build practical mobile applications, APIs, and AI-powered solutions. Eager to solve real-world problems through clean architecture and intelligent engineering.
          </p>

          <div
            style={{
              display: 'flex',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <a href="#works" onClick={scrollToWorks} className="btn-primary">
              View My Work <ArrowRight size={18} />
            </a>
            <button
              onClick={onEnterWorld}
              className="btn-secondary clickable btn-world-glow"
              style={{
                borderColor: 'var(--accent-color)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              Enter My World <Compass size={18} className="text-accent" />
            </button>
            <a href="#contact" onClick={scrollToContact} className="btn-secondary">
              Contact Me <MessageSquare size={18} />
            </a>
          </div>
        </div>

        {/* Right Side: Interactive AI Orb Canvas */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
          }}
          className="hero-visual"
        >
          {/* Outer glow ring background */}
          <div
            style={{
              position: 'absolute',
              width: '320px',
              height: '320px',
              borderRadius: '50%',
              border: '1px dashed rgba(0, 255, 102, 0.06)',
              animation: 'spin 40s linear infinite',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              width: '240px',
              height: '240px',
              borderRadius: '50%',
              border: '1px solid rgba(0, 255, 102, 0.03)',
              animation: 'spin-reverse 20s linear infinite',
              pointerEvents: 'none',
            }}
          />
          
          <canvas
            ref={canvasRef}
            style={{
              maxWidth: '100%',
              height: 'auto',
              cursor: 'crosshair',
              filter: 'drop-shadow(0 0 20px rgba(0, 255, 102, 0.1))',
            }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
            gap: 20px !important;
          }
          .hero-grid > div {
            align-items: center !important;
            text-align: center !important;
          }
          .hero-grid h1 {
            text-align: center !important;
          }
          .hero-grid p {
            text-align: center !important;
            margin-left: auto;
            margin-right: auto;
          }
          .hero-visual {
            margin-top: 20px;
          }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
      `}</style>
    </section>
  );
};
