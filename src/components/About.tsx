import { BookOpen, Award } from 'lucide-react';

export const About: React.FC = () => {
  const achievements = [
    {
      title: 'State Level 3rd Prize',
      subtitle: 'World Robotic Olympiad (2017)',
      description: 'Competed in robotics engineering challenges building autonomous lego-based machines.',
    },
    {
      title: 'Hack Europa & Make a Ton',
      subtitle: 'Hackathon Participation & Builds',
      description: 'Engaged in fast-paced software prototyping, building innovative solutions within multi-disciplinary teams.',
    },
    {
      title: 'Luftetaar & Foundation Course in Robotics',
      subtitle: 'Technical Certifications',
      description: 'Certified coursework and project-based validation in automated control systems and electronics.',
    },
  ];

  return (
    <section id="about" style={{ position: 'relative' }}>
      {/* Background Radial Glow */}
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(0, 255, 102, 0.04) 0%, rgba(0, 0, 0, 0) 70%)',
          filter: 'blur(30px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div
          className="about-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '48px',
            alignItems: 'start',
            marginTop: '20px',
          }}
        >
          {/* Left Column: Biography & Education */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div style={{ textAlign: 'left' }}>
              <h3
                style={{
                  fontSize: '1.8rem',
                  fontWeight: 600,
                  marginBottom: '16px',
                }}
              >
                Building Software with Purpose
              </h3>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '1.05rem',
                  lineHeight: '1.7',
                  marginBottom: '16px',
                }}
              >
                I am Vishnu, a software developer and AI enthusiast currently studying Information Technology. I focus on creating software that bridges backend API engineering, machine learning models, and smooth client-facing applications.
              </p>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '1.05rem',
                  lineHeight: '1.7',
                }}
              >
                Whether integrating Gemini for voice-enabled assistant services or configuring computer vision tracking interfaces, I value clean architecture (like MVVM) and robust business data validation.
              </p>
            </div>

            {/* Education Glass Box */}
            <div
              className="glass-panel"
              style={{
                padding: '28px',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  color: 'var(--accent-color)',
                  marginBottom: '16px',
                }}
              >
                <BookOpen size={22} />
                <h4 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Education</h4>
              </div>
              <h5 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '4px' }}>
                BTech in Information Technology
              </h5>
              <p style={{ color: 'var(--text-primary)', fontSize: '0.95rem', marginBottom: '8px' }}>
                Cochin University of Science and Technology (CUSAT)
              </p>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  color: 'var(--text-muted)',
                  fontSize: '0.85rem',
                }}
              >
                <span>Kalamassery, Kerala</span>
                <span>2023 – March 2026 (Expected)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Achievements */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', textAlign: 'left' }}>
            <h3
              style={{
                fontSize: '1.8rem',
                fontWeight: 600,
                marginBottom: '10px',
              }}
            >
              Achievements & Experience
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {achievements.map((ach, idx) => (
                <div
                  key={idx}
                  className="glass-panel"
                  style={{
                    padding: '20px 24px',
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'flex-start',
                  }}
                >
                  <div
                    style={{
                      background: 'rgba(0, 255, 102, 0.08)',
                      border: '1px solid rgba(0, 255, 102, 0.2)',
                      padding: '10px',
                      borderRadius: '12px',
                      color: 'var(--accent-color)',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Award size={20} />
                  </div>
                  <div>
                    <h4
                      style={{
                        fontSize: '1.05rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        marginBottom: '2px',
                      }}
                    >
                      {ach.title}
                    </h4>
                    <p
                      style={{
                        color: 'var(--accent-color)',
                        fontSize: '0.85rem',
                        fontWeight: 500,
                        marginBottom: '6px',
                      }}
                    >
                      {ach.subtitle}
                    </p>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                      {ach.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </section>
  );
};
