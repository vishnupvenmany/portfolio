import React, { useState, useEffect, useCallback } from 'react';
import { WorldTransition } from './WorldTransition';
import { WorldCanvas } from './WorldCanvas';
import type { DiscoveryState } from './WorldCanvas';
import { WorldHUD } from './WorldHUD';
import { LocationModal } from './LocationModal';
import { ProjectOrbitView } from './ProjectOrbitView';
import { StarMap } from './StarMap';
import { MobileControls } from './MobileControls';

interface InteractiveWorldProps {
  onExit: () => void;
}

type WorldPhase = 'transition' | 'explore';
type DetailView = 'project-orbit' | 'location-modal' | null;

export const InteractiveWorld: React.FC<InteractiveWorldProps> = ({
  onExit,
}) => {
  // ── Core state ──
  const [phase, setPhase] = useState<WorldPhase>('transition');
  const [detailView, setDetailView] = useState<DetailView>(null);
  const [inspectedNodeId, setInspectedNodeId] = useState<string | null>(null);
  const [isStarMapOpen, setIsStarMapOpen] = useState(false);

  // ── Secondary state ──
  const [proximityNodeId, setProximityNodeId] = useState<string | null>(null);
  const [autoMoveTarget, setAutoMoveTarget] = useState<string | null>(null);
  const [discoveryStates, setDiscoveryStates] = useState<Map<string, DiscoveryState>>(new Map());
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Player position ref for Star Map (updated by WorldCanvas via onPlayerUpdate)
  const playerPosRef = React.useRef<{ x: number; y: number; angle: number }>({ x: 0, y: 0, angle: 0 });
  // Shared keys ref for mobile joystick input
  const keysRef = React.useRef<{ [key: string]: boolean }>({});
  const [courseNodeId, setCourseNodeId] = useState<string | null>(null);
  const [visitedNodes] = useState<Set<string>>(new Set());

  // ── Detect mobile + accessibility ──
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onMQChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onMQChange);
    return () => {
      window.removeEventListener('resize', checkMobile);
      mq.removeEventListener('change', onMQChange);
    };
  }, []);

  // ── Lock body scroll ──
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  // ── Reduced motion: skip transition ──
  useEffect(() => {
    if (prefersReducedMotion) setPhase('explore');
  }, [prefersReducedMotion]);

  // ══════════════════════════════════════════════
  // NAVIGATION ACTIONS
  // ══════════════════════════════════════════════

  /** Exit the entire World Mode → return to normal portfolio */
  const handleExitWorld = useCallback(() => {
    setDetailView(null);
    setInspectedNodeId(null);
    setIsStarMapOpen(false);
    onExit();
  }, [onExit]);

  /** Close detail view → return to World Mode */
  const handleCloseDetail = useCallback(() => {
    setDetailView(null);
    setInspectedNodeId(null);
  }, []);

  /** Open a location modal (About, Skills, Experience, etc.) */
  const handleInspectLocation = useCallback((nodeId: string) => {
    setInspectedNodeId(nodeId);
    setDetailView('location-modal');
  }, []);

  /** ENTER ORBIT — open project orbit view */
  const handleEnterOrbit = useCallback(() => {
    setDetailView('project-orbit');
  }, []);

  /** Toggle Star Map */
  const handleToggleStarMap = useCallback(() => {
    if (!detailView) {
      setIsStarMapOpen((prev) => !prev);
    }
  }, [detailView]);

  /** Close Star Map */
  const handleCloseStarMap = useCallback(() => {
    setIsStarMapOpen(false);
  }, []);

  /** Set course from Star Map */
  const handleSetCourse = useCallback((nodeId: string) => {
    setCourseNodeId(nodeId);
    setAutoMoveTarget(nodeId);
    setIsStarMapOpen(false);
  }, []);

  // ══════════════════════════════════════════════
  // NAVBAR → EXIT WORLD + SCROLL TO SECTION
  // ══════════════════════════════════════════════
  useEffect(() => {
    const handleWorldNavigate = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      const sectionId = detail?.sectionId;
      // Exit world mode
      setDetailView(null);
      setInspectedNodeId(null);
      setIsStarMapOpen(false);
      onExit();
      // Scroll to the target section after a short delay
      if (sectionId) {
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            const offset = 80;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const offsetPosition = elementRect - bodyRect - offset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
          }
        }, 150);
      }
    };
    window.addEventListener('world-navigate', handleWorldNavigate);
    return () => window.removeEventListener('world-navigate', handleWorldNavigate);
  }, [onExit]);

  // ══════════════════════════════════════════════
  // GLOBAL B / ESC KEYBOARD HANDLER
  // ══════════════════════════════════════════════
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      // M key: toggle Star Map (only in explore mode, not during transitions)
      if (key === 'm' && phase === 'explore') {
        // Don't toggle Star Map if a detail view is open
        if (!detailView) {
          e.preventDefault();
          setIsStarMapOpen((prev) => !prev);
        }
        return;
      }

      // B or ESC: navigation back
      if (e.key !== 'Escape' && key !== 'b') return;

      // Priority 1: Star Map is open → close it
      if (isStarMapOpen) {
        e.preventDefault();
        setIsStarMapOpen(false);
        return;
      }

      // Priority 2: Detail view is open → close detail, stay in world
      if (detailView) {
        e.preventDefault();
        setDetailView(null);
        setInspectedNodeId(null);
        return;
      }

      // Priority 3: World Mode → exit to portfolio
      if (phase === 'explore') {
        e.preventDefault();
        handleExitWorld();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isStarMapOpen, detailView, phase, handleExitWorld]);

  // ══════════════════════════════════════════════
  // CANVAS PLAYER UPDATE (for Star Map)
  // ══════════════════════════════════════════════
  const handlePlayerUpdate = useCallback((x: number, y: number, angle: number) => {
    playerPosRef.current = { x, y, angle };
  }, []);

  // ══════════════════════════════════════════════
  // HANDLERS
  // ══════════════════════════════════════════════
  const handleTransitionComplete = useCallback(() => setPhase('explore'), []);
  const handleProximityChange = useCallback((nodeId: string | null) => setProximityNodeId(nodeId), []);
  const handleNavigateTo = useCallback((nodeId: string) => setAutoMoveTarget(nodeId), []);
  const handleAutoMoveComplete = useCallback(() => setAutoMoveTarget(null), []);
  const handleDiscoveryChange = useCallback((states: Map<string, DiscoveryState>) => setDiscoveryStates(states), []);

  // Mobile BACK: follows the same navigation hierarchy as keyboard B/ESC
  const handleMobileBack = useCallback(() => {
    if (isStarMapOpen) {
      setIsStarMapOpen(false);
    } else if (detailView) {
      setDetailView(null);
      setInspectedNodeId(null);
    } else if (phase === 'explore') {
      handleExitWorld();
    }
  }, [isStarMapOpen, detailView, phase, handleExitWorld]);

  // ══════════════════════════════════════════════
  // RENDER
  // ══════════════════════════════════════════════
  const hasDetail = detailView !== null;

  return (
    <div
      id="interactive-world"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        backgroundColor: '#030704',
        overflow: 'hidden',
        fontFamily: 'var(--font-family)',
        touchAction: 'none',
        overscrollBehavior: 'none',
      }}
    >
      {/* ── TRANSITION ── */}
      {phase === 'transition' && (
        <WorldTransition onComplete={handleTransitionComplete} />
      )}

      {/* ── EXPLORE (always mounted when not transitioning) ── */}
      {phase === 'explore' && (
        <>
          {/* Canvas — pauses input during detail views */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              filter: hasDetail ? 'blur(2px) brightness(0.6)' : 'none',
              transition: 'filter 0.4s ease',
              pointerEvents: hasDetail ? 'none' : 'auto',
            }}
          >
            <WorldCanvas
              onProximityChange={handleProximityChange}
              onInspectLocation={handleInspectLocation}
              autoMoveToNodeId={autoMoveTarget}
              onAutoMoveComplete={handleAutoMoveComplete}
              isInspectMode={hasDetail}
              prefersReducedMotion={prefersReducedMotion}
              onDiscoveryChange={handleDiscoveryChange}
              focusNodeId={detailView === 'project-orbit' ? 'works' : null}
              onPlayerUpdate={handlePlayerUpdate}
              keysRef={keysRef}
            />
          </div>

          {/* HUD — hidden during detail views and star map */}
          {!hasDetail && !isStarMapOpen && (
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              <div style={{ position: 'relative', width: '100%', height: '100%', pointerEvents: 'auto' }}>
                <WorldHUD
                  proximityNodeId={proximityNodeId}
                  onExitWorld={handleExitWorld}
                  onNavigateTo={handleNavigateTo}
                  onInspectLocation={handleInspectLocation}
                  isMobile={isMobile}
                  discoveryStates={discoveryStates}
                  onEnterOrbit={handleEnterOrbit}
                />
              </div>
            </div>
          )}

          {/* Project Orbit View */}
          {detailView === 'project-orbit' && (
            <ProjectOrbitView
              onClose={handleCloseDetail}
              prefersReducedMotion={prefersReducedMotion}
            />
          )}

          {/* Location Modal — used by About, Skills, Experience, Education, Contact */}
          {detailView === 'location-modal' && inspectedNodeId && (
            <LocationModal
              nodeId={inspectedNodeId}
              onClose={handleCloseDetail}
            />
          )}

          {/* Mobile Controls — joystick + action buttons */}
          {isMobile && !hasDetail && !isStarMapOpen && phase === 'explore' && (
            <MobileControls
              keysRef={keysRef}
              isDisabled={hasDetail || isStarMapOpen}
              onOpenMap={handleToggleStarMap}
              onBack={handleMobileBack}
              onExitWorld={handleExitWorld}
            />
          )}

          {/* Star Map overlay */}
          {isStarMapOpen && (
            <StarMap
              playerPosRef={playerPosRef}
              proximityNodeId={proximityNodeId}
              visitedNodes={visitedNodes}
              courseNodeId={courseNodeId}
              onClose={handleCloseStarMap}
              onSetCourse={handleSetCourse}
              isMobile={isMobile}
            />
          )}
        </>
      )}
    </div>
  );
};
