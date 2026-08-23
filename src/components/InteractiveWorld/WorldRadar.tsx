import React, { useEffect, useRef, useCallback } from 'react';
import { LOCATION_NODES } from './WorldCanvas';

// World bounds (must match WorldCanvas)
const MAP_BOUND = 1100;

// Radar visual config
const RADAR_SIZE = 160;      // px diameter of the radar circle
const RADAR_PADDING = 12;    // inner padding before edge ring

// Marker glyphs per location
const NODE_GLYPH: Record<string, string> = {
  home:       '◈',
  about:      '◉',
  education:  '✦',
  skills:     '⬡',
  experience: '▣',
  works:      '◇',
  contact:    '⊕',
};

// Display labels — internal IDs stay the same, only visuals change
const NODE_DISPLAY_LABEL: Record<string, string> = {
  works: 'PROJECT SYSTEM',
  about: 'ABOUT SYSTEM',
  skills: 'SKILLS SYSTEM',
  experience: 'EXPERIENCE STATION',
  education: 'EDUCATION',
  contact: 'COMMUNICATION BEACON',
};

interface WorldRadarProps {
  /** A ref updated every frame by WorldCanvas with the player's world coords */
  playerPosRef: React.RefObject<{ x: number; y: number; angle: number }>;
  proximityNodeId: string | null;
  visitedNodes: Set<string>;
  courseNodeId: string | null;
  onSelectDestination: (nodeId: string) => void;
  onOpenStarMap: () => void;
  isMobile: boolean;
}

