import React, { useEffect, useRef } from 'react';

// Location Coordinates on Map
export interface LocationNode {
  id: string;
  label: string;
  x: number;
  y: number;
  desc: string;
}

export const LOCATION_NODES: LocationNode[] = [
  { id: 'home', label: 'HOME', x: 0, y: 0, desc: 'Central Reactor Core' },
  { id: 'about', label: 'ABOUT', x: -380, y: -200, desc: 'Vishnu\'s Profile' },
  { id: 'education', label: 'EDUCATION', x: -300, y: 250, desc: 'Academic Crest' },
  { id: 'skills', label: 'SKILLS', x: 0, y: -450, desc: 'Technology Hub' },
  { id: 'experience', label: 'EXPERIENCE', x: 380, y: -200, desc: 'Development timeline' },
  { id: 'works', label: 'WORKS', x: 450, y: 250, desc: 'Project Database' },
  { id: 'contact', label: 'CONTACT', x: 0, y: 450, desc: 'Communications Uplink' },
];

// Project System data
interface ProjectPlanet {
  id: string;
  name: string;
  orbitRadius: number;
  speed: number;
  size: number;
  color: string;
  startAngle: number;
}

const PROJECT_SYSTEM_PLANETS: ProjectPlanet[] = [
  {
    id: 'ibuddy',
    name: 'iBUDDY',
    orbitRadius: 32,
    speed: 0.4,
    size: 4,
    color: 'rgba(0, 255, 102, 0.85)',
    startAngle: 0,
  },
];

// Paths connecting the nodes
export interface MapPath {
  from: string;
  to: string;
}

const MAP_PATHS: MapPath[] = [
  { from: 'home', to: 'about' },
  { from: 'home', to: 'skills' },
  { from: 'home', to: 'experience' },
  { from: 'home', to: 'contact' },
  { from: 'about', to: 'education' },
  { from: 'experience', to: 'works' },
  { from: 'works', to: 'contact' },
];

interface WorldCanvasProps {
  onProximityChange: (nodeId: string | null) => void;
  onInspectLocation: (nodeId: string) => void;
  autoMoveToNodeId: string | null;
  onAutoMoveComplete: () => void;
  isInspectMode: boolean;
  prefersReducedMotion: boolean;
  /** Called every rAF tick with current player world position — no state update, ref-based */ 
  onPlayerUpdate?: (x: number, y: number, angle: number) => void;
  onDiscoveryChange?: (states: Map<string, DiscoveryState>) => void;
  focusNodeId?: string | null;
  /** Exposed for mobile joystick — writes directly to movement input */
  keysRef?: React.MutableRefObject<{ [key: string]: boolean }>;
}

// Display labels for celestial destination names
const NODE_DISPLAY: Record<string, string> = {
  works: 'PROJECT SYSTEM',
  about: 'ABOUT SYSTEM',
  skills: 'SKILLS SYSTEM',
  experience: 'EXPERIENCE STATION',
  education: 'EDUCATION',
  contact: 'COMMUNICATION BEACON',
};

// Nebula depth fog data (reused every frame)
const NEBULA_DATA = [
  { x: -400, y: -300, r: 450, g: [0, 12, 6], a: 0.04 },
  { x: 350, y: 300, r: 400, g: [0, 10, 5], a: 0.035 },
  { x: -100, y: 350, r: 350, g: [0, 15, 8], a: 0.03 },
];

export type DiscoveryStage = 'far' | 'detected' | 'approaching' | 'close';

export interface DiscoveryState {
  nodeId: string;
  stage: DiscoveryStage;
  distance: number;
  label: string;
  sublabel?: string;
  techs?: string;
  actionLabel?: string;
}

const DISCOVERY_CONFIG: Record<string, { label: string; sublabel?: string; techs?: string; actionLabel?: string }> = {
  works: {
    label: 'iBUDDY',
    sublabel: 'AI-powered sales assistant',
    techs: 'Flutter \u2022 AI \u2022 APIs \u2022 MVVM',
    actionLabel: 'ENTER ORBIT',
  },
  about: {
    label: 'ABOUT SYSTEM',
    sublabel: 'Developer Profile',
    actionLabel: 'ENTER SYSTEM',
  },
  skills: {
    label: 'SKILLS SYSTEM',
    sublabel: 'Technology Constellation',
    actionLabel: 'EXPLORE SKILLS',
  },
  experience: {
    label: 'EXPERIENCE STATION',
    sublabel: 'Professional Journey',
    actionLabel: 'ENTER STATION',
  },
  education: {
    label: 'EDUCATION CONSTELLATION',
    sublabel: 'Education Milestones',
    actionLabel: 'EXPLORE CONSTELLATION',
  },
  contact: {
    label: 'COMMUNICATION BEACON',
    sublabel: 'INCOMING TRANSMISSION \u2014 VISHNU.DEV',
    actionLabel: 'OPEN TRANSMISSION',
  },
};

