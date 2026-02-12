import React, { useState } from 'react';
import Stepper, { Step } from './Stepper';
import { Shield, Network, Lock, Zap, Search, Globe, Terminal } from 'lucide-react';
import AnimatedSection from '../AnimatedSection';
import Typewriter from '../Typewriter';

const MyWorks = ({ theme, darkMode }) => {
    return (
        <section id="section-my-works" className="min-h-screen flex flex-col justify-center py-20 px-6" style={{ background: theme.bg1 }}>
            <div className="max-w-7xl mx-auto w-full">
                <AnimatedSection>
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center" style={{ color: theme.accent, fontFamily: 'Times New Roman, serif' }}>
                        <Typewriter text="My Experiences" speed={150} delay={500} />
                    </h2>
                </AnimatedSection>

                <br />

                <AnimatedSection delay={200}>
                    <p className="text-xl text-center mb-16 max-w-3xl mx-auto leading-relaxed" style={{ color: theme.text, fontFamily: 'Times New Roman, serif', textAlign: 'center' }}>
                        Strengthening cybersecurity skills through hands-on labs and realistic defense scenarios.
                    </p>
                </AnimatedSection>

                <AnimatedSection delay={400}>
                    <h3 className="text-2xl font-bold mb-8 text-center flex items-center justify-center gap-3" style={{ color: theme.accent }}>
                        <Shield size={28} />
                        Security & Networking Lab Practice (Self-Directed)
                    </h3>
                </AnimatedSection>

                <AnimatedSection delay={600} className="w-full flex justify-center">
                    <Stepper
                        initialStep={1}
                        theme={theme}
                        onStepChange={(step) => {
                            console.log("Step changed to:", step);
                        }}
                        onFinalStepCompleted={() => console.log("All steps completed!")}
                        backButtonText="Previous"
                        nextButtonText="Next"
                    >
                        <Step>
                            <div className="flex flex-col items-center text-center gap-6 p-4">
                                <div className="p-4 rounded-full" style={{ background: `${theme.accent}10` }}>
                                    <Terminal size={48} style={{ color: theme.accent }} />
                                </div>
                                <h2 className="text-2xl font-bold" style={{ color: theme.text }}>Lab Setup</h2>
                                <p className="text-lg leading-relaxed max-w-2xl" style={{ color: `${theme.text}90` }}>
                                    Built and maintained a personal cybersecurity lab using <span style={{ color: theme.accent, fontWeight: 600 }}>Kali Linux</span> and <span style={{ color: theme.accent, fontWeight: 600 }}>VirtualBox</span> to simulate real-world attack and defense scenarios. This environment serves as my testing ground for new tools and techniques in a safe, isolated network.
                                </p>
                            </div>
                        </Step>

                        <Step>
                            <div className="flex flex-col items-center text-center gap-6 p-4">
                                <div className="p-4 rounded-full" style={{ background: `${theme.accent}10` }}>
                                    <Network size={48} style={{ color: theme.accent }} />
                                </div>
                                <h2 className="text-2xl font-bold" style={{ color: theme.text }}>Network Scanning</h2>
                                <p className="text-lg leading-relaxed max-w-2xl" style={{ color: `${theme.text}90` }}>
                                    Performed network scanning and service enumeration using <span style={{ color: theme.accent, fontWeight: 600 }}>Nmap</span> to identify open ports and exposed services. I learned to distinguish between different scan types (SYN, UDP, Version detection) and interpret results to map out network topology.
                                </p>
                            </div>
                        </Step>

                        <Step>
                            <div className="flex flex-col items-center text-center gap-6 p-4">
                                <div className="p-4 rounded-full" style={{ background: `${theme.accent}10` }}>
                                    <Search size={48} style={{ color: theme.accent }} />
                                </div>
                                <h2 className="text-2xl font-bold" style={{ color: theme.text }}>Traffic Analysis</h2>
                                <p className="text-lg leading-relaxed max-w-2xl" style={{ color: `${theme.text}90` }}>
                                    Analyzed packet-level traffic using <span style={{ color: theme.accent, fontWeight: 600 }}>Wireshark</span> to study TCP handshakes, DNS queries, and HTTP/HTTPS behavior. This deep dive into protocol analysis helped me understand how data moves across networks and how to spot anomalies.
                                </p>
                            </div>
                        </Step>

                        <Step>
                            <div className="flex flex-col items-center text-center gap-6 p-4">
                                <div className="p-4 rounded-full" style={{ background: `${theme.accent}10` }}>
                                    <Globe size={48} style={{ color: theme.accent }} />
                                </div>
                                <h2 className="text-2xl font-bold" style={{ color: theme.text }}>Phishing Detection</h2>
                                <p className="text-lg leading-relaxed max-w-2xl" style={{ color: `${theme.text}90` }}>
                                    Developed a Python-based phishing detection tool that evaluates URL structure, domain age, and suspicious patterns. The tool automates the analysis of potential phishing links, identifying common indicators of compromise.
                                </p>
                            </div>
                        </Step>

                        <Step>
                            <div className="flex flex-col items-center text-center gap-6 p-4">
                                <div className="p-4 rounded-full" style={{ background: `${theme.accent}10` }}>
                                    <Zap size={48} style={{ color: theme.accent }} />
                                </div>
                                <h2 className="text-2xl font-bold" style={{ color: theme.text }}>Port Monitoring</h2>
                                <p className="text-lg leading-relaxed max-w-2xl" style={{ color: `${theme.text}90` }}>
                                    Implemented automated port monitoring scripts to detect newly opened services over time. This proactive approach helps in maintaining a secure baseline and quickly identifying unauthorized changes in the network configuration.
                                </p>
                            </div>
                        </Step>

                        <Step>
                            <div className="flex flex-col items-center text-center gap-6 p-4">
                                <div className="p-4 rounded-full" style={{ background: `${theme.accent}10` }}>
                                    <Lock size={48} style={{ color: theme.accent }} />
                                </div>
                                <h2 className="text-2xl font-bold" style={{ color: theme.text }}>Attack Concepts</h2>
                                <p className="text-lg leading-relaxed max-w-2xl" style={{ color: `${theme.text}90` }}>
                                    Explored attack concepts such as <span style={{ color: theme.accent, fontWeight: 600 }}>SSL stripping</span> and <span style={{ color: theme.accent, fontWeight: 600 }}>DNS tunneling</span> in controlled lab environments. Understanding these attack vectors is crucial for designing robust defenses and mitigation strategies.
                                </p>
                            </div>
                        </Step>
                    </Stepper>
                </AnimatedSection>
            </div>
        </section>
    );
};

export default MyWorks;
