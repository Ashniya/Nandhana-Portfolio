import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, Briefcase, Award, Download } from 'lucide-react';
import Navbar from './Navbar';
import Shuffle from './Shuffle';
import ScrambledText from './ScrambledText';
import AnimatedSection from './AnimatedSection';
import AboutSection from './AboutSection';
import MyProjects from './MyProjects';
import MyWorks from './MyWorks/MyWorks';
import ProfessionalActivities from './ProfessionalActivities';
import Typewriter from './Typewriter';
import ContactSection from './ContactSection';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const colors = {
    dark: {
      bg1: '#3E0703',
      bg2: '#660B05',
      accent: '#8C1007',
      text: '#FFF0C4',
      iconBg: '#8C1007',
      iconText: '#FFF0C4'
    },
    light: {
      bg1: '#FFF0C4',
      bg2: '#FFEAA7',
      accent: '#660B05',
      text: '#3E0703',
      iconBg: '#3E0703',
      iconText: '#FFF0C4'
    }
  };

  const theme = darkMode ? colors.dark : colors.light;

  return (
    <div className="relative" style={{ background: theme.bg1, color: theme.text }}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} scrolled={scrolled} />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center relative overflow-hidden" style={{ background: theme.bg1 }}>
        <div className="flex w-full h-screen">
          {/* Left Side - 75% */}
          <div className="w-3/4 flex items-center justify-center p-12" style={{ background: theme.bg1 }}>
            <div className="max-w-4xl">
              <p className="text-xl font-light mb-6 opacity-70 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                Hi, I'm
              </p>

              <h1
                className="text-5xl md:text-6xl font-bold mb-12 leading-tight animate-fade-in-up"
                style={{
                  color: theme.accent,
                  fontFamily: 'Times New Roman, serif',
                  animationDelay: '0.4s'
                }}
              >
                <Shuffle
                  text="NANDHANA R S"
                  className="text-5xl md:text-6xl font-bold inline-block"
                  style={{ color: theme.accent }}
                  shuffleDirection="right"
                  duration={0.4}
                  shuffleTimes={2}
                  stagger={0.04}
                />
              </h1>

              <div className="mb-10 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <ScrambledText
                  radius={150}
                  duration={1.5}
                  speed={0.6}
                  scrambleChars=".:|_-"
                  className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
                  style={{ color: theme.accent }}
                >
                  Aspiring Cybersecurity
                </ScrambledText>
                <ScrambledText
                  radius={150}
                  duration={1.5}
                  speed={0.6}
                  scrambleChars=".:|_-"
                  className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
                  style={{ color: theme.accent }}
                >
                  Professional
                </ScrambledText>
              </div>
              <br />
              <div className="text-base opacity-70 leading-relaxed mb-8 max-w-2xl min-h-[100px]" style={{ fontFamily: 'monospace' }}>
                <Typewriter
                  text="I focus on building practical, real-world security tools through hands-on projects in network security, phishing detection, and attack–defense simulations, while continuously strengthening my foundation in data structures and systems programming."
                  speed={30}
                  delay={1000}
                />
              </div>

              <div className="flex gap-4 animate-fade-in-up mt-12" style={{ animationDelay: '1.2s' }}>
                <a
                  href="https://github.com/Bhanu-Nan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl"
                  style={{
                    background: theme.iconBg,
                    color: theme.iconText,
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                  }}
                >
                  <Github size={24} />
                </a>
                <a
                  href="https://www.linkedin.com/in/nandhana-r-s/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl"
                  style={{
                    background: theme.iconBg,
                    color: theme.iconText,
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                  }}
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href="mailto:rsnandhana14@gmail.com"
                  className="p-3 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl"
                  style={{
                    background: theme.iconBg,
                    color: theme.iconText,
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                  }}
                >
                  <Mail size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - 25% with Image */}
          <div
            className="w-1/4 relative h-full flex items-center justify-center overflow-hidden animate-slide-in-right"
            style={{ background: theme.accent }}
          >
            <img
              src="https://i.pinimg.com/236x/2b/42/8e/2b428e6b1aa2d871f3ed58c78b9bb7bd.jpg"
              alt="Profile"
              className="w-full h-full object-cover opacity-90 mix-blend-overlay"
            />
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <AboutSection darkMode={darkMode} theme={theme} />

      {/* My Projects Section */}
      <MyProjects darkMode={darkMode} theme={theme} />

      {/* My Works Section */}
      <MyWorks theme={theme} darkMode={darkMode} />

      {/* Professional Activities Section */}
      <ProfessionalActivities darkMode={darkMode} theme={theme} />

      {/* Contact Section */}
      <ContactSection theme={theme} darkMode={darkMode} />

      {/* Footer */}
      <footer className="py-8 text-center border-t" style={{ background: theme.bg1, borderColor: `${theme.accent}40` }}>
        <p className="opacity-70">© 2026 Nandhana R S.</p>
      </footer>
    </div>
  );
};

export default App;