export const WorldCanvas: React.FC<WorldCanvasProps> = ({
  onProximityChange,
  onInspectLocation,
  autoMoveToNodeId,
  onAutoMoveComplete,
  isInspectMode,
  prefersReducedMotion,
  onPlayerUpdate,
  onDiscoveryChange,
  focusNodeId,
  keysRef: externalKeysRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Reusable discovery state tracking
  const discoveryRef = useRef<Map<string, DiscoveryState>>(new Map());
  const prevDiscoveryRef = useRef<string>('');

  // Mutable refs for physics and rendering loops to prevent React re-render lag
  const player = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    speed: 4.5,
    radius: 16,
    dirX: 0,
    dirY: 0,
    pulseAnim: 0,
    hoverOffset: 0,
    isMoving: false,
    angle: 0,
    trail: [] as { x: number; y: number; alpha: number }[],
  });

  const camera = useRef({
    x: 0,
    y: 0,
    zoom: 1.0,
    targetZoom: 1.0,
  });

  const targetPos = useRef<{ x: number; y: number } | null>(null);
  const keysPressed = useRef<{ [key: string]: boolean }>({});
  // Shared keys ref: externalKeysRef (mobile joystick) or internal keysPressed
  const keysRef = externalKeysRef ?? keysPressed;
  const currentProximity = useRef<string | null>(null);

  // Keep track of particle streams
  const ambientParticles = useRef<{ x: number; y: number; vx: number; vy: number; size: number; alpha: number }[]>([]);
  const pathPackets = useRef<{ x: number; y: number; progress: number; speed: number; path: MapPath }[]>([]);

  // Star field for deep space background
  const starField = useRef<{
    bgStars: { x: number; y: number; size: number; alpha: number; twinkleSpeed: number }[];
    accentStars: { x: number; y: number; size: number; alpha: number; twinkleSpeed: number }[];
  }>({ bgStars: [], accentStars: [] });

  useEffect(() => {
    // Generate ambient tech particles
    const particles = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: (Math.random() - 0.5) * 2000,
        y: (Math.random() - 0.5) * 2000,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.3 + 0.1,
      });
    }
    ambientParticles.current = particles;

    // Generate star field for deep space background
    const bgStars: typeof starField.current.bgStars = [];
    const accentStars: typeof starField.current.accentStars = [];
    for (let i = 0; i < 300; i++) {
      bgStars.push({
        x: (Math.random() - 0.5) * 2400,
        y: (Math.random() - 0.5) * 2400,
        size: Math.random() * 1.5 + 0.3,
        alpha: Math.random() * 0.4 + 0.05,
        twinkleSpeed: 0.3 + Math.random() * 2,
      });
    }
    for (let i = 0; i < 50; i++) {
      accentStars.push({
        x: (Math.random() - 0.5) * 2400,
        y: (Math.random() - 0.5) * 2400,
        size: Math.random() * 2 + 1,
        alpha: Math.random() * 0.6 + 0.3,
        twinkleSpeed: 0.5 + Math.random() * 1.5,
      });
    }
    starField.current = { bgStars, accentStars };

    // Generate network packets on paths
    const packets = MAP_PATHS.map((path) => ({
      x: 0,
      y: 0,
      progress: Math.random(),
      speed: 0.003 + Math.random() * 0.004,
      path,
    }));
    pathPackets.current = packets;
  }, []);

  // Handle click / tap on canvas to move character
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isInspectMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Convert screen coordinates to world coordinates
    const worldX = (clickX - canvas.width / 2) / camera.current.zoom + camera.current.x;
    const worldY = (clickY - canvas.height / 2) / camera.current.zoom + camera.current.y;

    // Check if clicked close to a location node. If so, snap directly to node
    let clickedNode = null;
    for (const node of LOCATION_NODES) {
      const dx = worldX - node.x;
      const dy = worldY - node.y;
      if (Math.sqrt(dx * dx + dy * dy) < 45) {
        clickedNode = node;
        break;
      }
    }

    if (clickedNode) {
      targetPos.current = { x: clickedNode.x, y: clickedNode.y };
    } else {
      targetPos.current = { x: worldX, y: worldY };
    }
  };

  // Keyboard Event Listeners — write to shared keysRef (used by both keyboard and mobile joystick)
  useEffect(() => {
    const targetKeys = externalKeysRef ?? keysPressed;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isInspectMode) return;
      const key = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowleft', 'arrowdown', 'arrowright'].includes(key)) {
        targetKeys.current[key] = true;
        targetPos.current = null;
      }

      // Proximity Action: Enter Section on "e" key
      if (key === 'e' && currentProximity.current) {
        onInspectLocation(currentProximity.current);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowleft', 'arrowdown', 'arrowright'].includes(key)) {
        targetKeys.current[key] = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isInspectMode, onInspectLocation]);

  // Handle auto-movement command from HUD sidebar
  useEffect(() => {
    if (autoMoveToNodeId) {
      const node = LOCATION_NODES.find((n) => n.id === autoMoveToNodeId);
      if (node) {
        targetPos.current = { x: node.x, y: node.y };
      }
    }
  }, [autoMoveToNodeId]);

  // Core Physics and Rendering Canvas Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Initial camera placement on Home
    camera.current.x = player.current.x;
    camera.current.y = player.current.y;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Game loop tick
    let time = 0;
    const tick = () => {
      time += 0.05;
      if (!ctx || !canvas) return;

      // 1. UPDATE PLAYER PHYSICS
      let moveX = 0;
      let moveY = 0;

      // Check keyboard + mobile joystick controls (both write to the same keysRef)
      const inputKeys = keysRef.current;
      if (inputKeys['w'] || inputKeys['arrowup']) moveY = -1;
      if (inputKeys['s'] || inputKeys['arrowdown']) moveY = 1;
      if (inputKeys['a'] || inputKeys['arrowleft']) moveX = -1;
      if (inputKeys['d'] || inputKeys['arrowright']) moveX = 1;

      // Apply movement input
      if (moveX !== 0 || moveY !== 0) {
        // Normalize vector for diagonals
        const len = Math.sqrt(moveX * moveX + moveY * moveY);
        player.current.vx = (moveX / len) * player.current.speed;
        player.current.vy = (moveY / len) * player.current.speed;
        player.current.isMoving = true;
      } else if (targetPos.current) {
        // Handle click/tap target coordinates follow
        const dx = targetPos.current.x - player.current.x;
        const dy = targetPos.current.y - player.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 4) {
          player.current.vx = (dx / dist) * player.current.speed;
          player.current.vy = (dy / dist) * player.current.speed;
          player.current.isMoving = true;
        } else {
          // Reached target
          player.current.x = targetPos.current.x;
          player.current.y = targetPos.current.y;
          player.current.vx = 0;
          player.current.vy = 0;
          player.current.isMoving = false;
          targetPos.current = null;

          if (autoMoveToNodeId) {
            onAutoMoveComplete();
          }
        }
      } else {
        // Apply friction to slow down
        player.current.vx *= 0.75;
        player.current.vy *= 0.75;
        if (Math.abs(player.current.vx) < 0.1) player.current.vx = 0;
        if (Math.abs(player.current.vy) < 0.1) player.current.vy = 0;
        player.current.isMoving = Math.abs(player.current.vx) > 0 || Math.abs(player.current.vy) > 0;
      }

      // Update positions
      player.current.x += player.current.vx;
      player.current.y += player.current.vy;

      // Constrain player to map boundaries (-1000 to +1000)
      player.current.x = Math.max(-1000, Math.min(1000, player.current.x));
      player.current.y = Math.max(-1000, Math.min(1000, player.current.y));

      // Update visor angle if moving
      if (player.current.isMoving) {
        player.current.angle = Math.atan2(player.current.vy, player.current.vx);
      }

      // Update avatar hover bobbing & visor breathing
      player.current.hoverOffset = Math.sin(time * 0.8) * 3;
      player.current.pulseAnim = 0.7 + Math.sin(time * 1.5) * 0.3;

      // Notify radar of live position (no React state — direct ref update)
      onPlayerUpdate?.(player.current.x, player.current.y, player.current.angle);

      // Update player trailing coordinates
      if (player.current.isMoving && time % 0.3 < 0.1) {
        player.current.trail.push({
          x: player.current.x,
          y: player.current.y + player.current.hoverOffset,
          alpha: 0.6,
        });
      }
      player.current.trail.forEach((t) => (t.alpha -= 0.015));
      player.current.trail = player.current.trail.filter((t) => t.alpha > 0);

      // 2. DISCOVERY SYSTEM — distance-based detection with hysteresis
      let closestNodeId: string | null = null;
      let closestDist = Infinity;
      let discoveryChanged = false;

      for (const node of LOCATION_NODES) {
        const dx = player.current.x - node.x;
        const dy = player.current.y - node.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        // iBUDDY: use live planet position instead of node center
        if (node.id === 'works') {
          const planetAngle = 0 + time * 0.4;
          const planetX = node.x + Math.cos(planetAngle) * 32;
          const planetY = node.y + Math.sin(planetAngle) * 32 * 0.35;
          const dxP = player.current.x - planetX;
          const dyP = player.current.y - planetY;
          dist = Math.sqrt(dxP * dxP + dyP * dyP);
        }

        // Hysteresis: wider threshold to enter, narrower to leave
        const prev = discoveryRef.current.get(node.id);
        const prevStage = prev?.stage ?? 'far';
        let stage: DiscoveryStage = 'far';
        if (prevStage === 'close') {
          if (dist < 65) stage = 'close';
          else if (dist < 120) stage = 'approaching';
          else if (dist < 170) stage = 'detected';
        } else if (prevStage === 'approaching') {
          if (dist < 50) stage = 'close';
          else if (dist < 100) stage = 'approaching';
          else if (dist < 170) stage = 'detected';
        } else if (prevStage === 'detected') {
          if (dist < 50) stage = 'close';
          else if (dist < 100) stage = 'approaching';
          else if (dist < 150) stage = 'detected';
        } else {
          if (dist < 50) stage = 'close';
          else if (dist < 100) stage = 'approaching';
          else if (dist < 150) stage = 'detected';
        }

        const config = DISCOVERY_CONFIG[node.id];
        const state: DiscoveryState = {
          nodeId: node.id,
          stage,
          distance: dist,
          label: config?.label ?? node.label,
          sublabel: config?.sublabel,
          techs: config?.techs,
          actionLabel: config?.actionLabel,
        };
        discoveryRef.current.set(node.id, state);

        if (stage !== prevStage) discoveryChanged = true;

        // Track closest node for legacy proximity callback (radar, star map)
        if (dist < closestDist) {
          closestDist = dist;
          closestNodeId = node.id;
        }
      }

      // Legacy proximity: hysteresis (10px buffer)
      if (closestDist < 80 || (currentProximity.current && closestDist < 90 && closestNodeId === currentProximity.current)) {
        if (closestNodeId !== currentProximity.current) {
          currentProximity.current = closestNodeId;
          onProximityChange(closestNodeId);
        }
      } else if (currentProximity.current) {
        currentProximity.current = null;
        onProximityChange(null);
      }

      // Propagate discovery changes to React (only when something changed)
      if (discoveryChanged) {
        const serialized = JSON.stringify(
          Array.from(discoveryRef.current.entries()).map(([k, v]) => [k, v.stage])
        );
        if (serialized !== prevDiscoveryRef.current) {
          prevDiscoveryRef.current = serialized;
          onDiscoveryChange?.(new Map(discoveryRef.current));
        }
      }

      // 3. CAMERA FOLLOW (Smooth Lerp)
      // Project orbit: focus camera on the target node (e.g. iBUDDY planet area)
      const focusNode = focusNodeId ? LOCATION_NODES.find(n => n.id === focusNodeId) : null;
      const isFocused = !!focusNode && !isInspectMode;
      const targetCamZoom = isInspectMode ? 1.5 : isFocused ? 1.8 : 1.0;
      camera.current.zoom += (targetCamZoom - camera.current.zoom) * 0.05;

      const targetX = isInspectMode && currentProximity.current
        ? LOCATION_NODES.find(n => n.id === currentProximity.current)?.x || player.current.x
        : isFocused && focusNode
          ? focusNode.x
          : player.current.x;
      const targetY = isInspectMode && currentProximity.current
        ? LOCATION_NODES.find(n => n.id === currentProximity.current)?.y || player.current.y
        : isFocused && focusNode
          ? focusNode.y
          : player.current.y;

      camera.current.x += (targetX - camera.current.x) * 0.06;
      camera.current.y += (targetY - camera.current.y) * 0.06;

      // 4. DRAW GRAPHICS
      ctx.clearRect(0, 0, width, height);

      // Save canvas state and apply camera translations
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.scale(camera.current.zoom, camera.current.zoom);
      ctx.translate(-camera.current.x, -camera.current.y);

      // --- DRAW DEEP SPACE BACKGROUND ---
      const mapBound = 1100;

      // Layer 1: Dense background star field
      if (!prefersReducedMotion) {
        starField.current.bgStars.forEach((s) => {
          const twinkle = 0.6 + Math.sin(time * s.twinkleSpeed) * 0.4;
          ctx.fillStyle = `rgba(200, 255, 220, ${s.alpha * twinkle})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        starField.current.bgStars.forEach((s) => {
          ctx.fillStyle = `rgba(200, 255, 220, ${s.alpha})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Layer 2: Accent stars (green glow, fewer, brighter)
      starField.current.accentStars.forEach((s) => {
        const twinkle = prefersReducedMotion ? 1 : 0.5 + Math.sin(time * s.twinkleSpeed) * 0.5;
        ctx.fillStyle = `rgba(0, 255, 102, ${s.alpha * twinkle * 0.6})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = 'rgba(0, 255, 102, 0.5)';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Layer 3: Subtle nebula / depth fog (2-3 soft radial gradients)
      if (!prefersReducedMotion) {
        NEBULA_DATA.forEach((n) => {
          const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
          grad.addColorStop(0, `rgba(${n.g[0]}, ${n.g[1]}, ${n.g[2]}, ${n.a})`);
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Layer 4: Subtle boundary hint (very faint, no hard border)
      ctx.strokeStyle = 'rgba(0, 255, 102, 0.04)';
      ctx.lineWidth = 1;
      ctx.strokeRect(-mapBound, -mapBound, mapBound * 2, mapBound * 2);

      // Draw orbital paths (curved glowing connections)
      MAP_PATHS.forEach((path) => {
        const fromNode = LOCATION_NODES.find((n) => n.id === path.from);
        const toNode = LOCATION_NODES.find((n) => n.id === path.to);
        if (!fromNode || !toNode) return;

        // Calculate perpendicular midpoint for bezier curve control point
        const midX = (fromNode.x + toNode.x) / 2;
        const midY = (fromNode.y + toNode.y) / 2;
        const dx = toNode.x - fromNode.x;
        const dy = toNode.y - fromNode.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        // Perpendicular offset scaled by path length for gentle arc
        const curvature = dist * 0.12;
        const cpX = midX + (-dy / dist) * curvature;
        const cpY = midY + (dx / dist) * curvature;

        // Glow layer (wide, faint)
        ctx.strokeStyle = 'rgba(0, 255, 102, 0.05)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.quadraticCurveTo(cpX, cpY, toNode.x, toNode.y);
        ctx.stroke();

        // Core line (thin, brighter)
        ctx.strokeStyle = 'rgba(0, 255, 102, 0.18)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.quadraticCurveTo(cpX, cpY, toNode.x, toNode.y);
        ctx.stroke();
      });

      // Update and draw path packets (moving light pulses)
      if (!prefersReducedMotion) {
        pathPackets.current.forEach((packet) => {
          const fromNode = LOCATION_NODES.find((n) => n.id === packet.path.from);
          const toNode = LOCATION_NODES.find((n) => n.id === packet.path.to);
          if (!fromNode || !toNode) return;

          packet.progress += packet.speed;
          if (packet.progress > 1) packet.progress = 0;

          // Interpolated packet coordinate along curved path (quadratic bezier)
          const t = packet.progress;
          const midPX = (fromNode.x + toNode.x) / 2;
          const midPY = (fromNode.y + toNode.y) / 2;
          const pdx = toNode.x - fromNode.x;
          const pdy = toNode.y - fromNode.y;
          const pDist = Math.sqrt(pdx * pdx + pdy * pdy);
          const pCurvature = pDist * 0.12;
          const pCpX = midPX + (-pdy / pDist) * pCurvature;
          const pCpY = midPY + (pdx / pDist) * pCurvature;
          const px = (1 - t) * (1 - t) * fromNode.x + 2 * (1 - t) * t * pCpX + t * t * toNode.x;
          const py = (1 - t) * (1 - t) * fromNode.y + 2 * (1 - t) * t * pCpY + t * t * toNode.y;

          ctx.shadowBlur = 8;
          ctx.shadowColor = 'rgba(0, 255, 102, 0.8)';
          ctx.fillStyle = 'rgba(0, 255, 102, 0.9)';
          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0; // reset
        });
      }

      // Update and draw ambient particles
      ambientParticles.current.forEach((p) => {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
        }

        ctx.fillStyle = `rgba(0, 255, 102, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // --- DRAW LOCATION STRUCTURES ---
      LOCATION_NODES.forEach((node) => {
        const isCurrentNode = currentProximity.current === node.id;
        ctx.save();
        ctx.translate(node.x, node.y);

        // Neon base plate ring (skip for nodes with their own structures)
        if (node.id !== 'works' && node.id !== 'contact') {
          ctx.strokeStyle = isCurrentNode ? 'rgba(0, 255, 102, 0.6)' : 'rgba(0, 255, 102, 0.15)';
          ctx.lineWidth = isCurrentNode ? 2.5 : 1.5;
          if (isCurrentNode) {
            ctx.shadowBlur = 15;
            ctx.shadowColor = 'rgba(0, 255, 102, 0.5)';
          }
          ctx.beginPath();
          ctx.arc(0, 0, 45, 0, Math.PI * 2);
          ctx.stroke();
          ctx.shadowBlur = 0; // reset
        }

        // Draw animated location-specific structure
        ctx.strokeStyle = 'rgba(0, 255, 102, 0.85)';
        ctx.lineWidth = 2;

        if (node.id === 'home') {
          // Central Core: Spinning concentric rings
          ctx.save();
          ctx.rotate(time * 0.4);
          ctx.beginPath();
          ctx.arc(0, 0, 24, 0, Math.PI * 1.5);
          ctx.stroke();
          ctx.restore();

          ctx.save();
          ctx.rotate(-time * 0.7);
          ctx.beginPath();
          ctx.arc(0, 0, 16, 0, Math.PI * 1.2);
          ctx.stroke();
          ctx.restore();

          // Central core pulsing sphere
          ctx.fillStyle = 'rgba(0, 255, 102, 0.9)';
          ctx.shadowBlur = 12;
          ctx.shadowColor = 'rgba(0, 255, 102, 0.8)';
          ctx.beginPath();
          ctx.arc(0, 0, 6 * player.current.pulseAnim, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        } else if (node.id === 'about') {
          // ABOUT SYSTEM: Small solar system with scanning core
          // Central star glow
          const aboutGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, 20);
          aboutGlow.addColorStop(0, 'rgba(0, 255, 102, 0.2)');
          aboutGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = aboutGlow;
          ctx.beginPath();
          ctx.arc(0, 0, 20, 0, Math.PI * 2);
          ctx.fill();

          // Orbital ring
          ctx.save();
          ctx.rotate(time * 0.3);
          ctx.strokeStyle = 'rgba(0, 255, 102, 0.15)';
          ctx.lineWidth = 0.8;
          ctx.setLineDash([3, 4]);
          ctx.beginPath();
          ctx.ellipse(0, 0, 30, 10, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();

          // Orbiting planet dot
          const aboutAngle = time * 0.6;
          const apx = Math.cos(aboutAngle) * 30;
          const apy = Math.sin(aboutAngle) * 10;
          ctx.fillStyle = 'rgba(0, 255, 102, 0.8)';
          ctx.shadowBlur = 4;
          ctx.shadowColor = 'rgba(0, 255, 102, 0.6)';
          ctx.beginPath();
          ctx.arc(apx, apy, 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;

          // Central core
          ctx.fillStyle = 'rgba(0, 255, 102, 0.7)';
          ctx.beginPath();
          ctx.arc(0, 0, 4, 0, Math.PI * 2);
          ctx.fill();
        } else if (node.id === 'education') {
          // EDUCATION CONSTELLATION: Connected milestone stars
          const eduTime = prefersReducedMotion ? 0 : time;
          // Milestone star positions (education milestones as constellation)
          const milestones = [
            { x: 0, y: -16 },   // BTech IT (primary)
            { x: -18, y: 4 },   // CUSAT
            { x: 18, y: 4 },    // Focus areas
          ];

          // Constellation lines
          ctx.strokeStyle = 'rgba(0, 255, 102, 0.12)';
          ctx.lineWidth = 0.8;
          milestones.forEach((m, i) => {
            const next = milestones[(i + 1) % milestones.length];
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(next.x, next.y);
            ctx.stroke();
          });

          // Milestone stars
          milestones.forEach((m, idx) => {
            const pulse = 0.7 + Math.sin(eduTime * 1.2 + idx * 2) * 0.3;
            ctx.fillStyle = `rgba(0, 255, 102, ${0.5 + pulse * 0.3})`;
            ctx.shadowBlur = idx === 0 ? 6 : 3;
            ctx.shadowColor = 'rgba(0, 255, 102, 0.5)';
            ctx.beginPath();
            ctx.arc(m.x, m.y, idx === 0 ? 3.5 * pulse : 2.5 * pulse, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          });
        } else if (node.id === 'skills') {
          // SKILLS SYSTEM: Technology Constellation — connected star nodes
          const constellationTime = prefersReducedMotion ? 0 : time;
          // Skill constellation star positions (5 categories as constellation points)
          const stars = [
            { x: 0, y: -18 },   // Programming Languages (top)
            { x: -16, y: -6 },  // Mobile Dev (left)
            { x: 16, y: -6 },   // Web & Backend (right)
            { x: -10, y: 12 },  // AI (bottom-left)
            { x: 10, y: 12 },   // Dev Tools (bottom-right)
          ];

          // Draw constellation lines connecting stars
          ctx.strokeStyle = 'rgba(0, 255, 102, 0.15)';
          ctx.lineWidth = 0.8;
          for (let i = 0; i < stars.length; i++) {
            for (let j = i + 1; j < stars.length; j++) {
              ctx.beginPath();
              ctx.moveTo(stars[i].x, stars[i].y);
              ctx.lineTo(stars[j].x, stars[j].y);
              ctx.stroke();
            }
          }

          // Draw constellation stars with gentle pulse
          stars.forEach((s, idx) => {
            const pulse = 0.7 + Math.sin(constellationTime * 1.5 + idx * 1.2) * 0.3;
            ctx.fillStyle = `rgba(0, 255, 102, ${0.5 + pulse * 0.4})`;
            ctx.shadowBlur = 4;
            ctx.shadowColor = 'rgba(0, 255, 102, 0.5)';
            ctx.beginPath();
            ctx.arc(s.x, s.y, 2.5 * pulse, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          });

          // Central core
          ctx.fillStyle = 'rgba(0, 255, 102, 0.6)';
          ctx.beginPath();
          ctx.arc(0, 0, 3, 0, Math.PI * 2);
          ctx.fill();
        } else if (node.id === 'experience') {
          // EXPERIENCE STATION: Orbital station with docking rings
          const stationTime = prefersReducedMotion ? 0 : time;

          // Station core
          ctx.fillStyle = 'rgba(0, 255, 102, 0.5)';
          ctx.beginPath();
          ctx.arc(0, 0, 6, 0, Math.PI * 2);
          ctx.fill();

          // Docking ring (rotating)
          ctx.save();
          ctx.rotate(stationTime * 0.4);
          ctx.strokeStyle = 'rgba(0, 255, 102, 0.3)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.ellipse(0, 0, 22, 22, 0, 0, Math.PI * 2);
          ctx.stroke();

          // Docking port markers on ring
          for (let i = 0; i < 3; i++) {
            const angle = (i * Math.PI * 2) / 3;
            const dx = Math.cos(angle) * 22;
            const dy = Math.sin(angle) * 22;
            ctx.fillStyle = 'rgba(0, 255, 102, 0.7)';
            ctx.beginPath();
            ctx.arc(dx, dy, 2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();

          // Antenna
          ctx.strokeStyle = 'rgba(0, 255, 102, 0.5)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, -6);
          ctx.lineTo(0, -20);
          ctx.moveTo(-5, -16);
          ctx.lineTo(5, -16);
          ctx.stroke();

          // Signal light pulse
          const signalPulse = (stationTime * 2) % 1;
          ctx.fillStyle = `rgba(0, 255, 102, ${0.8 - signalPulse * 0.6})`;
          ctx.beginPath();
          ctx.arc(0, -20, 1.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (node.id === 'works') {
          // ── PROJECT SYSTEM: Miniature Solar System ──
          const solarTime = prefersReducedMotion ? 0 : time;

          // Outer corona / ambient glow
          const coronaGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, 50);
          coronaGrad.addColorStop(0, 'rgba(200, 255, 220, 0.06)');
          coronaGrad.addColorStop(0.5, 'rgba(0, 255, 102, 0.025)');
          coronaGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = coronaGrad;
          ctx.beginPath();
          ctx.arc(0, 0, 50, 0, Math.PI * 2);
          ctx.fill();

          // Orbital rings (3)
          const orbits = [
            { radius: 32, alpha: 0.1, dashLen: 6 },
            { radius: 48, alpha: 0.06, dashLen: 4 },
            { radius: 62, alpha: 0.04, dashLen: 3 },
          ];
          orbits.forEach((orb) => {
            ctx.save();
            ctx.rotate(solarTime * 0.08);
            ctx.strokeStyle = `rgba(0, 255, 102, ${orb.alpha})`;
            ctx.lineWidth = 0.8;
            ctx.setLineDash([orb.dashLen, orb.dashLen + 2]);
            ctx.beginPath();
            ctx.ellipse(0, 0, orb.radius, orb.radius * 0.35, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
          });

          // Central star — white-green core with corona
          const starGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, 14);
          starGlow.addColorStop(0, 'rgba(255, 255, 255, 1)');
          starGlow.addColorStop(0.25, 'rgba(200, 255, 220, 0.9)');
          starGlow.addColorStop(0.55, 'rgba(0, 255, 102, 0.55)');
          starGlow.addColorStop(1, 'rgba(0, 255, 102, 0)');
          ctx.fillStyle = starGlow;
          ctx.shadowBlur = 18;
          ctx.shadowColor = 'rgba(0, 255, 102, 0.8)';
          ctx.beginPath();
          ctx.arc(0, 0, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;

          // Star hot core
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
          ctx.fill();

          // Orbiting planets
          PROJECT_SYSTEM_PLANETS.forEach((planet) => {
            const angle = planet.startAngle + solarTime * planet.speed;
            const px = Math.cos(angle) * planet.orbitRadius;
            const py = Math.sin(angle) * planet.orbitRadius * 0.35;
            const depthScale = 0.85 + Math.sin(angle) * 0.15;

            // Planet shadow (depth cue)
            ctx.fillStyle = 'rgba(0, 255, 102, 0.06)';
            ctx.beginPath();
            ctx.arc(px + 1, py + 1, planet.size * depthScale + 1.5, 0, Math.PI * 2);
            ctx.fill();

            // Planet body
            ctx.fillStyle = planet.color;
            ctx.shadowBlur = 6;
            ctx.shadowColor = 'rgba(0, 255, 102, 0.6)';
            ctx.beginPath();
            ctx.arc(px, py, planet.size * depthScale, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;

            // Bright edge (light from central star)
            const edgeAngle = angle + Math.PI;
            ctx.fillStyle = 'rgba(200, 255, 220, 0.35)';
            ctx.beginPath();
            ctx.arc(
              px + Math.cos(edgeAngle) * 1.2,
              py + Math.sin(edgeAngle) * 1.2 * 0.35,
              planet.size * depthScale * 0.4,
              0,
              Math.PI * 2
            );
            ctx.fill();

            // Planet label (only when close or planet is prominent)
            if (isCurrentNode || depthScale > 0.9) {
              ctx.fillStyle = 'rgba(200, 255, 220, 0.7)';
              ctx.font = '6px monospace';
              ctx.textAlign = 'center';
              ctx.fillText(planet.name, px, py - planet.size * depthScale - 5);
            }
          });
        } else if (node.id === 'contact') {
          // COMMUNICATION BEACON: Signal source with expanding transmission rings
          const beaconTime = prefersReducedMotion ? 0 : time;

          // Beacon base tower
          ctx.strokeStyle = 'rgba(0, 255, 102, 0.5)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(0, 18);
          ctx.lineTo(0, -4);
          ctx.moveTo(-8, 18);
          ctx.lineTo(8, 18);
          ctx.stroke();

          // Beacon light source
          ctx.fillStyle = 'rgba(0, 255, 102, 0.9)';
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(0, 255, 102, 0.8)';
          ctx.beginPath();
          ctx.arc(0, -4, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;

          // Expanding signal rings (3 concentric)
          for (let ring = 0; ring < 3; ring++) {
            const wavePhase = ((beaconTime * 12 + ring * 12) % 36);
            const waveAlpha = Math.max(0, 0.6 - wavePhase / 36);
            if (waveAlpha > 0.02) {
              ctx.strokeStyle = `rgba(0, 255, 102, ${waveAlpha})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.arc(0, -4, wavePhase, -Math.PI * 0.8, -Math.PI * 0.2);
              ctx.stroke();
            }
          }

          // Directional signal arrow (upward)
          ctx.fillStyle = 'rgba(0, 255, 102, 0.4)';
          ctx.beginPath();
          ctx.moveTo(0, -18);
          ctx.lineTo(-3, -12);
          ctx.lineTo(3, -12);
          ctx.closePath();
          ctx.fill();
        }

        // Draw node title text underneath (use display labels for celestial names)
        const nodeLabel = isCurrentNode
          ? (NODE_DISPLAY[node.id] ?? node.label)
          : node.label;
        ctx.fillStyle = isCurrentNode ? '#fff' : '#5A6E63';
        ctx.font = `bold 10px monospace`;
        ctx.textAlign = 'center';
        const labelY = (node.id === 'works' || node.id === 'contact') ? 78 : 58;
        ctx.fillText(`[ ${nodeLabel} ]`, 0, labelY);

        ctx.restore();
      });

      // --- DRAW SPACECRAFT ---
      ctx.save();
      ctx.translate(player.current.x, player.current.y + player.current.hoverOffset);
      const pa = player.current.angle;
      const shipSize = 12;
      const isMoving = player.current.isMoving;
      const enginePulse = 0.7 + Math.sin(time * 3) * 0.3;

      // Subtle idle bob when stationary
      if (!isMoving && !prefersReducedMotion) {
        const idleBob = Math.sin(time * 0.6) * 1.5;
        ctx.translate(0, idleBob);
      }

      // --- Engine exhaust trail (behind ship) ---
      if (!prefersReducedMotion) {
        const exhaustCount = isMoving ? 8 : 4;
        const exhaustBaseAlpha = isMoving ? 0.6 : 0.25;
        for (let i = 0; i < exhaustCount; i++) {
          const t = (i + 1) / exhaustCount;
          const dist = t * (isMoving ? 28 : 14);
          const spread = t * 3;
          const drift = Math.sin(time * 6 + i * 1.8) * spread;
          const ex = -Math.cos(pa) * dist + drift * Math.sin(pa);
          const ey = -Math.sin(pa) * dist - drift * Math.cos(pa);
          const eSize = 1.5 + t * 2;
          const eAlpha = exhaustBaseAlpha * (1 - t * 0.7);
          ctx.fillStyle = `rgba(0, 255, 102, ${eAlpha})`;
          ctx.beginPath();
          ctx.arc(ex, ey, eSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // --- Ship body rotation ---
      ctx.save();
      ctx.rotate(pa);

      // Ship shape: minimal arrow / chevron
      //   Nose (forward, +x)
      //   Left wing tip (-x, -y)
      //   Notch (rear centre, -x)
      //   Right wing tip (-x, +y)
      ctx.beginPath();
      ctx.moveTo(shipSize, 0);
      ctx.lineTo(-shipSize * 0.5, -shipSize * 0.65);
      ctx.lineTo(-shipSize * 0.2, 0);
      ctx.lineTo(-shipSize * 0.5, shipSize * 0.65);
      ctx.closePath();

      // Dark fill
      ctx.fillStyle = '#060e08';
      ctx.fill();

      // Bright green outline
      ctx.strokeStyle = 'rgba(0, 255, 102, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.shadowBlur = 8;
      ctx.shadowColor = 'rgba(0, 255, 102, 0.7)';
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Centre glow core
      ctx.fillStyle = 'rgba(0, 255, 102, 0.15)';
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fill();

      // --- Engine glow at rear ---
      const glowIntensity = isMoving ? 0.8 : 0.35 * enginePulse;
      const glowRadius = isMoving ? 5 : 3 * enginePulse;
      ctx.fillStyle = `rgba(0, 255, 102, ${glowIntensity})`;
      ctx.shadowBlur = 12;
      ctx.shadowColor = 'rgba(0, 255, 102, 0.9)';
      ctx.beginPath();
      ctx.arc(-shipSize * 0.2, 0, glowRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // --- Nav light at nose ---
      ctx.fillStyle = '#00FF66';
      ctx.shadowBlur = 4;
      ctx.shadowColor = '#00FF66';
      ctx.beginPath();
      ctx.arc(shipSize, 0, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.restore(); // un-rotate

      // Ship proximity glow (subtle ambient halo)
      ctx.fillStyle = 'rgba(0, 255, 102, 0.04)';
      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Restore camera state
      ctx.restore();

      animationId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [onProximityChange, onAutoMoveComplete, isInspectMode, autoMoveToNodeId, prefersReducedMotion]);

  // Prevent touch scroll/zoom on canvas (mobile)
  const handleTouchStart = (e: React.TouchEvent) => {
    if (isInspectMode) return;
    // Allow touch events to pass through to the canvas for tap-to-move
    // But prevent default to avoid browser scroll/zoom
    if (e.target === canvasRef.current) {
      e.preventDefault();
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleCanvasClick}
      onTouchStart={handleTouchStart}
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        backgroundColor: '#030704',
        cursor: 'crosshair',
        touchAction: 'none',
      }}
    />
  );
};
