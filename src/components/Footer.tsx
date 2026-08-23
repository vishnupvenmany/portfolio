import React from 'react';
import { Mail } from 'lucide-react';

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer
      style={{
        borderTop: '1px solid rgba(0, 255, 102, 0.08)',
        background: 'rgba(3, 7, 4, 0.95)',
        padding: '40px 0',
        marginTop: '60px',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
        }}
      >
        {/* Brand */}
        <div style={{ textAlign: 'center' }}>
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            style={{
              fontSize: '1.4rem',
              fontWeight: 800,
              letterSpacing: '-0.02em',
            }}
          >
            VISHNU<span className="text-accent">.</span>
          </a>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '6px' }}>
            Software Developer & AI Enthusiast
          </p>
        </div>

        {/* Social Icons */}
        <div
          style={{
            display: 'flex',
            gap: '20px',
            alignItems: 'center',
          }}
        >
          <a
            href="https://github.com/vishnupvenmany"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--text-secondary)' }}
            className="footer-social-link"
          >
            <GithubIcon size={20} />
          </a>
          <a
            href="https://linkedin.com/in/vishnu-pvenmany-45808"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--text-secondary)' }}
            className="footer-social-link"
          >
            <LinkedinIcon size={20} />
          </a>
          <a
            href="mailto:vishnupvenmany@gmail.com"
            style={{ color: 'var(--text-secondary)' }}
            className="footer-social-link"
          >
            <Mail size={20} />
          </a>
        </div>

        {/* Copyright */}
        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.8rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.03)',
            paddingTop: '20px',
            width: '100%',
            textAlign: 'center',
          }}
        >
          © {currentYear} Vishnu. All rights reserved.
        </p>
      </div>

      <style>{`
        .footer-social-link:hover {
          color: var(--accent-color) !important;
          transform: translateY(-2px);
        }
      `}</style>
    </footer>
  );
};
