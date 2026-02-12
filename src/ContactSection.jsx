import React, { useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrambledText from './ScrambledText';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = ({ theme, darkMode }) => {
    const sectionRef = useRef(null);
    const linksRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(linksRef.current.children,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 80%',
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const contactLinks = [
        {
            icon: <Github size={48} />,
            label: 'GitHub',
            value: 'Bhanu-Nan',
            href: 'https://github.com/Bhanu-Nan',
            color: theme.iconBg
        },
        {
            icon: <Linkedin size={48} />,
            label: 'LinkedIn',
            value: 'nandhana-r-s',
            href: 'https://www.linkedin.com/in/nandhana-r-s/',
            color: theme.iconBg
        },
        {
            icon: <Mail size={48} />,
            label: 'Email',
            value: 'rsnandhana14@gmail.com',
            href: 'mailto:rsnandhana14@gmail.com',
            color: theme.iconBg
        },
        {
            icon: <Phone size={48} />,
            label: 'Phone',
            value: '+91 8129804609',
            href: 'tel:+918129804609',
            color: theme.iconBg
        }
    ];

    return (
        <section
            id="contact"
            ref={sectionRef}
            className="py-20 px-8 flex flex-col items-center justify-center min-h-[500px]"
            style={{ background: theme.bg2, color: theme.text }}
        >
            <div className="mb-16 text-center">
                <ScrambledText
                    scrambleChars="!<>-_\\/[]{}—=+*^?#________"
                    className="text-4xl md:text-6xl font-bold mb-4"
                    style={{ color: theme.accent }}
                >
                    Get In Touch
                </ScrambledText>
                <p className="opacity-70 mt-4 text-lg max-w-2xl mx-auto">
                    Feel free to reach out for collaborations or just a friendly chat.
                </p>
            </div>

            <div
                ref={linksRef}
                className="flex flex-wrap justify-center gap-12 w-full max-w-6xl"
            >
                {contactLinks.map((link, index) => (
                    <a
                        key={index}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col items-center p-8 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden min-w-[200px]"
                        style={{
                            background: theme.bg1,
                            border: `1px solid ${theme.accent}40`
                        }}
                    >
                        <div
                            className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                            style={{ background: theme.accent }}
                        />

                        <div
                            className="p-4 rounded-full mb-4 transition-transform duration-300 group-hover:scale-110"
                            style={{
                                background: theme.iconBg,
                                color: theme.iconText
                            }}
                        >
                            {link.icon}
                        </div>

                        <h3 className="text-xl font-bold" style={{ color: theme.accent }}>
                            {link.label}
                        </h3>
                    </a>
                ))}
            </div>
        </section>
    );
};

export default ContactSection;
