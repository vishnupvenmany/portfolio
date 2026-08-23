import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavItem {
  label: string;
  id: string;
}

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems: NavItem[] = [
    { label: 'Home', id: 'home' },
    { label: 'Works', id: 'works' },
    { label: 'Experience', id: 'experience' },
    { label: 'Skills', id: 'skills' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  // Scroll spy to detect active section and header sticky appearance
  useEffect(() => {
    const handleScroll = () => {
      // Background styling
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check current visible section
      const scrollPosition = window.scrollY + 200; // Offset for trigger point

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    // If World Mode is active, dispatch event so it can exit first
    const worldEl = document.getElementById('interactive-world');
    if (worldEl) {
      window.dispatchEvent(new CustomEvent('world-navigate', { detail: { sectionId: id } }));
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className="glass-navbar"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '80px',
          display: 'flex',
          alignItems: 'center',
          zIndex: 1000,
          borderBottom: isScrolled ? '1px solid rgba(0, 255, 102, 0.15)' : '1px solid rgba(255, 255, 255, 0.03)',
          background: isScrolled ? 'rgba(3, 7, 4, 0.85)' : 'transparent',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          transition: 'all 0.3s ease',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            style={{
              fontSize: '1.6rem',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            VISHNU<span className="text-accent">.</span>
          </a>

          {/* Desktop Nav Items */}
          <nav
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '32px',
            }}
            className="desktop-nav"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                style={{
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  position: 'relative',
                  color: activeSection === item.id ? 'var(--accent-color)' : 'var(--text-secondary)',
                  transition: 'color 0.2s ease',
                }}
              >
                {item.label}
                {activeSection === item.id && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '-6px',
                      left: '0',
                      right: '0',
                      height: '2px',
                      backgroundColor: 'var(--accent-color)',
                      boxShadow: '0 0 8px var(--accent-color)',
                      borderRadius: '4px',
                    }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Contact Me CTA */}
          <div
            style={{
              display: 'none',
              alignItems: 'center',
            }}
            className="desktop-cta"
          >
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="btn-secondary"
              style={{
                padding: '8px 20px',
                fontSize: '0.9rem',
                borderRadius: '50px',
              }}
            >
              Contact me <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-primary)',
              cursor: 'pointer',
            }}
            className="mobile-toggle"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        style={{
          position: 'fixed',
          top: '80px',
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(3, 7, 4, 0.98)',
          zIndex: 999,
          display: isMobileMenuOpen ? 'flex' : 'none',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '40px',
          borderTop: '1px solid rgba(0, 255, 102, 0.1)',
          animation: 'fadeIn 0.3s ease',
        }}
      >
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => handleNavClick(e, item.id)}
            style={{
              fontSize: '1.8rem',
              fontWeight: 600,
              color: activeSection === item.id ? 'var(--accent-color)' : 'var(--text-secondary)',
            }}
          >
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, 'contact')}
          className="btn-primary"
          style={{
            marginTop: '20px',
            fontSize: '1.1rem',
          }}
        >
          Contact me <ArrowUpRight size={18} />
        </a>
      </div>

      <style>{`
        @media (min-width: 769px) {
          .desktop-nav {
            display: flex !important;
          }
          .desktop-cta {
            display: flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
};
