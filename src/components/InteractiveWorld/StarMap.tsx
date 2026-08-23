import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { LOCATION_NODES } from './WorldCanvas';

const MAP_BOUND = 1100;

// Each node gets a unique glyph, display label, description and color
const NODE_META: Record<string, { glyph: string; displayLabel: string; sub: string; color: string }> = {
  home:       { glyph: '◈', displayLabel: 'HOME',                 sub: 'Central Reactor',              color: '#00FF66' },
  about:      { glyph: '◉', displayLabel: 'ABOUT SYSTEM',         sub: 'Developer Profile',            color: '#00FF66' },
  education:  { glyph: '✦', displayLabel: 'EDUCATION',            sub: 'Education Milestones',         color: '#00cc52' },
  skills:     { glyph: '⬡', displayLabel: 'SKILLS SYSTEM',        sub: 'Technology Constellation',     color: '#00FF66' },
  experience: { glyph: '▣', displayLabel: 'EXPERIENCE STATION',   sub: 'Professional Journey',         color: '#00cc52' },
  works:      { glyph: '◇', displayLabel: 'PROJECT SYSTEM',       sub: 'Projects',                     color: '#00FF66' },
  contact:    { glyph: '⊕', displayLabel: 'COMMUNICATION BEACON', sub: 'Incoming Transmission',         color: '#00FF66' },
};

interface StarMapProps {
  playerPosRef: React.RefObject<{ x: number; y: number; angle: number }>;
  proximityNodeId: string | null;
  visitedNodes: Set<string>;
  courseNodeId: string | null;
  onClose: () => void;
  onSetCourse: (nodeId: string) => void;
  isMobile: boolean;
}

