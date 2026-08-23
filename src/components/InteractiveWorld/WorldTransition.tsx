import React, { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';

interface WorldTransitionProps {
  onComplete: () => void;
}

export const WorldTransition: React.FC<WorldTransitionProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING WORLD PROJECTION...');
  const [telemetry, setTelemetry] = useState<string[]>([]);

  useEffect(() => {
    // Increment progress bar smoothly over 3 seconds
    const duration = 3000;
    const intervalTime = 30;
    const increment = 100 / (duration / intervalTime);

    const telemetryLogs = [
      'LOADING MATRIX ENGINE...',
      'ESTABLISHING NEURAL NAV-MESH...',
      'RENDERING GRID COORDINATES...',
      'LOCATING DEVELOPER DATA NODES...',
      'COMPILING VISHNU.DEV ARCHIVES...',
      'SPAWNING AVATAR FRAMEWORK...',
      'SYSTEM READY.'
    ];

    let currentProgress = 0;
    const timer = setInterval(() => {
      currentProgress += increment;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(timer);
        setTimeout(() => {
          onComplete();
        }, 300);
      }
      setProgress(Math.floor(currentProgress));

      // Update status text based on progress
      const logIndex = Math.floor((currentProgress / 100) * telemetryLogs.length);
      if (logIndex < telemetryLogs.length) {
        setStatusText(telemetryLogs[logIndex]);
      }
    }, intervalTime);

    // Stream telemetry lines in a hacky terminal look
    let logTimer: ReturnType<typeof setTimeout>;
    let logIdx = 0;
    const streamLogs = () => {
      if (logIdx < telemetryLogs.length) {
        setTelemetry((prev) => [...prev, `[OK] ${telemetryLogs[logIdx]}`].slice(-4));
        logIdx++;
        logTimer = setTimeout(streamLogs, 400 + Math.random() * 200);
      }
    };
    streamLogs();

    return () => {
      clearInterval(timer);
      clearTimeout(logTimer);
    };
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: '#030704',
        zIndex: 2000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-primary)',
        fontFamily: 'monospace',
        overflow: 'hidden',
      }}
    >
      {/* Scanline overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 255, 102, 0.08) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03))',
          backgroundSize: '100% 4px, 6px 100%',
          zIndex: 2002,
          pointerEvents: 'none',
        }}
      />

      {/* Pulsing grid rings (Expansion Effect) */}
      <div
        style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          border: '1px solid rgba(0, 255, 102, 0.1)',
          animation: 'expandRing 3s ease-out infinite',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          border: '1px dashed rgba(0, 255, 102, 0.05)',
          animation: 'spin 30s linear infinite',
          pointerEvents: 'none',
        }}
      />

      {/* Main UI HUD Container */}
      <div
        style={{
          width: '90%',
          maxWidth: '500px',
          zIndex: 2005,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          gap: '24px',
          background: 'rgba(5, 12, 8, 0.8)',
          border: '1px solid rgba(0, 255, 102, 0.2)',
          boxShadow: '0 0 40px rgba(0, 255, 102, 0.05), inset 0 0 20px rgba(0, 255, 102, 0.02)',
          padding: '30px',
          borderRadius: '12px',
          backdropFilter: 'blur(10px)',
          textAlign: 'left',
        }}
      >
        {/* Terminal Header */}
        <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', borderBottom: '1px solid rgba(0, 255, 102, 0.15)', paddingBottom: '12px', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-color)' }}>
            <Terminal size={18} className="animate-pulse" />
            <span style={{ fontSize: '0.85rem', fontWeight: 'bold', letterSpacing: '0.1em' }}>VISHNU.DEV // PROJECTION_INIT</span>
          </div>
        </div>

        {/* Cinematic Title */}
        <div style={{ margin: '10px 0' }}>
          <h2
            style={{
              fontSize: '1.8rem',
              fontWeight: 800,
              color: '#fff',
              letterSpacing: '0.15em',
              textShadow: '0 0 10px rgba(0, 255, 102, 0.4)',
              textAlign: 'center',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-family)',
              marginBottom: '4px',
            }}
          >
            Explore Vishnu
          </h2>
          <p
            style={{
              fontSize: '0.9rem',
              color: 'var(--accent-color)',
              textAlign: 'center',
              letterSpacing: '0.3em',
              fontWeight: 500,
              marginBottom: '15px',
            }}
          >
            DEVELOPER JOURNEY
          </p>
        </div>

        {/* Telemetry log stream */}
        <div
          style={{
            background: 'rgba(0, 0, 0, 0.4)',
            border: '1px solid rgba(0, 255, 102, 0.08)',
            padding: '12px 16px',
            borderRadius: '6px',
            minHeight: '90px',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          {telemetry.map((log, index) => (
            <div key={index} style={{ color: log.includes('[OK]') ? 'var(--accent-color)' : 'var(--text-secondary)' }}>
              {log}
            </div>
          ))}
        </div>

        {/* Loading Progress */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <span>{statusText}</span>
            <span className="text-accent">{progress}%</span>
          </div>
          {/* Progress bar container */}
          <div
            style={{
              height: '6px',
              width: '100%',
              backgroundColor: 'rgba(0, 255, 102, 0.05)',
              border: '1px solid rgba(0, 255, 102, 0.15)',
              borderRadius: '3px',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${progress}%`,
                backgroundColor: 'var(--accent-color)',
                boxShadow: '0 0 10px var(--accent-color)',
                transition: 'width 0.1s linear',
              }}
            />
          </div>
        </div>
      </div>

      {/* Skip Button */}
      <button
        onClick={onComplete}
        className="clickable"
        style={{
          position: 'absolute',
          bottom: '40px',
          background: 'rgba(0, 255, 102, 0.05)',
          border: '1px solid rgba(0, 255, 102, 0.3)',
          color: 'var(--accent-color)',
          padding: '8px 24px',
          borderRadius: '50px',
          fontSize: '0.8rem',
          fontWeight: 'bold',
          letterSpacing: '0.15em',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          zIndex: 2010,
          boxShadow: '0 0 15px rgba(0, 255, 102, 0.05)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(0, 255, 102, 0.15)';
          e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 255, 102, 0.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(0, 255, 102, 0.05)';
          e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 255, 102, 0.05)';
        }}
      >
        SKIP INTERACTION // LOAD WORLD
      </button>

      <style>{`
        @keyframes expandRing {
          0% {
            transform: scale(0.6);
            opacity: 0.8;
          }
          100% {
            transform: scale(2.2);
            opacity: 0;
          }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
