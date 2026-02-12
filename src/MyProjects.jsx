import React, { useState } from 'react';
import { Terminal, Shield, Globe, ExternalLink } from 'lucide-react';
import Squares from './Squares';

const ProjectBox = ({
    icon: Icon,
    title,
    period,
    description,
    link,
    theme,
    darkMode
}) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="project-box"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                background: darkMode ? 'rgba(102, 11, 5, 0.4)' : 'rgba(255, 234, 167, 0.5)',
                backdropFilter: 'blur(10px)',
                border: `3px solid ${darkMode ? 'rgba(255, 240, 196, 0.3)' : 'rgba(102, 11, 5, 0.3)'}`,
                borderRadius: '24px',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: link ? 'pointer' : 'default',
                boxShadow: isHovered
                    ? `0 20px 50px ${darkMode ? 'rgba(255, 240, 196, 0.3)' : 'rgba(102, 11, 5, 0.3)'}`
                    : `0 10px 30px ${darkMode ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.1)'}`,
                transform: isHovered ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
                height: '100%'
            }}
            onClick={() => link && window.open(link, '_blank')}
        >
            {/* Glow effect on hover */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `radial-gradient(circle at 50% 50%, ${darkMode ? 'rgba(255, 240, 196, 0.15)' : 'rgba(102, 11, 5, 0.15)'
                        } 0%, transparent 70%)`,
                    opacity: isHovered ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                    pointerEvents: 'none',
                    borderRadius: '24px'
                }}
            />

            {/* Content */}
            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
                {/* Header */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '1rem',
                        marginBottom: '1.5rem',
                        paddingBottom: '1rem',
                        borderBottom: `2px solid ${darkMode ? 'rgba(255, 240, 196, 0.2)' : 'rgba(102, 11, 5, 0.2)'}`
                    }}
                >
                    <div
                        style={{
                            background: darkMode ? '#FFF0C4' : theme.accent,
                            color: darkMode ? theme.accent : '#FFF0C4',
                            padding: '0.75rem',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: `0 4px 12px ${darkMode ? 'rgba(255, 240, 196, 0.3)' : 'rgba(102, 11, 5, 0.3)'}`,
                            flexShrink: 0
                        }}
                    >
                        <Icon size={24} />
                    </div>
                    <div>
                        <h3
                            style={{
                                color: darkMode ? '#FFF0C4' : theme.accent,
                                fontSize: '1.1rem',
                                fontWeight: '700',
                                margin: 0,
                                lineHeight: '1.4'
                            }}
                        >
                            {title}
                        </h3>
                        {period && (
                            <p style={{
                                color: theme.text,
                                fontSize: '0.8rem',
                                opacity: 0.8,
                                marginTop: '0.25rem',
                                fontWeight: '600'
                            }}>
                                {period}
                            </p>
                        )}
                    </div>
                </div>

                {/* Description List */}
                <div
                    style={{
                        color: theme.text,
                        fontSize: '0.95rem',
                        lineHeight: '1.6',
                        flex: 1
                    }}
                >
                    <ul className="space-y-3" style={{ listStyleType: 'none', padding: 0 }}>
                        {description.map((item, index) => (
                            <li key={index} style={{ display: 'flex', gap: '0.5rem' }}>
                                <span style={{ color: darkMode ? '#FFF0C4' : theme.accent }}>•</span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Link Indicator */}
                {link && (
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            marginTop: '1.5rem',
                            paddingTop: '1rem',
                            borderTop: `1px solid ${darkMode ? 'rgba(255, 240, 196, 0.1)' : 'rgba(102, 11, 5, 0.1)'}`,
                            color: darkMode ? '#FFF0C4' : theme.accent,
                            fontWeight: '600',
                            fontSize: '0.9rem',
                            opacity: isHovered ? 1 : 0.8,
                            transition: 'opacity 0.3s ease',
                            justifyContent: 'flex-end'
                        }}
                    >
                        <span>View Project</span>
                        <ExternalLink size={14} />
                    </div>
                )}
            </div>
        </div>
    );
};

