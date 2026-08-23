import React from 'react';
import { X } from 'lucide-react';
import { Works } from '../Works';
import { Experience } from '../Experience';
import { Skills } from '../Skills';
import { About } from '../About';
import { Contact } from '../Contact';

interface LocationModalProps {
  nodeId: string;
  onClose: () => void;
}

const SECTION_LABELS: Record<string, string> = {
  home: 'HOME BASE',
  about: 'ABOUT',
  education: 'EDUCATION',
  skills: 'SKILLS',
  experience: 'EXPERIENCE',
  works: 'WORKS',
  contact: 'CONTACT',
};

const SECTION_SUBTITLES: Record<string, string> = {
  home: 'Central Reactor',
  about: 'Developer Profile',
  education: 'Academic Archives',
  skills: 'Technology Stack',
  experience: 'Development Timeline',
  works: 'Project Database',
  contact: 'Communications Uplink',
};

export const LocationModal: React.FC<LocationModalProps> = ({ nodeId, onClose }) => {
  // B/ESC close handled globally by InteractiveWorld — no local handler needed

  // Render inline content for Home and Education (no dedicated section component)
  const renderContent = () => {
    switch (nodeId) {
      case 'home':
        return (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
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
              }}
            >
              ⚡ Starting Point
            </div>
            <h2
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                marginBottom: '12px',
              }}
            >
              VISHNU
            </h2>
            <p
              style={{
                fontSize: '1.2rem',
                color: 'var(--accent-color)',
                fontWeight: 500,
                marginBottom: '24px',
              }}
            >
              Software Developer &amp; AI Enthusiast
            </p>
            <p
              style={{
                color: 'var(--text-secondary)',
                maxWidth: '540px',
                margin: '0 auto',
                lineHeight: 1.7,
                fontSize: '1rem',
              }}
            >
              I design and build practical mobile applications, APIs, and AI-powered solutions.
              Eager to solve real-world problems through clean architecture and intelligent engineering.
            </p>
          </div>
        );

      case 'education':
        return (
          <div style={{ maxWidth: '700px', margin: '0 auto', padding: '20px 0' }}>
            <div
              className="glass-panel"
              style={{ padding: '32px', textAlign: 'left' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  color: 'var(--accent-color)',
                  marginBottom: '20px',
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>🎓</span>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Academic Background</h3>
              </div>

              <h4 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '6px' }}>
                BTech in Information Technology
              </h4>
              <p
                style={{
                  color: 'var(--accent-color)',
                  fontWeight: 600,
                  fontSize: '1rem',
                  marginBottom: '12px',
                }}
              >
                Cochin University of Science and Technology (CUSAT)
              </p>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  color: 'var(--text-muted)',
                  fontSize: '0.9rem',
                  marginBottom: '24px',
                }}
              >
                <span>📍 Kalamassery, Kerala</span>
                <span>📅 2023 – March 2026 (Expected)</span>
              </div>

              <div
                style={{
                  borderTop: '1px solid rgba(0, 255, 102, 0.1)',
                  paddingTop: '20px',
                  marginTop: '8px',
                }}
              >
                <h4
                  style={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    marginBottom: '12px',
                    color: 'var(--text-primary)',
                  }}
                >
                  Key Focus Areas
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {[
                    'Software Engineering',
                    'Artificial Intelligence',
                    'Mobile Development',
                    'Data Structures & Algorithms',
                    'Database Systems',
                    'Computer Networks',
                  ].map((area) => (
                    <span
                      key={area}
                      style={{
                        background: 'rgba(0, 255, 102, 0.05)',
                        border: '1px solid rgba(0, 255, 102, 0.15)',
                        color: 'var(--accent-color)',
                        padding: '4px 12px',
                        borderRadius: '50px',
                        fontSize: '0.8rem',
                        fontWeight: 500,
                      }}
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'works':
        return <Works />;

      case 'skills':
        return <Skills />;

      case 'experience':
        return <Experience />;

      case 'about':
        return <About />;

      case 'contact':
        return <Contact />;

      default:
        return null;
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 500,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '0',
        animation: 'modal-fade-in 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(3, 7, 4, 0.88)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      />

      {/* Modal panel */}
      <div
        style={{
          position: 'relative',
          zIndex: 501,
          width: '100%',
          maxWidth: '1100px',
          maxHeight: '100vh',
          overflowY: 'auto',
          padding: '80px 24px 40px',
          scrollbarWidth: 'thin',
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 502,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'rgba(3, 7, 4, 0.95)',
            borderBottom: '1px solid rgba(0, 255, 102, 0.15)',
            padding: '16px 0',
            marginBottom: '32px',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div>
            <p
              style={{
                fontFamily: 'monospace',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                color: 'var(--accent-color)',
                marginBottom: '2px',
              }}
            >
              // {SECTION_SUBTITLES[nodeId] || 'SYSTEM_DATA'}
            </p>
            <h2
              style={{
                fontSize: '1.6rem',
                fontWeight: 800,
                letterSpacing: '0.05em',
              }}
            >
              {SECTION_LABELS[nodeId] || nodeId.toUpperCase()}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="clickable"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(0, 255, 102, 0.05)',
              border: '1px solid rgba(0, 255, 102, 0.25)',
              color: 'var(--text-secondary)',
              padding: '8px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.05em',
              transition: 'all 0.2s ease',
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
            <X size={14} />
            CLOSE &amp; RETURN
          </button>
        </div>

        {/* Section Content */}
        <div
          style={{
            animation: 'modal-content-in 0.4s cubic-bezier(0.4, 0, 0.2, 1) 0.1s both',
          }}
        >
          {renderContent()}
        </div>
      </div>

      <style>{`
        @keyframes modal-fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes modal-content-in {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
