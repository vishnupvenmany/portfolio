import React, { useEffect, useState } from 'react';
import { LogOut, Compass } from 'lucide-react';
import { LOCATION_NODES } from './WorldCanvas';
import type { DiscoveryState } from './WorldCanvas';

interface WorldHUDProps {
  proximityNodeId: string | null;
  onExitWorld: () => void;
  onNavigateTo: (nodeId: string) => void;
  onInspectLocation: (nodeId: string) => void;
  isMobile: boolean;
  discoveryStates?: Map<string, DiscoveryState>;
  onEnterOrbit?: () => void;
}

export const WorldHUD: React.FC<WorldHUDProps> = ({
  proximityNodeId,
  onExitWorld,
  onNavigateTo,
  onInspectLocation,
  isMobile,
  discoveryStates = new Map(),
  onEnterOrbit,
}) => {
  const [showHint, setShowHint] = useState(true);
  const [isNavOpen, setIsNavOpen] = useState(false);

  // Auto-hide the controls hint after 5 seconds
  useEffect(() => {
    const t = setTimeout(() => setShowHint(false), 5000);
    return () => clearTimeout(t);
  }, []);

  // proximityNodeId kept for legacy compatibility (radar, star map)

  return (
    <>
      {/* ── TOP LEFT ── VISHNU.DEV Brand */}
      <div
        style={{
          position: 'absolute',
          top: '20px',
          left: '24px',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
          pointerEvents: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: 'var(--accent-color)',
              boxShadow: '0 0 8px var(--accent-color)',
              animation: 'world-pulse 2s ease-in-out infinite',
            }}
          />
          <span
            style={{
              fontFamily: 'monospace',
              fontSize: '1rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: '#fff',
            }}
          >
            VISHNU<span style={{ color: 'var(--accent-color)' }}>.DEV</span>
          </span>
        </div>
        <span
          style={{
            fontFamily: 'monospace',
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            color: 'var(--text-muted)',
            marginLeft: '16px',
          }}
        >
          // WORLD_MODE_ACTIVE
        </span>
      </div>

      {/* ── TOP RIGHT ── EXIT WORLD button */}
      <div
        style={{
          position: 'absolute',
          top: '20px',
          right: '24px',
          zIndex: 100,
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
        }}
      >
        <button
          onClick={onExitWorld}
          className="clickable"
          style={{
            background: 'rgba(3, 7, 4, 0.85)',
            border: '1px solid rgba(0, 255, 102, 0.35)',
            color: 'var(--text-primary)',
            padding: '8px 18px',
            borderRadius: '6px',
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backdropFilter: 'blur(8px)',
            transition: 'all 0.2s ease',
            boxShadow: '0 0 15px rgba(0, 255, 102, 0.05)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--accent-color)';
            e.currentTarget.style.color = 'var(--accent-color)';
            e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 255, 102, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(0, 255, 102, 0.35)';
            e.currentTarget.style.color = 'var(--text-primary)';
            e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 255, 102, 0.05)';
          }}
        >
          <LogOut size={13} />
          EXIT WORLD
        </button>
      </div>

      {/* ── SIDE NAV ── Collapsible Location Navigator (desktop) */}
      {!isMobile && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            right: '24px',
            transform: 'translateY(-50%)',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '6px',
          }}
        >
          <button
            onClick={() => setIsNavOpen(!isNavOpen)}
            className="clickable"
            style={{
              background: 'rgba(3, 7, 4, 0.85)',
              border: '1px solid rgba(0, 255, 102, 0.25)',
              color: 'var(--accent-color)',
              padding: '6px 12px',
              borderRadius: '6px',
              fontSize: '0.65rem',
              fontWeight: 700,
              letterSpacing: '0.15em',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backdropFilter: 'blur(8px)',
              transition: 'all 0.2s ease',
            }}
          >
            <Compass size={12} />
            {isNavOpen ? 'CLOSE MAP' : 'OPEN MAP'}
          </button>

          {isNavOpen && (
            <div
              style={{
                background: 'rgba(3, 7, 4, 0.92)',
                border: '1px solid rgba(0, 255, 102, 0.2)',
                borderRadius: '10px',
                padding: '16px',
                backdropFilter: 'blur(12px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                minWidth: '180px',
                boxShadow: '0 0 30px rgba(0, 255, 102, 0.05)',
              }}
            >
              <span
                style={{
                  fontSize: '0.6rem',
                  letterSpacing: '0.2em',
                  color: 'var(--text-muted)',
                  marginBottom: '6px',
                  fontFamily: 'monospace',
                }}
              >
                // NAVIGATE_TO
              </span>
              {LOCATION_NODES.map((node) => (
                <button
                  key={node.id}
                  onClick={() => {
                    onNavigateTo(node.id);
                    setIsNavOpen(false);
                  }}
                  className="clickable"
                  style={{
                    background:
                      proximityNodeId === node.id
                        ? 'rgba(0, 255, 102, 0.1)'
                        : 'transparent',
                    border: '1px solid',
                    borderColor:
                      proximityNodeId === node.id
                        ? 'rgba(0, 255, 102, 0.4)'
                        : 'rgba(255, 255, 255, 0.04)',
                    color:
                      proximityNodeId === node.id
                        ? 'var(--accent-color)'
                        : 'var(--text-secondary)',
                    padding: '7px 12px',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.15s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(0, 255, 102, 0.3)';
                    e.currentTarget.style.color = 'var(--accent-color)';
                  }}
                  onMouseLeave={(e) => {
                    if (proximityNodeId !== node.id) {
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)';
                      e.currentTarget.style.color = 'var(--text-secondary)';
                    }
                  }}
                >
                  [{' '}
                  {node.label}
                  {' '}]
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── MOBILE BOTTOM NAV ── Tap to navigate on mobile */}
      {isMobile && (
        <div
          style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 100,
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            padding: '0 16px',
            maxWidth: '100vw',
          }}
        >
          {LOCATION_NODES.map((node) => (
            <button
              key={node.id}
              onClick={() => onNavigateTo(node.id)}
              className="clickable"
              style={{
                background: 'rgba(3, 7, 4, 0.9)',
                border: '1px solid rgba(0, 255, 102, 0.25)',
                color:
                  proximityNodeId === node.id
                    ? 'var(--accent-color)'
                    : 'var(--text-secondary)',
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
              }}
            >
              {node.label}
            </button>
          ))}
        </div>
      )}

      {/* ── BOTTOM CENTRE ── Controls hint (auto-hide, desktop only) */}
      {showHint && !isMobile && (
        <div
          style={{
            position: 'absolute',
            bottom: '28px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(3, 7, 4, 0.8)',
            border: '1px solid rgba(0, 255, 102, 0.15)',
            borderRadius: '50px',
            padding: '8px 20px',
            backdropFilter: 'blur(8px)',
            animation: 'world-fade-in-up 0.5s ease, world-fade-out 0.5s ease 4.5s forwards',
          }}
        >
          <span
            style={{
              fontFamily: 'monospace',
              fontSize: '0.7rem',
              letterSpacing: '0.12em',
              color: 'var(--text-muted)',
            }}
          >
            WASD / ARROWS &nbsp;·&nbsp; <span style={{ color: 'var(--accent-color)' }}>B</span> BACK &nbsp;·&nbsp; <span style={{ color: 'var(--accent-color)' }}>M</span> MAP
          </span>
        </div>
      )}

      {/* ── DISCOVERY PROMPT ── Reusable distance-based contextual UI */}
      {(() => {
        // Find the closest non-far discovery (prefer close > approaching > detected)
        const priority: Record<string, number> = { close: 3, approaching: 2, detected: 1, far: 0 };
        let bestPriority = 0;
        let active: DiscoveryState | null = null;
        for (const state of discoveryStates.values()) {
          const p = priority[state.stage] ?? 0;
          if (p > bestPriority) {
            bestPriority = p;
            active = state;
          }
        }
        if (!active || active.stage === 'far') return null;

        const s: DiscoveryState = active;
        const isWorks = s.nodeId === 'works';

        return (
          <div
            key={`${s.nodeId}-${s.stage}`}
            style={{
              position: 'absolute',
              bottom: isMobile ? '100px' : '90px',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 100,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              transition: 'opacity 0.35s ease',
            }}
          >
            <div
              style={{
                background: 'rgba(3, 7, 4, 0.92)',
                border: `1px solid rgba(0, 255, 102, ${s.stage === 'close' ? '0.5' : '0.3'})`,
                borderRadius: '10px',
                padding: '14px 28px',
                backdropFilter: 'blur(12px)',
                textAlign: 'center',
                boxShadow: `0 0 ${s.stage === 'close' ? '30px' : '20px'} rgba(0, 255, 102, ${s.stage === 'close' ? '0.1' : '0.05'})`,
                minWidth: '200px',
                transition: 'all 0.3s ease',
              }}
            >
              {/* DETECTED stage: signal alert + destination name */}
              {s.stage === 'detected' && (
                <>
                  <p
                    style={{
                      fontSize: '0.6rem',
                      letterSpacing: '0.25em',
                      color: 'var(--text-muted)',
                      marginBottom: '4px',
                      fontFamily: 'monospace',
                    }}
                  >
                    SIGNAL DETECTED
                  </p>
                  <p
                    style={{
                      fontSize: '0.85rem',
                      letterSpacing: '0.15em',
                      color: 'var(--accent-color)',
                      fontWeight: 700,
                      fontFamily: 'monospace',
                    }}
                  >
                    {s.label}
                  </p>
                </>
              )}

              {/* APPROACHING stage: name + sublabel (if available) */}
              {s.stage === 'approaching' && (
                <>
                  <p
                    style={{
                      fontSize: '0.85rem',
                      letterSpacing: '0.15em',
                      color: 'var(--accent-color)',
                      fontWeight: 700,
                      fontFamily: 'monospace',
                      marginBottom: s.sublabel ? '4px' : '0',
                    }}
                  >
                    {s.label}
                  </p>
                  {s.sublabel && (
                    <p
                      style={{
                        fontSize: '0.65rem',
                        color: 'var(--text-muted)',
                        fontFamily: 'monospace',
                        letterSpacing: '0.1em',
                      }}
                    >
                      {s.sublabel}
                    </p>
                  )}
                </>
              )}

              {/* CLOSE stage: full info + action */}
              {s.stage === 'close' && (
                <>
                  <p
                    style={{
                      fontSize: '0.9rem',
                      letterSpacing: '0.15em',
                      color: 'var(--accent-color)',
                      fontWeight: 700,
                      fontFamily: 'monospace',
                      marginBottom: '4px',
                    }}
                  >
                    {s.label}
                  </p>
                  {s.sublabel && (
                    <p
                      style={{
                        fontSize: '0.7rem',
                        color: 'var(--text-secondary)',
                        marginBottom: '6px',
                        fontFamily: 'var(--font-family)',
                      }}
                    >
                      {s.sublabel}
                    </p>
                  )}
                  {s.techs && (
                    <p
                      style={{
                        fontSize: '0.6rem',
                        letterSpacing: '0.1em',
                        color: 'var(--text-muted)',
                        marginBottom: '10px',
                        fontFamily: 'monospace',
                      }}
                    >
                      {s.techs}
                    </p>
                  )}
                  {s.actionLabel && (
                    <button
                      onClick={isWorks ? onEnterOrbit : () => onInspectLocation(s.nodeId)}
                      className="clickable"
                      style={{
                        background: 'var(--accent-color)',
                        color: '#000',
                        border: 'none',
                        padding: '6px 20px',
                        borderRadius: '50px',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {s.actionLabel}
                    </button>
                  )}
                  {!isMobile && (
                    <p
                      style={{
                        fontSize: '0.55rem',
                        color: 'var(--text-muted)',
                        marginTop: '6px',
                        fontFamily: 'monospace',
                      }}
                    >
                      or press <span style={{ color: 'var(--accent-color)' }}>E</span>
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        );
      })()}

      <style>{`
        @keyframes world-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.85); }
        }
        @keyframes world-fade-in-up {
          from { opacity: 0; transform: translateX(-50%) translateY(8px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        @keyframes world-fade-out {
          from { opacity: 1; }
          to   { opacity: 0; pointer-events: none; }
        }
      `}</style>
    </>
  );
};
