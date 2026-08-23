import React, { useRef, useCallback, useEffect } from 'react';
import { Map, ArrowLeft, LogOut } from 'lucide-react';

interface MobileControlsProps {
  /** Ref to the keysPressed object in WorldCanvas — joystick writes directly */
  keysRef: React.MutableRefObject<{ [key: string]: boolean }>;
  /** Whether a detail view or star map is open (disable joystick) */
  isDisabled: boolean;
  /** Open Star Map */
  onOpenMap: () => void;
  /** Back action (follows navigation hierarchy) */
  onBack: () => void;
  /** Exit World Mode */
  onExitWorld: () => void;
}

const JOYSTICK_SIZE = 120;
const KNOB_SIZE = 44;

export const MobileControls: React.FC<MobileControlsProps> = ({
  keysRef,
  isDisabled,
  onOpenMap,
  onBack,
  onExitWorld,
}) => {
  const knobRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchIdRef = useRef<number | null>(null);
  const centerRef = useRef({ x: 0, y: 0 });

  // Update keysRef based on joystick displacement
  const updateKeys = useCallback((dx: number, dy: number) => {
    const deadzone = 10;
    keysRef.current['w'] = dy < -deadzone;
    keysRef.current['s'] = dy > deadzone;
    keysRef.current['a'] = dx < -deadzone;
    keysRef.current['d'] = dx > deadzone;
    keysRef.current['arrowup'] = dy < -deadzone;
    keysRef.current['arrowdown'] = dy > deadzone;
    keysRef.current['arrowleft'] = dx < -deadzone;
    keysRef.current['arrowright'] = dx > deadzone;
  }, [keysRef]);

  // Clear all keys
  const clearKeys = useCallback(() => {
    keysRef.current['w'] = false;
    keysRef.current['s'] = false;
    keysRef.current['a'] = false;
    keysRef.current['d'] = false;
    keysRef.current['arrowup'] = false;
    keysRef.current['arrowdown'] = false;
    keysRef.current['arrowleft'] = false;
    keysRef.current['arrowright'] = false;
  }, [keysRef]);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    if (isDisabled) return;
    e.preventDefault();
    e.stopPropagation();
    touchIdRef.current = e.pointerId;
    const container = containerRef.current;
    if (container) {
      const rect = container.getBoundingClientRect();
      centerRef.current = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, [isDisabled]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (isDisabled || touchIdRef.current !== e.pointerId) return;
    e.preventDefault();

    const dx = e.clientX - centerRef.current.x;
    const dy = e.clientY - centerRef.current.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxDist = JOYSTICK_SIZE / 2 - KNOB_SIZE / 2;

    // Clamp to circle
    const clampedDist = Math.min(dist, maxDist);
    const angle = Math.atan2(dy, dx);
    const clampedX = Math.cos(angle) * clampedDist;
    const clampedY = Math.sin(angle) * clampedDist;

    // Move knob visual
    if (knobRef.current) {
      knobRef.current.style.transform = `translate(${clampedX}px, ${clampedY}px)`;
    }

    // Feed movement input
    updateKeys(clampedX, clampedY);
  }, [isDisabled, updateKeys]);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    if (touchIdRef.current !== e.pointerId) return;
    touchIdRef.current = null;

    // Reset knob visual
    if (knobRef.current) {
      knobRef.current.style.transform = 'translate(0px, 0px)';
    }

    clearKeys();
  }, [clearKeys]);

  // Clean up on unmount
  useEffect(() => {
    return () => clearKeys();
  }, [clearKeys]);

  return (
    <>
      {/* ── VIRTUAL JOYSTICK (lower-left) ── */}
      {!isDisabled && (
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            position: 'fixed',
            bottom: '32px',
            left: '24px',
            width: `${JOYSTICK_SIZE}px`,
            height: `${JOYSTICK_SIZE}px`,
            borderRadius: '50%',
            background: 'rgba(3, 7, 4, 0.6)',
            border: '1.5px solid rgba(0, 255, 102, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            touchAction: 'none',
            zIndex: 250,
            userSelect: 'none',
            backdropFilter: 'blur(4px)',
          }}
        >
          {/* Outer ring */}
          <div
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              border: '1px solid rgba(0, 255, 102, 0.08)',
            }}
          />
          {/* Directional ticks */}
          {[0, 90, 180, 270].map((deg) => (
            <div
              key={deg}
              style={{
                position: 'absolute',
                width: '1px',
                height: '10px',
                background: 'rgba(0, 255, 102, 0.2)',
                transform: `rotate(${deg}deg) translateY(-${JOYSTICK_SIZE / 2 - 8}px)`,
              }}
            />
          ))}
          {/* Knob */}
          <div
            ref={knobRef}
            style={{
              width: `${KNOB_SIZE}px`,
              height: `${KNOB_SIZE}px`,
              borderRadius: '50%',
              background: 'rgba(0, 255, 102, 0.15)',
              border: '2px solid rgba(0, 255, 102, 0.6)',
              boxShadow: '0 0 12px rgba(0, 255, 102, 0.3)',
              transition: 'transform 0.05s linear',
              pointerEvents: 'none',
            }}
          />
        </div>
      )}

      {/* ── ACTION BUTTONS (lower-right) ── */}
      {!isDisabled && (
        <div
          style={{
            position: 'fixed',
            bottom: '32px',
            right: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            zIndex: 250,
          }}
        >
          {/* MAP button */}
          <button
            onClick={onOpenMap}
            className="clickable"
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              background: 'rgba(3, 7, 4, 0.7)',
              border: '1.5px solid rgba(0, 255, 102, 0.3)',
              color: 'var(--accent-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(4px)',
              touchAction: 'manipulation',
            }}
            title="Star Map"
          >
            <Map size={20} />
          </button>

          {/* BACK button */}
          <button
            onClick={onBack}
            className="clickable"
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              background: 'rgba(3, 7, 4, 0.7)',
              border: '1.5px solid rgba(0, 255, 102, 0.3)',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(4px)',
              touchAction: 'manipulation',
            }}
            title="Back"
          >
            <ArrowLeft size={20} />
          </button>

          {/* EXIT button (smaller) */}
          <button
            onClick={onExitWorld}
            className="clickable"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(3, 7, 4, 0.7)',
              border: '1px solid rgba(0, 255, 102, 0.2)',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(4px)',
              touchAction: 'manipulation',
              marginTop: '4px',
            }}
            title="Exit World"
          >
            <LogOut size={14} />
          </button>
        </div>
      )}
    </>
  );
};
