import { Calendar } from 'lucide-react';

interface TimelineEvent {
  role: string;
  organization: string;
  location: string;
  duration: string;
  responsibilities: string[];
  technologies: string[];
}

export const Experience: React.FC = () => {
  const events: TimelineEvent[] = [
    {
      role: 'Machine Learning Trainee',
      organization: 'MATLAB',
      location: 'Online • Remote',
      duration: 'June 2025',
      responsibilities: [
        'Completed intensive hands-on training in MATLAB focused on machine learning model development.',
        'Conducted data analysis, feature engineering, and algorithm selection workflows.',
        'Evaluated model performance and validation metrics for regression and classification tasks.',
      ],
      technologies: ['MATLAB', 'Machine Learning', 'Data Analysis', 'Feature Engineering'],
    },
    {
      role: 'Digital Fabrication Lab Intern',
      organization: 'Fablab CUSAT',
      location: 'Kalamassery, Kerala',
      duration: 'April 2024 – May 2024',
      responsibilities: [
        'Built a motion-following mobile robot using Arduino microcontrollers integrated with real-time sensor feedback.',
        'Acquired practical experience in 3D designing techniques (CAD) and hands-on 3D printing equipment operation.',
        'Collaborated at the CUSAT digital fabrication lab, supported by the KERALA Startup Mission.',
      ],
      technologies: ['Arduino', 'Sensors Integration', '3D Design (CAD)', '3D Printing', 'Robotics'],
    },
  ];

  return (
    <section id="experience" style={{ position: 'relative' }}>
      {/* Background radial glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          right: '-10%',
          width: '450px',
          height: '450px',
          background: 'radial-gradient(circle, rgba(0, 255, 102, 0.03) 0%, rgba(0, 0, 0, 0) 70%)',
          filter: 'blur(45px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        <h2 className="section-title">Development Experience</h2>
        <p
          style={{
            color: 'var(--text-secondary)',
            textAlign: 'center',
            fontSize: '1.1rem',
            maxWidth: '600px',
            margin: '-30px auto 60px',
          }}
        >
          Internships and technical development training that built my engineering foundation.
        </p>

        {/* Timeline container */}
        <div
          style={{
            position: 'relative',
            maxWidth: '800px',
            margin: '0 auto',
            padding: '0 20px',
          }}
        >
          {/* Vertical Center Line */}
          <div
            style={{
              position: 'absolute',
              left: '30px',
              top: '10px',
              bottom: '10px',
              width: '2px',
              background: 'linear-gradient(180deg, var(--accent-color) 0%, rgba(0, 255, 102, 0.1) 100%)',
              boxShadow: '0 0 10px rgba(0, 255, 102, 0.2)',
            }}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '48px',
            }}
          >
            {events.map((ev, idx) => (
              <div
                key={idx}
                style={{
                  position: 'relative',
                  paddingLeft: '50px',
                  textAlign: 'left',
                }}
              >
                {/* Timeline Node Dot */}
                <div
                  style={{
                    position: 'absolute',
                    left: '21px',
                    top: '6px',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    backgroundColor: '#030704',
                    border: '3px solid var(--accent-color)',
                    boxShadow: '0 0 12px var(--accent-color)',
                    zIndex: 1,
                  }}
                />

                {/* Info Card */}
                <div
                  className="glass-panel"
                  style={{
                    padding: '30px',
                    position: 'relative',
                  }}
                >
                  {/* Card Header */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: '8px',
                      marginBottom: '16px',
                    }}
                  >
                    <div>
                      <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '2px' }}>
                        {ev.role}
                      </h3>
                      <p style={{ color: 'var(--accent-color)', fontWeight: 600, fontSize: '0.95rem' }}>
                        {ev.organization}
                      </p>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.85rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <Calendar size={14} />
                      <span>{ev.duration}</span>
                      <span style={{ margin: '0 4px' }}>•</span>
                      <span>{ev.location}</span>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <ul
                    style={{
                      listStyle: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                      marginBottom: '24px',
                    }}
                  >
                    {ev.responsibilities.map((resp, bIdx) => (
                      <li key={bIdx} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                        <span style={{ color: 'var(--accent-color)', marginTop: '4px' }}>▪</span>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
                          {resp}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {ev.technologies.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          background: 'rgba(0, 255, 102, 0.05)',
                          border: '1px solid rgba(0, 255, 102, 0.15)',
                          color: 'var(--accent-color)',
                          padding: '3px 10px',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
