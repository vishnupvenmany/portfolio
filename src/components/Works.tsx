import { Bot, FolderGit2, Sparkles, Check } from 'lucide-react';

interface Project {
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
  highlighted?: boolean;
}

export const Works: React.FC = () => {
  const projects: Project[] = [
    {
      name: 'Sales Assist / iSmart & iBuddy Chatbot',
      tagline: 'Flutter Mobile App & Tool-Calling AI Assistant',
      problem: 'Sales officers and managers struggled to access real-time operational data (daily sales, field officer locations, leads, dues, and team performance) instantly while in the field, leading to delayed decisions.',
      solution: 'Developed a mobile dashboard in Flutter (MVVM architecture) with a voice-enabled AI chatbot (iBuddy). Rather than generating mock content, it leverages Gemini API tool-calling to convert user natural queries into structured business API calls. This fetches precise company metrics dynamically without data hallucination.',
      technologies: ['Flutter', 'Dart', 'MVVM', 'Gemini API', 'Tool Calling', 'REST APIs', 'Voice Input'],
      features: [
        'Tool-calling API architecture mapping natural language to database endpoints',
        'Voice/Speech-to-text query support for on-the-go queries',
        'Manager-facing team dashboard showing daily sales, targets, visits, leads, and dues',
        'Structured context handling avoiding exposure of confidential credentials',
      ],
      highlighted: true,
    },
    {
      name: 'Traffiq — Smart Traffic Management',
      tagline: 'YOLO Computer Vision & Intelligent Emergency Routing',
      problem: 'High urban congestion levels and lack of dynamic coordinate analysis delay emergency vehicle response times (ambulances, police) during critical windows.',
      solution: 'Designed a real-time smart traffic system that processes video feeds using YOLO computer vision to estimate vehicle density. It overlays live hazards on a Leaflet map via Socket.IO, uses GraphHopper API to dynamically calculate emergency routing, and runs Gemini API to answer admin congestion questions.',
      technologies: ['React', 'Node.js', 'Express', 'Socket.IO', 'YOLO', 'Gemini API', 'GraphHopper API', 'SQLite'],
      features: [
        'YOLO vehicle detection & lane density coordinate calculation',
        'Real-time coordinates synchronization on Leaflet map via Socket.IO websockets',
        'GraphHopper emergency routing comparing alternative route travel times',
        'Role-based dashboards for drivers and city traffic controllers',
      ],
    },
    {
      name: 'LUMO — AI Pet Adoption System',
      tagline: 'Gemini-Powered Matchmaker & Hybrid DB System',
      problem: 'Standard pet adoption search engines rely on basic filter keywords, failing to match pets with user lifestyles, habits, and housing preferences.',
      solution: 'Created an intelligent pet matching web application. It prompts users on lifestyle preferences and uses Gemini API to perform custom matchmaking. Built a hybrid SQL-NoSQL data model to handle structured pet records and dynamic matching attributes.',
      technologies: ['React', 'Clerk Auth', 'Gemini API', 'SQL', 'NoSQL'],
      features: [
        'Custom lifestyle profiling algorithm feeding structured prompts to Gemini API',
        'Clerk authentication integration for user data security',
        'Hybrid SQL-NoSQL architecture for performant, flexible schema storage',
        'Personalized match analytics explaining recommendations',
      ],
    },
    {
      name: 'Placement Cell Automater',
      tagline: 'Automated Student Recruitment Profiler & Notifier',
      problem: 'Recruitment coordination involves manual student form processing, matching candidates with company criteria, and sending out shortlist notices.',
      solution: 'Built a web dashboard automating student recruitment workflows. Features secure administrative controls, custom resume profile matching against company filters, and automatic email triggers alerting shortlisted candidates.',
      technologies: ['React', 'Node.js', 'Firebase', 'Express'],
      features: [
        'Dynamic form input replacing manual student spreadsheet submissions',
        'Auto-filtering queries matching candidate scores with recruiter thresholds',
        'Firebase auth and Firestore backend database integration',
        'Automatic email dispatch system alerts to shortlisted groups',
      ],
    },
  ];

  const highlightedProject = projects.find((p) => p.highlighted);
  const gridProjects = projects.filter((p) => !p.highlighted);

  return (
    <section id="works" style={{ position: 'relative' }}>
      {/* Background Radial Glow */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '-10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(0, 255, 102, 0.03) 0%, rgba(0, 0, 0, 0) 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        <h2 className="section-title">Selected Works</h2>
        <p
          style={{
            color: 'var(--text-secondary)',
            textAlign: 'center',
            fontSize: '1.1rem',
            maxWidth: '600px',
            margin: '-30px auto 50px',
          }}
        >
          A selection of projects that showcase engineering depth, practical AI integration, and mobile development.
        </p>

        {/* Featured Case Study (Full Width) */}
        {highlightedProject && (
          <div
            className="glass-panel case-study-featured"
            style={{
              padding: '40px',
              textAlign: 'left',
              display: 'grid',
              gridTemplateColumns: '1.1fr 0.9fr',
              gap: '40px',
              marginBottom: '40px',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 0 30px rgba(0, 255, 102, 0.05)',
            }}
          >
            {/* Background glowing indicator */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                padding: '6px 16px',
                background: 'var(--accent-color)',
                color: '#000',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                borderBottomLeftRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Sparkles size={12} /> Featured Project
            </div>

            {/* Left side case study */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <h3 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '6px' }}>
                  {highlightedProject.name}
                </h3>
                <p style={{ color: 'var(--accent-color)', fontWeight: 500, fontSize: '1.1rem' }}>
                  {highlightedProject.tagline}
                </p>
              </div>

              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                  The Problem
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  {highlightedProject.problem}
                </p>
              </div>

              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                  The Solution
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  {highlightedProject.solution}
                </p>
              </div>

              {/* Technologies */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
                {highlightedProject.technologies.map((tech) => (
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
            </div>

            {/* Right side key engineering features */}
            <div
              style={{
                background: 'rgba(0, 0, 0, 0.25)',
                border: '1px solid rgba(255, 255, 255, 0.02)',
                padding: '30px',
                borderRadius: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Bot size={20} className="text-accent" /> Key Engineering Features
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {highlightedProject.features.map((feat, idx) => (
                  <li key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <span
                      style={{
                        background: 'rgba(0, 255, 102, 0.1)',
                        color: 'var(--accent-color)',
                        borderRadius: '50%',
                        padding: '2px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginTop: '2px',
                      }}
                    >
                      <Check size={14} />
                    </span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.4' }}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Other Projects Grid */}
        <div
          className="works-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '24px',
          }}
        >
          {gridProjects.map((proj, idx) => (
            <div
              key={idx}
              className="glass-panel"
              style={{
                padding: '32px',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '4px' }}>
                    {proj.name}
                  </h3>
                  <p style={{ color: 'var(--accent-color)', fontWeight: 500, fontSize: '0.85rem' }}>
                    {proj.tagline}
                  </p>
                </div>

                <div style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '10px' }}>
                    <strong>Problem:</strong> {proj.problem}
                  </p>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    <strong>Solution:</strong> {proj.solution}
                  </p>
                </div>
              </div>

              {/* Technologies list */}
              <div style={{ marginTop: '24px' }}>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
                  {proj.technologies.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        color: 'var(--text-secondary)',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <span
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <FolderGit2 size={12} /> Private Repository
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .case-study-featured {
            grid-template-columns: 1fr !important;
            padding: 30px !important;
            gap: 30px !important;
          }
        }
        @media (max-width: 480px) {
          .works-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
