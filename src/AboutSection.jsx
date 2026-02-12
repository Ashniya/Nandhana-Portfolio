import React, { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { Terminal, Shield, Target, Lock } from 'lucide-react';
import MagicBento, { ParticleCard } from './MagicBento';

// AnimatedSection Component
const AnimatedSection = ({ children, className = '', delay = 0, direction = 'up' }) => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            setIsVisible(true);
                        }, delay);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, [delay]);

    const getTransformClass = () => {
        if (isVisible) return 'opacity-100 translate-x-0 translate-y-0';

        switch (direction) {
            case 'right': return 'opacity-0 translate-x-20';
            case 'left': return 'opacity-0 -translate-x-20';
            case 'up': default: return 'opacity-0 translate-y-10';
        }
    };

    return (
        <div
            ref={sectionRef}
            className={`transition-all duration-1000 ease-out ${getTransformClass()} ${className}`}
        >
            {children}
        </div>
    );
};



// Skills Data
const skillsData = {
    languages: [
        { name: 'Python', icon: '🐍' },
        { name: 'C++', icon: '⚡' }
    ],
    tools: [
        { name: 'Kali Linux', icon: '🐉' },
        { name: 'Git & GitHub', icon: '📦' },
        { name: 'Linux Terminal', icon: '💻' },
        { name: 'VirtualBox', icon: '🔧' }
    ]
};

const SkillsBento = ({ darkMode }) => {
    const glowColor = darkMode ? '255, 240, 196' : '132, 0, 255'; // Updated glow color
    const borderColor = darkMode ? 'rgba(255, 240, 196, 0.3)' : 'rgba(62, 7, 3, 0.3)';

    return (
        <div className="space-y-20">
            {/* Languages Card */}
            <ParticleCard
                className="w-full p-8 rounded-2xl border backdrop-blur-sm relative overflow-hidden"
                glowColor={glowColor}
                style={{ borderColor: borderColor, background: darkMode ? 'rgba(102, 11, 5, 0.4)' : 'rgba(255, 234, 167, 0.6)' }}
            >
                <div className="flex items-center gap-3 mb-6 font-bold text-2xl" style={{ color: darkMode ? '#FFF0C4' : '#660B05' }}>
                    <Terminal size={24} />
                    <span>Languages</span>
                </div>
                <div className="flex flex-col gap-4">
                    {skillsData.languages.map((skill, idx) => (
                        <div key={idx} className="flex items-center gap-4 px-4 py-3 rounded-xl border bg-opacity-20 backdrop-blur-sm transition-transform hover:translate-x-2"
                            style={{
                                borderColor: borderColor,
                                background: darkMode ? 'rgba(102, 11, 5, 0.3)' : 'rgba(255, 234, 167, 0.5)',
                                color: darkMode ? '#FFF0C4' : '#3E0703'
                            }}>
                            <span className="text-2xl">{skill.icon}</span>
                            <span className="font-bold text-lg">{skill.name}</span>
                        </div>
                    ))}
                </div>
            </ParticleCard>

            {/* Tools Card */}
            <ParticleCard
                className="w-full p-8 rounded-2xl border backdrop-blur-sm relative overflow-hidden"
                glowColor={glowColor}
                style={{ borderColor: borderColor, background: darkMode ? 'rgba(102, 11, 5, 0.4)' : 'rgba(255, 234, 167, 0.6)' }}
            >
                <div className="flex items-center gap-3 mb-6 font-bold text-2xl" style={{ color: darkMode ? '#FFF0C4' : '#660B05' }}>
                    <Shield size={24} />
                    <span>Tools & Platforms</span>
                </div>
                <div className="flex flex-col gap-4">
                    {skillsData.tools.map((skill, idx) => (
                        <div key={idx} className="flex items-center gap-4 px-4 py-3 rounded-xl border bg-opacity-20 backdrop-blur-sm transition-transform hover:translate-x-2"
                            style={{
                                borderColor: borderColor,
                                background: darkMode ? 'rgba(102, 11, 5, 0.3)' : 'rgba(255, 234, 167, 0.5)',
                                color: darkMode ? '#FFF0C4' : '#3E0703'
                            }}>
                            <span className="text-2xl">{skill.icon}</span>
                            <span className="font-bold text-lg">{skill.name}</span>
                        </div>
                    ))}
                </div>
            </ParticleCard>
        </div>
    );
};



