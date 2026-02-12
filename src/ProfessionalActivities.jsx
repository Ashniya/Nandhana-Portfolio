import React, { useState } from 'react';
import { Code, PenTool, ExternalLink } from 'lucide-react';
import Typewriter from './Typewriter';
import Squares from './Squares';

const ActivityBox = ({
    icon: Icon,
    title,
    description,
    link,
    theme,
    darkMode
}) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="activity-box"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                background: darkMode ? 'rgba(102, 11, 5, 0.4)' : 'rgba(255, 234, 167, 0.5)',
                backdropFilter: 'blur(10px)',
                border: `3px solid ${darkMode ? 'rgba(255, 240, 196, 0.3)' : 'rgba(102, 11, 5, 0.3)'}`,
                borderRadius: '24px',
                padding: '2.5rem',
                minHeight: '350px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: link ? 'pointer' : 'default',
                boxShadow: isHovered
                    ? `0 20px 50px ${darkMode ? 'rgba(255, 240, 196, 0.3)' : 'rgba(102, 11, 5, 0.3)'}`
                    : `0 10px 30px ${darkMode ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.1)'}`,
                transform: isHovered ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)'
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
            <div style={{ position: 'relative', zIndex: 1 }}>
                {/* Icon and Title */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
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
                            boxShadow: `0 4px 12px ${darkMode ? 'rgba(255, 240, 196, 0.3)' : 'rgba(102, 11, 5, 0.3)'}`
                        }}
                    >
                        <Icon size={28} />
                    </div>
                    <h3
                        style={{
                            color: darkMode ? '#FFF0C4' : theme.accent,
                            fontSize: '1.5rem',
                            fontWeight: '700',
                            margin: 0,
                            flex: 1
                        }}
                    >
                        {title}
                    </h3>
                </div>

                {/* Description with Typewriter */}
                <div
                    style={{
                        color: theme.text,
                        fontSize: '1.1rem',
                        lineHeight: '1.8',
                        minHeight: '180px',
                        marginBottom: link ? '1rem' : 0
                    }}
                >
                    <Typewriter
                        text={description}
                        speed={25}
                        delay={300}
                        style={{ display: 'block' }}
                    />
                </div>

                {/* Link Indicator (if link exists) */}
                {link && (
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            marginTop: 'auto',
                            color: darkMode ? '#FFF0C4' : theme.accent,
                            fontWeight: '600',
                            fontSize: '0.95rem',
                            opacity: isHovered ? 1 : 0.8,
                            transition: 'opacity 0.3s ease'
                        }}
                    >
                        <span>Visit Dashboard</span>
                        <ExternalLink size={16} />
                    </div>
                )}
            </div>
        </div>
    );
};

const ProfessionalActivities = ({ darkMode, theme }) => {
    const activities = {
        box1: {
            icon: Code,
            emoji: '🏆',
            title: 'Competitive Programming & Hackathons',
            description: 'I practice competitive programming to strengthen logical reasoning, algorithmic thinking, and problem-solving skills. This helps me write efficient code and analyze systems with precision, which directly supports my cybersecurity work.'
        },
        box2: {
            icon: PenTool,
            emoji: '✍️',
            title: 'Blog & Technical Writing',
            description: 'I document my cybersecurity learning journey through structured technical writing. My blog focuses on breaking down cyber attacks, explaining how they work, and outlining defensive strategies in a clear and practical manner.',
            link: 'https://hashnode.com/6943b5ccb2d1faa9592547e6/dashboard'
        }
    };

    return (
        <section
            className="professional-activities-container"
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
                    backgroundColor={theme.bg2} // Pass theme background color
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
                        Professional Activities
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

                {/* Activities Grid */}
                <div className="activities-grid">
                    <ActivityBox
                        icon={activities.box1.icon}
                        title={`${activities.box1.emoji} ${activities.box1.title}`}
                        description={activities.box1.description}
                        theme={theme}
                        darkMode={darkMode}
                    />
                    <ActivityBox
                        icon={activities.box2.icon}
                        title={`${activities.box2.emoji} ${activities.box2.title}`}
                        description={activities.box2.description}
                        link={activities.box2.link}
                        theme={theme}
                        darkMode={darkMode}
                    />
                </div>
            </div>

            <style>
                {`
          .professional-activities-container {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 6rem 1.5rem;
          }

          .activities-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 3rem;
            width: 100%;
            margin: 0 auto;
          }

          @media (max-width: 968px) {
            .activities-grid {
              grid-template-columns: 1fr;
              gap: 2rem;
            }
          }
        `}
            </style>
        </section>
    );
};

export default ProfessionalActivities;