const MyProjects = ({ darkMode, theme }) => {
    const projects = [
        {
            icon: Terminal,
            title: 'PortWarden Lite – Lightweight Port Monitoring tool',
            period: 'Jun 2025 – Jul 2025',
            description: [
                'Developed a simplified version of PortWarden focused on quick scans, instant results, and minimal resource usage.',
                'Developed an automated network port-scanning and alerting system (PortWarden) that detects newly opened/closed ports, schedules periodic scans, and sends real-time security alerts.',
                'Designed a clean CLI interface, automatic result formatting, and simple reporting for new learners.'
            ],
            link: 'https://github.com/Bhanu-Nan/PORTWARDEN-LITE'
        },
        {
            icon: Shield,
            title: 'PortWarden – Advanced Network Port Scanner & Alerting System',
            period: 'Mar 2025 – Apr 2025',
            description: [
                'Built a powerful Python-based tool that performs deep port scanning on target machines and identifies open, closed, and filtered ports.',
                'Added features like change detection, new-service alerts, periodic scanning, and optional CVE lookups for vulnerability awareness.',
                'Designed automated logs and an alerting mechanism to notify users whenever new services appear on the network.'
            ],
            link: 'https://github.com/Bhanu-Nan/PORTWARDEN-LITE'
        },
        {
            icon: Globe,
            title: 'Browser Extension – LinkSleuth (Chrome Security Add-on)',
            period: '',
            description: [
                'Built a real-time malicious link extension that analyzes URLs using heuristic rules, domain-age checks, blacklist lookups, and structural risk scoring.',
                'Implemented an instant security popup that warns users before they open suspicious or phishing-prone links, improving browsing safety without slowing performance.',
                'Integrated smart redirect & short-link expansion logic to uncover hidden destinations commonly used in scams, enhancing protection for non-technical users.'
            ],
            link: 'https://github.com' // Placeholder
        }
    ];

    return (
        <section
            id="my-projects"
            className="my-projects-container"
            style={{
                position: 'relative',
                background: theme.bg2,
                overflow: 'hidden'
            }}
        >
            {/* Squares Background */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    zIndex: 0
                }}
            >
                <Squares
                    direction="diagonal"
                    speed={0.5}
                    borderColor={darkMode ? 'rgba(255, 240, 196, 0.1)' : 'rgba(102, 11, 5, 0.1)'}
                    squareSize={50}
                    hoverFillColor={darkMode ? 'rgba(255, 240, 196, 0.05)' : 'rgba(102, 11, 5, 0.05)'}
                    backgroundColor={theme.bg2}
                />
            </div>

            <div
                style={{
                    width: '100%',
                    maxWidth: '1400px',
                    position: 'relative',
                    zIndex: 1
                }}
            >
                {/* Section Title */}
                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                    <h2
                        style={{
                            color: darkMode ? '#FFF0C4' : theme.accent,
                            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                            fontWeight: '800',
                            marginBottom: '1.5rem',
                            textShadow: darkMode ? '0 0 30px rgba(255, 240, 196, 0.3)' : 'none',
                            letterSpacing: '-0.02em'
                        }}
                    >
                        My Projects
                    </h2>
                    <div
                        style={{
                            width: '120px',
                            height: '4px',
                            background: `linear-gradient(90deg, transparent, ${darkMode ? '#FFF0C4' : theme.accent}, transparent)`,
                            margin: '0 auto',
                            borderRadius: '2px'
                        }}
                    />
                </div>

                {/* Projects Grid */}
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <ProjectBox
                            key={index}
                            {...project}
                            theme={theme}
                            darkMode={darkMode}
                        />
                    ))}
                </div>
            </div>

            <style>
                {`
          .my-projects-container {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 6rem 1.5rem;
          }

          .projects-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
            width: 100%;
            margin: 0 auto;
          }

          @media (max-width: 1200px) {
            .projects-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (max-width: 768px) {
            .projects-grid {
              grid-template-columns: 1fr;
            }
          }
        `}
            </style>
        </section>
    );
};

export default MyProjects;
