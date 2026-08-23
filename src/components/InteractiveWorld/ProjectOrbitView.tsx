import React from 'react';
import { ExternalLink } from 'lucide-react';

interface ProjectOrbitViewProps {
  onClose: () => void;
  prefersReducedMotion: boolean;
}

export const ProjectOrbitView: React.FC<ProjectOrbitViewProps> = ({
  onClose,
  prefersReducedMotion,
}) => {
  // B/ESC close handled globally by InteractiveWorld — no local handler needed

  const animDuration = prefersReducedMotion ? '0.15s' : '0.4s';

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        animation: `orbit-fade-in ${animDuration} cubic-bezier(0.4, 0, 0.2, 1)`,
      }}
    >
      {/* Backdrop — translucent, preserves space behind */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(3, 7, 4, 0.75)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
        }}
      />

      {/* Project panel */}
      <div
        style={{
          position: 'relative',
          zIndex: 501,
          width: '100%',
          maxWidth: '860px',
          maxHeight: '90vh',
          overflowY: 'auto',
          margin: '0 20px',
          background: 'rgba(5, 12, 8, 0.92)',
          border: '1px solid rgba(0, 255, 102, 0.25)',
          borderRadius: '16px',
          boxShadow: '0 0 60px rgba(0, 255, 102, 0.06), inset 0 0 30px rgba(0, 255, 102, 0.02)',
          backdropFilter: 'blur(16px)',
          padding: '40px',
          animation: `orbit-panel-in ${animDuration} cubic-bezier(0.4, 0, 0.2, 1) 0.1s both`,
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '32px',
            paddingBottom: '20px',
            borderBottom: '1px solid rgba(0, 255, 102, 0.12)',
          }}
        >
          <div>
            <p
              style={{
                fontFamily: 'monospace',
                fontSize: '0.65rem',
                letterSpacing: '0.2em',
                color: 'var(--text-muted)',
                marginBottom: '4px',
              }}
            >
              // PROJECT_ORBIT — iBUDDY
            </p>
            <h2
              style={{
                fontSize: 'clamp(1.8rem, 4vw, 2.4rem)',
                fontWeight: 800,
                letterSpacing: '0.05em',
                color: '#fff',
              }}
            >
              iBUDDY
            </h2>
            <p
              style={{
                fontSize: '1rem',
                color: 'var(--accent-color)',
                fontWeight: 500,
                marginTop: '4px',
              }}
            >
              AI-powered sales assistant
            </p>
          </div>

          <button
            onClick={onClose}
            className="clickable"
            style={{
              background: 'rgba(0, 255, 102, 0.05)',
              border: '1px solid rgba(0, 255, 102, 0.25)',
              color: 'var(--text-secondary)',
              padding: '8px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.05em',
              transition: 'all 0.2s ease',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--accent-color)';
              e.currentTarget.style.borderColor = 'var(--accent-color)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.borderColor = 'rgba(0, 255, 102, 0.25)';
            }}
          >
            B / ESC — RETURN
          </button>
        </div>

        {/* Project Overview */}
        <section style={{ marginBottom: '28px' }}>
          <h3
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              color: 'var(--accent-color)',
              fontFamily: 'monospace',
              marginBottom: '12px',
            }}
          >
            PROJECT OVERVIEW
          </h3>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '0.95rem',
              lineHeight: 1.7,
            }}
          >
            Sales Assist / iSmart &amp; iBuddy Chatbot — a Flutter mobile dashboard with a
            voice-enabled AI chatbot that leverages Gemini API tool-calling to convert natural
            language queries into structured business API calls.
          </p>
        </section>

        {/* Problem */}
        <section style={{ marginBottom: '28px' }}>
          <h3
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              color: 'var(--accent-color)',
              fontFamily: 'monospace',
              marginBottom: '12px',
            }}
          >
            PROBLEM
          </h3>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '0.95rem',
              lineHeight: 1.7,
            }}
          >
            Sales officers and managers struggled to access real-time operational data (daily
            sales, field officer locations, leads, dues, and team performance) instantly while
            in the field, leading to delayed decisions.
          </p>
        </section>

        {/* Solution */}
        <section style={{ marginBottom: '28px' }}>
          <h3
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              color: 'var(--accent-color)',
              fontFamily: 'monospace',
              marginBottom: '12px',
            }}
          >
            SOLUTION
          </h3>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '0.95rem',
              lineHeight: 1.7,
            }}
          >
            Developed a mobile dashboard in Flutter (MVVM architecture) with a voice-enabled AI
            chatbot (iBuddy). Rather than generating mock content, it leverages Gemini API
            tool-calling to convert user natural queries into structured business API calls.
            This fetches precise company metrics dynamically without data hallucination.
          </p>
        </section>

        {/* Technologies */}
        <section style={{ marginBottom: '28px' }}>
          <h3
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              color: 'var(--accent-color)',
              fontFamily: 'monospace',
              marginBottom: '12px',
            }}
          >
            TECHNOLOGIES
          </h3>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['Flutter', 'Dart', 'MVVM', 'Gemini API', 'Tool Calling', 'REST APIs', 'Voice Input'].map((tech) => (
              <span
                key={tech}
                style={{
                  background: 'rgba(0, 255, 102, 0.05)',
                  border: '1px solid rgba(0, 255, 102, 0.15)',
                  color: 'var(--accent-color)',
                  padding: '4px 12px',
                  borderRadius: '50px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Features */}
        <section style={{ marginBottom: '28px' }}>
          <h3
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              color: 'var(--accent-color)',
              fontFamily: 'monospace',
              marginBottom: '12px',
            }}
          >
            KEY FEATURES
          </h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              'Tool-calling API architecture mapping natural language to database endpoints',
              'Voice/Speech-to-text query support for on-the-go queries',
              'Manager-facing team dashboard showing daily sales, targets, visits, leads, and dues',
              'Structured context handling avoiding exposure of confidential credentials',
            ].map((feat, idx) => (
              <li key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <span
                  style={{
                    color: 'var(--accent-color)',
                    marginTop: '3px',
                    flexShrink: 0,
                  }}
                >
                  ▪
                </span>
                <span
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem',
                    lineHeight: 1.5,
                  }}
                >
                  {feat}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Links placeholder — no invented URLs */}
        <section
          style={{
            paddingTop: '20px',
            borderTop: '1px solid rgba(0, 255, 102, 0.08)',
          }}
        >
          <h3
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              color: 'var(--accent-color)',
              fontFamily: 'monospace',
              marginBottom: '12px',
            }}
          >
            LINKS
          </h3>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              href="#works"
              onClick={(e) => {
                e.preventDefault();
                onClose();
              }}
              className="clickable"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(0, 255, 102, 0.05)',
                border: '1px solid rgba(0, 255, 102, 0.2)',
                color: 'var(--text-secondary)',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '0.8rem',
                fontWeight: 600,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-color)';
                e.currentTarget.style.color = 'var(--accent-color)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 255, 102, 0.2)';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              <ExternalLink size={14} />
              View in Full Portfolio
            </a>
          </div>
        </section>
      </div>

      <style>{`
        @keyframes orbit-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes orbit-panel-in {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
};