export const WorldRadar: React.FC<WorldRadarProps> = ({
  playerPosRef,
  proximityNodeId,
  visitedNodes,
  courseNodeId,
  onSelectDestination,
  onOpenStarMap,
  isMobile,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef    = useRef<number>(0);
  const pulseRef   = useRef(0);

  // Convert a world coordinate to radar canvas coordinate
  const worldToRadar = useCallback(
    (wx: number, wy: number, cx: number, cy: number, r: number) => {
      const scale = (r - RADAR_PADDING) / MAP_BOUND;
      return {
        x: cx + wx * scale,
        y: cy + wy * scale,
      };
    },
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = RADAR_SIZE * (window.devicePixelRatio || 1);
    canvas.width  = size;
    canvas.height = size;
    canvas.style.width  = `${RADAR_SIZE}px`;
    canvas.style.height = `${RADAR_SIZE}px`;

    const draw = () => {
      pulseRef.current += 0.04;

      const dpr = window.devicePixelRatio || 1;
      const S   = RADAR_SIZE * dpr;
      const cx  = S / 2;
      const cy  = S / 2;
      const r   = S / 2;

      ctx.clearRect(0, 0, S, S);

      // ── Clipping circle ──
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r - 1, 0, Math.PI * 2);
      ctx.clip();

      // Background
      ctx.fillStyle = 'rgba(3, 7, 4, 0.92)';
      ctx.fillRect(0, 0, S, S);

      // Subtle grid inside radar
      ctx.strokeStyle = 'rgba(0, 255, 102, 0.04)';
      ctx.lineWidth   = dpr;
      const gridStep  = S / 6;
      for (let gx = 0; gx <= S; gx += gridStep) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, S); ctx.stroke();
      }
      for (let gy = 0; gy <= S; gy += gridStep) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(S, gy); ctx.stroke();
      }

      // Concentric range rings
      for (let ring = 1; ring <= 3; ring++) {
        ctx.strokeStyle = `rgba(0, 255, 102, ${0.04 + ring * 0.015})`;
        ctx.lineWidth   = dpr;
        ctx.beginPath();
        ctx.arc(cx, cy, (r - RADAR_PADDING * dpr) * (ring / 3), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Rotating sweep line
      const sweep = pulseRef.current % (Math.PI * 2);
      // sweep gradient not available in standard Canvas2D — using linear gradient fallback

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sweep);
      const sweepLen = r - RADAR_PADDING * dpr;
      const sweepGradient = ctx.createLinearGradient(0, 0, sweepLen, 0);
      sweepGradient.addColorStop(0,   'rgba(0, 255, 102, 0.35)');
      sweepGradient.addColorStop(0.6, 'rgba(0, 255, 102, 0.08)');
      sweepGradient.addColorStop(1,   'rgba(0, 255, 102, 0)');
      ctx.strokeStyle = sweepGradient;
      ctx.lineWidth   = 2 * dpr;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(sweepLen, 0);
      ctx.stroke();
      ctx.restore();

      // ── Draw path connections ──
      const PATH_PAIRS = [
        ['home','about'],['home','skills'],['home','experience'],
        ['home','contact'],['about','education'],['experience','works'],
        ['works','contact'],
      ];
      ctx.strokeStyle = 'rgba(0, 255, 102, 0.12)';
      ctx.lineWidth   = dpr;
      PATH_PAIRS.forEach(([a, b]) => {
        const na = LOCATION_NODES.find(n => n.id === a);
        const nb = LOCATION_NODES.find(n => n.id === b);
        if (!na || !nb) return;
        const pa = worldToRadar(na.x, na.y, cx, cy, r * 0.92);
        const pb = worldToRadar(nb.x, nb.y, cx, cy, r * 0.92);
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      });

      // ── Draw destination markers ──
      LOCATION_NODES.forEach(node => {
        if (node.id === 'home') return; // home drawn as player zone
        const pos = worldToRadar(node.x, node.y, cx, cy, r * 0.92);

        // Distance-based brightness
        const px  = playerPosRef.current?.x ?? 0;
        const py  = playerPosRef.current?.y ?? 0;
        const dx  = node.x - px;
        const dy  = node.y - py;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = MAP_BOUND * 1.4;
        const brightness = Math.max(0.3, 1 - dist / maxDist);

        const isProximity = proximityNodeId === node.id;
        const isVisited   = visitedNodes.has(node.id);
        const isCourse    = courseNodeId === node.id;

        const baseAlpha = isProximity ? 1 : isVisited ? 0.75 : brightness * 0.5;
        const dotSize   = (isProximity ? 5 : isVisited ? 3.5 : 2.5) * dpr;

        // Course highlight ring
        if (isCourse) {
          ctx.strokeStyle = `rgba(0, 255, 102, ${0.5 + Math.sin(pulseRef.current * 2) * 0.3})`;
          ctx.lineWidth   = 1.5 * dpr;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, dotSize * 2.2, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Proximity pulse ring
        if (isProximity) {
          const pulseRadius = dotSize * 2 + Math.sin(pulseRef.current * 3) * dotSize;
          ctx.strokeStyle = `rgba(0, 255, 102, ${0.3 + Math.sin(pulseRef.current * 3) * 0.2})`;
          ctx.lineWidth   = dpr;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, pulseRadius, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Dot fill
        ctx.fillStyle = `rgba(0, 255, 102, ${baseAlpha})`;
        ctx.shadowBlur = isProximity ? 10 * dpr : 4 * dpr;
        ctx.shadowColor = 'rgba(0, 255, 102, 0.8)';
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, dotSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Label (only for nearby or course or visited)
        if (isProximity || isCourse || isVisited) {
          const displayLabel = NODE_DISPLAY_LABEL[node.id] ?? node.label;
          ctx.fillStyle = isProximity ? '#fff' : `rgba(200, 255, 220, ${baseAlpha * 0.85})`;
          ctx.font      = `${Math.round(7 * dpr)}px monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(displayLabel, pos.x, pos.y - dotSize - 3 * dpr);
        }
      });

      // ── Player marker ──
      const px    = playerPosRef.current?.x     ?? 0;
      const py    = playerPosRef.current?.y     ?? 0;
      const pAngle= playerPosRef.current?.angle ?? 0;
      const pp    = worldToRadar(px, py, cx, cy, r * 0.92);

      // Player glow
      ctx.shadowBlur  = 14 * dpr;
      ctx.shadowColor = '#00FF66';

      // Directional triangle (pointing in movement direction)
      ctx.save();
      ctx.translate(pp.x, pp.y);
      ctx.rotate(pAngle);
      ctx.fillStyle   = '#00FF66';
      ctx.strokeStyle = '#000';
      ctx.lineWidth   = dpr;
      ctx.beginPath();
      ctx.moveTo(5 * dpr, 0);
      ctx.lineTo(-3 * dpr,  3 * dpr);
      ctx.lineTo(-3 * dpr, -3 * dpr);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Player dot center
      ctx.fillStyle = '#fff';
      ctx.shadowBlur = 6 * dpr;
      ctx.shadowColor = '#00FF66';
      ctx.beginPath();
      ctx.arc(pp.x, pp.y, 2 * dpr, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.restore(); // un-clip

      // ── Outer border ring ──
      ctx.strokeStyle = 'rgba(0, 255, 102, 0.35)';
      ctx.lineWidth   = 1.5 * dpr;
      ctx.beginPath();
      ctx.arc(cx, cy, r - 1, 0, Math.PI * 2);
      ctx.stroke();

      // Corner ticks (HUD aesthetic)
      const tickLen = 8 * dpr;
      [[0, 0], [S, 0], [S, S], [0, S]].forEach(([tx, ty], i) => {
        const xSign = i === 0 || i === 3 ? 1 : -1;
        const ySign = i === 0 || i === 1 ? 1 : -1;
        ctx.strokeStyle = 'rgba(0, 255, 102, 0.5)';
        ctx.lineWidth   = 1.5 * dpr;
        ctx.beginPath();
        ctx.moveTo(tx + xSign * 4 * dpr, ty + ySign * tickLen);
        ctx.lineTo(tx + xSign * 4 * dpr, ty + ySign * 4 * dpr);
        ctx.lineTo(tx + xSign * tickLen,  ty + ySign * 4 * dpr);
        ctx.stroke();
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [playerPosRef, proximityNodeId, visitedNodes, courseNodeId, worldToRadar]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: isMobile ? '80px' : '24px',
        right: '24px',
        zIndex: 110,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '6px',
      }}
    >
      {/* Radar label */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span
          style={{
            fontFamily: 'monospace',
            fontSize: '0.55rem',
            letterSpacing: '0.18em',
            color: 'var(--text-muted)',
          }}
        >
          NAV-RADAR
        </span>
        <button
          onClick={onOpenStarMap}
          title="Open Star Map (M)"
          className="clickable"
          style={{
            background: 'rgba(0, 255, 102, 0.06)',
            border: '1px solid rgba(0, 255, 102, 0.25)',
            color: 'var(--accent-color)',
            borderRadius: '4px',
            padding: '2px 7px',
            fontSize: '0.55rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            cursor: 'pointer',
            fontFamily: 'monospace',
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(0, 255, 102, 0.15)';
            e.currentTarget.style.borderColor = 'var(--accent-color)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(0, 255, 102, 0.06)';
            e.currentTarget.style.borderColor = 'rgba(0, 255, 102, 0.25)';
          }}
        >
          {isMobile ? 'MAP' : 'M — STAR MAP'}
        </button>
      </div>

      {/* Destination quick-select ring labels (non-mobile: hover to reveal) */}
      <div style={{ position: 'relative' }}>
        <canvas
          ref={canvasRef}
          style={{
            display: 'block',
            borderRadius: '50%',
            cursor: 'crosshair',
          }}
          onClick={(e) => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const rect   = canvas.getBoundingClientRect();
            const cx     = rect.width / 2;
            const cy     = rect.height / 2;
            const clickX = e.clientX - rect.left - cx;
            const clickY = e.clientY - rect.top  - cy;
            const r      = rect.width / 2;

            // Check if click is near any node marker
            const scale = (r - RADAR_PADDING) / MAP_BOUND;
            let closest: string | null = null;
            let closestDist = 18; // px threshold
            LOCATION_NODES.forEach(node => {
              if (node.id === 'home') return;
              const nx = node.x * scale;
              const ny = node.y * scale;
              const d  = Math.sqrt((clickX - nx) ** 2 + (clickY - ny) ** 2);
              if (d < closestDist) {
                closestDist = d;
                closest = node.id;
              }
            });
            if (closest) onSelectDestination(closest);
          }}
        />

        {/* Glyph overlay labels for each node (purely decorative, Canvas handles interaction) */}
        {LOCATION_NODES.filter(n => n.id !== 'home').map(node => {
          const scale  = (RADAR_SIZE / 2 - RADAR_PADDING) / MAP_BOUND;
          const nx     = RADAR_SIZE / 2 + node.x * scale;
          const ny     = RADAR_SIZE / 2 + node.y * scale;
          const displayLabel = NODE_DISPLAY_LABEL[node.id] ?? node.label;
          return (
            <span
              key={node.id}
              title={displayLabel}
              style={{
                position: 'absolute',
                left: `${nx}px`,
                top:  `${ny}px`,
                transform: 'translate(-50%, -50%)',
                fontSize: '7px',
                color: proximityNodeId === node.id
                  ? 'var(--accent-color)'
                  : 'rgba(0, 255, 102, 0.3)',
                pointerEvents: 'none',
                lineHeight: 1,
                userSelect: 'none',
              }}
            >
              {NODE_GLYPH[node.id] ?? '·'}
              {/* Show full label on hover via title attribute already set */}
            </span>
          );
        })}
      </div>
    </div>
  );
};