export const StarMap: React.FC<StarMapProps> = ({
  playerPosRef,
  proximityNodeId,
  visitedNodes,
  courseNodeId,
  onClose,
  onSetCourse,
  isMobile,
}) => {
  const canvasRef     = useRef<HTMLCanvasElement | null>(null);
  const animRef       = useRef<number>(0);
  const timeRef       = useRef(0);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>(courseNodeId);

  // Sync external course to internal selected
  useEffect(() => {
    setSelectedNode(courseNodeId);
  }, [courseNodeId]);

  // M/ESC close handled globally by InteractiveWorld — no local handler needed

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      canvas.width  = canvas.offsetWidth  * dpr;
      canvas.height = canvas.offsetHeight * dpr;
    };
    resize();

    const draw = () => {
      timeRef.current += 0.025;
      const t  = timeRef.current;
      const W  = canvas.width;
      const H  = canvas.height;
      const cx = W / 2;
      const cy = H / 2;

      ctx.clearRect(0, 0, W, H);

      // ── Background starfield ──
      const seed = 42;
      for (let i = 0; i < 200; i++) {
        const sx = ((Math.sin(seed + i * 7.39) * 0.5 + 0.5) * W);
        const sy = ((Math.cos(seed + i * 3.17) * 0.5 + 0.5) * H);
        const sa = 0.1 + Math.abs(Math.sin(i * 1.37 + t * 0.5)) * 0.3;
        const sr = Math.abs(Math.sin(i * 0.97)) * 1.5 * dpr + 0.3 * dpr;
        ctx.fillStyle = `rgba(0, 255, 102, ${sa})`;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }

      // ── Coordinate grid ──
      ctx.strokeStyle = 'rgba(0, 255, 102, 0.04)';
      ctx.lineWidth   = dpr;
      const gridStep  = Math.min(W, H) / 10;
      for (let gx = 0; gx <= W; gx += gridStep) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
      }
      for (let gy = 0; gy <= H; gy += gridStep) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      }

      // ── Crosshair at centre ──
      ctx.strokeStyle = 'rgba(0, 255, 102, 0.08)';
      ctx.lineWidth   = dpr;
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();

      // ── Subtle horizontal scan line ──
      const scanY = (t * 40) % H;
      const scanGrad = ctx.createLinearGradient(0, scanY - 20 * dpr, 0, scanY + 20 * dpr);
      scanGrad.addColorStop(0, 'rgba(0, 255, 102, 0)');
      scanGrad.addColorStop(0.5, 'rgba(0, 255, 102, 0.03)');
      scanGrad.addColorStop(1, 'rgba(0, 255, 102, 0)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 20 * dpr, W, 40 * dpr);

      // Scale: fit MAP_BOUND into canvas with some margin
      const mapSize = Math.min(W, H) * 0.82;
      const scale   = mapSize / (MAP_BOUND * 2);

      const toScreen = (wx: number, wy: number) => ({
        x: cx + wx * scale,
        y: cy + wy * scale,
      });

      // ── Draw path connections ──
      const PATHS = [
        ['home','about'],['home','skills'],['home','experience'],
        ['home','contact'],['about','education'],['experience','works'],['works','contact'],
      ];

      PATHS.forEach(([a, b]) => {
        const na = LOCATION_NODES.find(n => n.id === a);
        const nb = LOCATION_NODES.find(n => n.id === b);
        if (!na || !nb) return;
        const pa = toScreen(na.x, na.y);
        const pb = toScreen(nb.x, nb.y);

        const isActive =
          (selectedNode === a || selectedNode === b) ||
          (visitedNodes.has(a) && visitedNodes.has(b));

        ctx.strokeStyle = isActive
          ? 'rgba(0, 255, 102, 0.28)'
          : 'rgba(0, 255, 102, 0.09)';
        ctx.lineWidth   = (isActive ? 1.5 : 1) * dpr;
        ctx.setLineDash(isActive ? [] : [4 * dpr, 4 * dpr]);
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // ── Draw course line (player → selected) ──
      if (selectedNode) {
        const destNode = LOCATION_NODES.find(n => n.id === selectedNode);
        const px = playerPosRef.current?.x ?? 0;
        const py = playerPosRef.current?.y ?? 0;
        if (destNode) {
          const pp = toScreen(px, py);
          const dp = toScreen(destNode.x, destNode.y);

          // animated dashed line
          const dashOffset = (t * 12) % 20;
          ctx.save();
          ctx.strokeStyle = 'rgba(0, 255, 102, 0.5)';
          ctx.lineWidth   = 1.5 * dpr;
          ctx.setLineDash([8 * dpr, 6 * dpr]);
          ctx.lineDashOffset = -dashOffset * dpr;
          ctx.shadowBlur  = 6;
          ctx.shadowColor = 'rgba(0, 255, 102, 0.6)';
          ctx.beginPath();
          ctx.moveTo(pp.x, pp.y);
          ctx.lineTo(dp.x, dp.y);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.shadowBlur = 0;
          ctx.restore();
        }
      }

      // ── Draw destination markers ──
      LOCATION_NODES.forEach(node => {
        const pos      = toScreen(node.x, node.y);
        const meta     = NODE_META[node.id] ?? { glyph: '·', sub: '', color: '#00FF66' };
        const isHome   = node.id === 'home';
        const isHover  = hoveredNode === node.id;
        const isSel    = selectedNode === node.id;
        const isVisit  = visitedNodes.has(node.id);
        const isProx   = proximityNodeId === node.id;

        const baseSize = isHome ? 20 : 14;
        const dotR     = (isHover || isSel ? baseSize * 1.3 : baseSize) * dpr;

        // Outer glow ring
        if (isSel || isProx) {
          const pulseR = dotR + Math.sin(t * 3) * 4 * dpr;
          ctx.strokeStyle = isSel
            ? `rgba(0, 255, 102, ${0.5 + Math.sin(t * 2) * 0.2})`
            : 'rgba(0, 255, 102, 0.4)';
          ctx.lineWidth   = 1.5 * dpr;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, pulseR, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Discovery haze (unvisited non-home)
        if (!isVisit && !isHome) {
          ctx.fillStyle = 'rgba(0, 30, 12, 0.6)';
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, dotR + 4 * dpr, 0, Math.PI * 2);
          ctx.fill();
        }

        // Main circle fill
        const alpha = isVisit || isHome ? 1 : (isHover ? 0.7 : 0.4);
        ctx.fillStyle   = `rgba(0, 255, 102, ${isHome ? 0.9 : alpha * 0.25})`;
        ctx.strokeStyle = `rgba(0, 255, 102, ${isHome ? 1 : alpha})`;
        ctx.lineWidth   = (isHome ? 2 : 1.5) * dpr;
        ctx.shadowBlur  = isSel || isHover ? 20 * dpr : (isProx ? 14 * dpr : 6 * dpr);
        ctx.shadowColor = '#00FF66';
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, dotR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Home gets extra rotating ring
        if (isHome) {
          ctx.save();
          ctx.translate(pos.x, pos.y);
          ctx.rotate(t * 0.5);
          ctx.strokeStyle = 'rgba(0, 255, 102, 0.4)';
          ctx.lineWidth   = dpr;
          ctx.beginPath();
          ctx.arc(0, 0, dotR + 8 * dpr, 0, Math.PI * 1.5);
          ctx.stroke();
          ctx.restore();
        }

        // Subtle orbital ring for non-home destinations (celestial feel)
        if (!isHome && (isVisit || isHover || isSel)) {
          ctx.save();
          ctx.translate(pos.x, pos.y);
          ctx.rotate(t * 0.15 + (node.x * 0.001));
          ctx.strokeStyle = `rgba(0, 255, 102, ${isSel ? 0.25 : 0.12})`;
          ctx.lineWidth   = 0.7 * dpr;
          ctx.setLineDash([3 * dpr, 4 * dpr]);
          ctx.beginPath();
          ctx.ellipse(0, 0, dotR + 10 * dpr, dotR * 0.4 + 3 * dpr, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        // Glyph inside circle
        ctx.fillStyle = isHome ? '#000' : (isVisit || isHover ? '#fff' : 'rgba(0,255,102,0.6)');
        ctx.font      = `${Math.round((isHome ? 11 : 9) * dpr)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(meta.glyph, pos.x, pos.y);

        // Node label above (use displayLabel for user-facing text)
        const displayLabel = meta.displayLabel ?? node.label;
        const labelAlpha = isHover || isSel || isVisit || isHome ? 1 : 0.45;
        ctx.fillStyle = `rgba(${isHover || isSel ? '255,255,255' : '100,220,150'}, ${labelAlpha})`;
        ctx.font      = `bold ${Math.round(9 * dpr)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        ctx.fillText(displayLabel, pos.x, pos.y - dotR - 6 * dpr);

        // Sub-label (description)
        if (isHover || isSel) {
          ctx.fillStyle = `rgba(0, 200, 100, 0.7)`;
          ctx.font      = `${Math.round(7.5 * dpr)}px monospace`;
          ctx.fillText(meta.sub, pos.x, pos.y - dotR - 16 * dpr);
        }
      });

      // ── Player marker ──
      const px    = playerPosRef.current?.x     ?? 0;
      const py    = playerPosRef.current?.y     ?? 0;
      const pAngle= playerPosRef.current?.angle ?? 0;
      const pp    = toScreen(px, py);

      // Halo
      const haloR = 9 * dpr + Math.sin(t * 2) * 2 * dpr;
      ctx.strokeStyle = 'rgba(0, 255, 102, 0.4)';
      ctx.lineWidth   = dpr;
      ctx.beginPath();
      ctx.arc(pp.x, pp.y, haloR, 0, Math.PI * 2);
      ctx.stroke();

      // Directional arrow
      ctx.save();
      ctx.translate(pp.x, pp.y);
      ctx.rotate(pAngle);
      ctx.fillStyle   = '#00FF66';
      ctx.strokeStyle = '#000';
      ctx.lineWidth   = dpr;
      ctx.shadowBlur  = 12 * dpr;
      ctx.shadowColor = '#00FF66';
      ctx.beginPath();
      ctx.moveTo(7 * dpr,  0);
      ctx.lineTo(-4 * dpr,  4 * dpr);
      ctx.lineTo(-4 * dpr, -4 * dpr);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.restore();

      // YOU label
      ctx.fillStyle    = '#00FF66';
      ctx.font         = `bold ${Math.round(7.5 * dpr)}px monospace`;
      ctx.textAlign    = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText('YOU', pp.x, pp.y - 14 * dpr);

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [playerPosRef, proximityNodeId, visitedNodes, courseNodeId, hoveredNode, selectedNode]);

  // Mouse hover detection on canvas
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect   = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const W = rect.width;
    const H = rect.height;
    const cx = W / 2;
    const cy = H / 2;
    const scale = (Math.min(W, H) * 0.82) / (MAP_BOUND * 2);

    let found: string | null = null;
    LOCATION_NODES.forEach(node => {
      const nx = cx + node.x * scale;
      const ny = cy + node.y * scale;
      const d  = Math.sqrt((mouseX - nx) ** 2 + (mouseY - ny) ** 2);
      if (d < 24) found = node.id;
    });
    setHoveredNode(found);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect   = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const W = rect.width;
    const H = rect.height;
    const cx = W / 2;
    const cy = H / 2;
    const scale = (Math.min(W, H) * 0.82) / (MAP_BOUND * 2);

    let clicked: string | null = null;
    LOCATION_NODES.forEach(node => {
      const nx = cx + node.x * scale;
      const ny = cy + node.y * scale;
      const d  = Math.sqrt((mouseX - nx) ** 2 + (mouseY - ny) ** 2);
      if (d < 28) clicked = node.id;
    });

    if (clicked) {
      setSelectedNode(clicked === selectedNode ? null : clicked);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 600,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        animation: 'starmap-in 0.35s cubic-bezier(0.4,0,0.2,1)',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(3, 7, 4, 0.92)',
          backdropFilter: 'blur(16px)',
        }}
      />

      {/* Map Panel */}
      <div
        style={{
          position: 'relative',
          zIndex: 601,
          width:  isMobile ? '95vw'   : 'min(820px, 88vw)',
          height: isMobile ? '90vh'   : 'min(620px, 85vh)',
          display: 'flex',
          flexDirection: 'column',
          background: 'rgba(3, 10, 6, 0.96)',
          border: '1px solid rgba(0, 255, 102, 0.25)',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '0 0 60px rgba(0, 255, 102, 0.06), inset 0 0 40px rgba(0, 255, 102, 0.02)',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '14px 20px',
            borderBottom: '1px solid rgba(0, 255, 102, 0.12)',
            flexShrink: 0,
          }}
        >
          <div>
            <p style={{ fontFamily: 'monospace', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--text-muted)', marginBottom: '2px' }}>
              // STELLAR_NAVIGATION_SYSTEM
            </p>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, letterSpacing: '0.12em', color: '#fff' }}>
              VISHNU<span style={{ color: 'var(--accent-color)' }}>.DEV</span> — STAR MAP
            </h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {selectedNode && (
              <button
                onClick={() => {
                  if (selectedNode) {
                    onSetCourse(selectedNode);
                    onClose();
                  }
                }}
                className="clickable"
                style={{
                  background: 'var(--accent-color)',
                  color: '#000',
                  border: 'none',
                  padding: '7px 16px',
                  borderRadius: '6px',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                ▶ SET COURSE: {NODE_META[selectedNode!]?.displayLabel ?? LOCATION_NODES.find(n => n.id === selectedNode)?.label}
              </button>
            )}
            <button
              onClick={onClose}
              className="clickable"
              style={{
                background: 'rgba(0, 255, 102, 0.05)',
                border: '1px solid rgba(0, 255, 102, 0.2)',
                color: 'var(--text-secondary)',
                padding: '7px 14px',
                borderRadius: '6px',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <X size={13} /> CLOSE  {!isMobile && '(M / ESC)'}
            </button>
          </div>
        </div>

        {/* Canvas map area */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <canvas
            ref={canvasRef}
            style={{ width: '100%', height: '100%', cursor: hoveredNode ? 'pointer' : 'crosshair' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoveredNode(null)}
            onClick={handleCanvasClick}
          />
        </div>

        {/* Bottom legend */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 20px',
            borderTop: '1px solid rgba(0, 255, 102, 0.08)',
            flexShrink: 0,
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            {[
              { color: '#00FF66', label: 'Visited', opacity: '0.9' },
              { color: '#00FF66', label: 'Undiscovered', opacity: '0.35' },
              { color: '#00FF66', label: 'Current Position', opacity: '1' },
            ].map(({ color, label, opacity }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: color, opacity, boxShadow: `0 0 6px ${color}` }} />
                <span style={{ fontFamily: 'monospace', fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>{label}</span>
              </div>
            ))}
          </div>
          <span style={{ fontFamily: 'monospace', fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
            CLICK DESTINATION → SET COURSE
          </span>
        </div>
      </div>

      <style>{`
        @keyframes starmap-in {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};
