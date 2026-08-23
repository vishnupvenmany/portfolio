import React, { useState } from 'react';
import { Mail, FileText, Send, CheckCircle } from 'lucide-react';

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

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success'>('idle');

  const contactLinks = [
    {
      label: 'Email',
      value: 'vishnupvenmany@gmail.com',
      href: 'mailto:vishnupvenmany@gmail.com',
      icon: <Mail size={20} />,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/vishnu-pvenmany-45808',
      href: 'https://linkedin.com/in/vishnu-pvenmany-45808',
      icon: <LinkedinIcon size={20} />,
    },
    {
      label: 'GitHub',
      value: 'github.com/vishnupvenmany',
      href: 'https://github.com/vishnupvenmany',
      icon: <GithubIcon size={20} />,
    },
    {
      label: 'Resume',
      value: 'Download PDF Resume',
      href: '/resume.pdf',
      icon: <FileText size={20} />,
      download: true,
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormState('sending');
    setTimeout(() => {
      setFormState('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormState('idle'), 4000);
    }, 1200);
  };

  return (
    <section id="contact" style={{ position: 'relative' }}>
      {/* Background Radial Glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(0, 255, 102, 0.04) 0%, rgba(0, 0, 0, 0) 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        <h2 className="section-title">Get In Touch</h2>

        {/* Large Typographic CTA */}
        <h3
          style={{
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            marginBottom: '60px',
            textAlign: 'center',
          }}
        >
          Let's build <span className="text-accent">something useful.</span>
        </h3>

        <div
          className="contact-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: '40px',
            alignItems: 'start',
            textAlign: 'left',
          }}
        >
          {/* Left Column: Direct Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {contactLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                download={link.download}
                className="glass-panel contact-link-card"
                style={{
                  padding: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  width: '100%',
                }}
              >
                <div
                  style={{
                    background: 'rgba(0, 255, 102, 0.06)',
                    border: '1px solid rgba(0, 255, 102, 0.15)',
                    padding: '12px',
                    borderRadius: '12px',
                    color: 'var(--accent-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {link.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>
                    {link.label}
                  </h4>
                  <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', wordBreak: 'break-all' }}>
                    {link.value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Right Column: Contact Form */}
          <div className="glass-panel" style={{ padding: '36px' }}>
            {formState === 'success' ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: '280px',
                  textAlign: 'center',
                  gap: '16px',
                }}
              >
                <div style={{ color: 'var(--accent-color)', animation: 'scaleUp 0.3s ease' }}>
                  <CheckCircle size={56} />
                </div>
                <h4 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Message Sent!</h4>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '280px' }}>
                  Thanks for reaching out, Vishnu. I will get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label htmlFor="name" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    style={{
                      background: 'rgba(0, 0, 0, 0.2)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      fontSize: '0.95rem',
                      outline: 'none',
                      transition: 'border-color 0.2s ease',
                    }}
                    className="form-input"
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label htmlFor="email" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    style={{
                      background: 'rgba(0, 0, 0, 0.2)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      fontSize: '0.95rem',
                      outline: 'none',
                      transition: 'border-color 0.2s ease',
                    }}
                    className="form-input"
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label htmlFor="message" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can I help you?"
                    style={{
                      background: 'rgba(0, 0, 0, 0.2)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      fontSize: '0.95rem',
                      outline: 'none',
                      transition: 'border-color 0.2s ease',
                      resize: 'none',
                    }}
                    className="form-input"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState === 'sending'}
                  className="btn-primary"
                  style={{
                    justifyContent: 'center',
                    marginTop: '10px',
                    cursor: formState === 'sending' ? 'not-allowed' : 'pointer',
                    opacity: formState === 'sending' ? 0.7 : 1,
                  }}
                >
                  {formState === 'sending' ? 'Sending...' : 'Send Message'} <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .form-input:focus {
          border-color: var(--accent-color) !important;
          box-shadow: 0 0 10px rgba(0, 255, 102, 0.1);
        }
        .contact-link-card:hover {
          transform: translateY(-2px);
        }
        @media (max-width: 820px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
        @keyframes scaleUp {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
};
