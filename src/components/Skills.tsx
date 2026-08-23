import React from 'react';
import { Code, Smartphone, Globe, Cpu, Wrench } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  description: string;
  skills: string[];
}

export const Skills: React.FC = () => {
  const categories: SkillCategory[] = [
    {
      title: 'Programming Languages',
      icon: <Code size={20} />,
      description: 'Core logic, scripting, and system programming.',
      skills: ['Python', 'Java', 'C', 'Dart', 'JavaScript', 'C++'],
    },
    {
      title: 'Mobile Development',
      icon: <Smartphone size={20} />,
      description: 'Building modern cross-platform and native mobile applications.',
      skills: ['Flutter', 'Android Development', 'Dart UI', 'State Management'],
    },
    {
      title: 'Web & Backend',
      icon: <Globe size={20} />,
      description: 'Creating API services, servers, and interactive frontends.',
      skills: ['HTML5 / CSS3', 'React', 'Node.js', 'Express', 'REST APIs', 'Socket.IO'],
    },
    {
      title: 'Artificial Intelligence',
      icon: <Cpu size={20} />,
      description: 'Integrating LLMs, computer vision, and structured tool routing.',
      skills: ['Gemini API', 'Tool Calling / Agent Routing', 'LLM Integration', 'YOLO (Computer Vision)', 'MATLAB ML'],
    },
    {
      title: 'Development Tools',
      icon: <Wrench size={20} />,
      description: 'Workflows, databases, version control, and debugging.',
      skills: ['Git / GitHub', 'Firebase', 'SQLite / SQL', 'NoSQL', 'MVVM Architecture', 'Debugging'],
    },
  ];

  return (
    <section id="skills" style={{ position: 'relative' }}>
      {/* Background Radial Glow */}
      <div
        style={{
          position: 'absolute',
          bottom: '20%',
          left: '10%',
          width: '450px',
          height: '450px',
          background: 'radial-gradient(circle, rgba(0, 255, 102, 0.03) 0%, rgba(0, 0, 0, 0) 70%)',
          filter: 'blur(45px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <p
          style={{
            color: 'var(--text-secondary)',
            textAlign: 'center',
            fontSize: '1.1rem',
            maxWidth: '600px',
            margin: '-30px auto 50px',
          }}
        >
          A curated view of languages, frameworks, AI services, and developer tools in my workflow.
        </p>

        <div
          className="skills-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '24px',
          }}
        >
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="glass-panel"
              style={{
                padding: '30px',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              {/* Category Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    background: 'rgba(0, 255, 102, 0.06)',
                    border: '1px solid rgba(0, 255, 102, 0.15)',
                    padding: '8px',
                    borderRadius: '8px',
                    color: 'var(--accent-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {cat.icon}
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>{cat.title}</h3>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                {cat.description}
              </p>

              {/* Skills Tags */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  marginTop: 'auto',
                }}
              >
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                      color: 'var(--text-primary)',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                      transition: 'all 0.2s ease',
                    }}
                    className="skill-badge"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skill-badge:hover {
          background: rgba(0, 255, 102, 0.05) !important;
          border-color: rgba(0, 255, 102, 0.25) !important;
          color: var(--accent-color) !important;
          transform: translateY(-1px);
        }
      `}</style>
    </section>
  );
};