// Main AboutSection Component
const AboutSection = ({ darkMode, theme }) => {
    const [hoveredInterest, setHoveredInterest] = useState(null);

    const coreInterests = [
        { icon: <Shield size={20} />, text: 'Network Security', description: 'Protecting network infrastructure by analyzing traffic, securing protocols, and preventing unauthorized access.' },
        { icon: <Target size={20} />, text: 'Ethical Hacking', description: 'Identifying system vulnerabilities through authorized testing to strengthen security defenses.' },
        { icon: <Terminal size={20} />, text: 'Threat Detection', description: 'Monitoring and analyzing system behavior to detect and respond to malicious activities early.' },
        { icon: <Lock size={20} />, text: 'Secure System Design', description: 'Designing systems with built-in security principles to minimize risk and reduce attack surface.' }
    ];

    const currentWork = [
        'Advanced networking concepts (protocols, packet analysis)',
        'Security-focused CLI tools',
        'Competitive programming to strengthen problem-solving and logic'
    ];

    return (
        <section
            id="about"
            className="min-h-screen flex items-center justify-center px-6 py-32"
            style={{ background: theme.bg2 }}
        >
            <div className="max-w-7xl w-full">
                {/* Section Header */}
                <AnimatedSection>
                    <h2
                        className="text-5xl font-bold mb-32 text-center"
                        style={{
                            color: darkMode ? '#FFF0C4' : theme.accent,
                            textShadow: darkMode ? '0 0 20px rgba(255, 240, 196, 0.3)' : 'none'
                        }}
                    >
                        About Me
                    </h2>
                </AnimatedSection>

                <div className="grid lg:grid-cols-3 gap-24 items-start">
                    {/* Left Side - About Content (2/3) */}
                    <div className="lg:col-span-2 space-y-32">
                        {/* Introduction */}
                        <AnimatedSection delay={200}>
                            <p
                                className="text-xl leading-relaxed"
                                style={{
                                    color: theme.text,
                                    lineHeight: '2'
                                }}
                            >
                                I'm a <span style={{ color: darkMode ? '#FFF0C4' : theme.accent, fontWeight: '600' }}>Computer Science student</span> with a strong focus on cybersecurity and network security. I approach security with a simple mindset:{' '}
                                <span style={{
                                    color: darkMode ? '#FFF0C4' : theme.accent,
                                    fontWeight: '700',
                                    fontStyle: 'italic'
                                }}>
                                    think like an attacker, build like a defender.
                                </span>
                            </p>
                        </AnimatedSection>

                        {/* Core Interests - Grid Layout */}
                        <AnimatedSection delay={350}>
                            <div className="mb-12">
                                <h3
                                    className="text-2xl font-bold mb-10"
                                    style={{ color: darkMode ? '#FFF0C4' : theme.accent }}
                                >
                                    Core Interests
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {coreInterests.map((interest, idx) => (
                                        <div
                                            key={idx}
                                            className="relative group cursor-pointer"
                                            onMouseEnter={() => setHoveredInterest(idx)}
                                            onMouseLeave={() => setHoveredInterest(null)}
                                        >
                                            <ParticleCard
                                                className="w-full p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden h-full flex items-center justify-center"
                                                glowColor={darkMode ? '255, 240, 196' : '132, 0, 255'}
                                                style={{
                                                    borderColor: `${theme.accent}40`,
                                                    background: `${theme.bg1}80`,
                                                    color: theme.text
                                                }}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <span className="p-3 rounded-xl" style={{ background: `${theme.accent}20`, color: theme.accent }}>
                                                        {interest.icon}
                                                    </span>
                                                    <h4 className="text-xl font-bold" style={{ color: theme.text }}>
                                                        {interest.text}
                                                    </h4>
                                                </div>
                                            </ParticleCard>

                                            {/* Tooltip */}
                                            {hoveredInterest === idx && (
                                                <div
                                                    className="absolute left-1/2 -translate-x-1/2 bottom-full mb-4 w-64 p-4 rounded-xl shadow-2xl z-50 animate-fade-in"
                                                    style={{
                                                        background: theme.bg1,
                                                        border: `1px solid ${theme.accent}`,
                                                        color: theme.text,
                                                        boxShadow: `0 10px 30px -10px ${theme.accent}40`
                                                    }}
                                                >
                                                    <div className="flex items-center gap-2 mb-2 pb-2 border-b" style={{ borderColor: `${theme.accent}30` }}>
                                                        <span style={{ color: theme.accent }}>{interest.icon}</span>
                                                        <span className="font-bold text-sm" style={{ color: theme.accent }}>{interest.text}</span>
                                                    </div>
                                                    <p className="text-sm leading-relaxed opacity-90">{interest.description}</p>

                                                    {/* Arrow */}
                                                    <div
                                                        className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-4 h-4 transform rotate-45"
                                                        style={{
                                                            background: theme.bg1,
                                                            borderRight: `1px solid ${theme.accent}`,
                                                            borderBottom: `1px solid ${theme.accent}`
                                                        }}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Current Work */}
                        <AnimatedSection delay={500}>
                            <div className="mb-12">
                                <h3 className="text-2xl font-bold mb-10" style={{ color: theme.accent }}>
                                    What I’m Currently Working On
                                </h3>
                                <ul className="space-y-6">
                                    {currentWork.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-4 text-lg" style={{ color: theme.text }}>
                                            <span className="mt-1.5 text-2xl" style={{ color: theme.accent }}>▸</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </AnimatedSection>

                        {/* Career Goal */}
                        <AnimatedSection delay={650}>
                            <div>
                                <h3 className="text-2xl font-bold mb-10" style={{ color: theme.accent }}>
                                    Career Goal
                                </h3>
                                <ParticleCard
                                    className="p-10 rounded-2xl border-2 relative overflow-hidden"
                                    glowColor={darkMode ? '255, 240, 196' : '132, 0, 255'}
                                    style={{
                                        borderColor: `${theme.accent}40`,
                                        background: `${theme.bg1}40`,
                                        color: theme.text
                                    }}
                                >
                                    <p className="text-lg leading-relaxed relative z-10" style={{ lineHeight: '2' }}>
                                        My goal is to become a <span style={{ color: theme.accent, fontWeight: '600' }}>Security Engineer</span> who understands systems end-to-end — from packet-level networking to cloud infrastructure — and can responsibly attack and defend systems.
                                    </p>
                                </ParticleCard>
                            </div>
                        </AnimatedSection>
                    </div>

                    {/* Right Side - Skills Bento Grid (1/3 width) */}
                    <div className="lg:col-span-1">
                        <AnimatedSection delay={400} direction="right">
                            <div className="sticky top-32">
                                <h3 className="text-2xl font-bold mb-10 text-center lg:text-left" style={{ color: theme.accent }}>
                                    Technical Skills
                                </h3>
                                <SkillsBento darkMode={darkMode} />
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;