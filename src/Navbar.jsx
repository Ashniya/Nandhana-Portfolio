import React from 'react';
import { Moon, Sun } from 'lucide-react';
import resumePdf from './Resume/CV.pdf';

const Navbar = ({ darkMode, setDarkMode, scrolled }) => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      console.warn(`Element with id "${id}" not found`);
    }
  };

  const navTextColor = darkMode ? '#FFF0C4' : '#3E0703';

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: darkMode ? '#3E0703' : '#FFF0C4',
        borderBottom: `2px solid ${darkMode ? '#8C1007' : '#660B05'}`,
        boxShadow: scrolled ? '0 4px 12px rgba(0, 0, 0, 0.1)' : 'none',
        paddingTop: '2rem',
        paddingBottom: '2rem'
      }}
    >
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
        {/* Left side - Name (only visible when scrolled) */}
        <div
          className={`text-4xl font-bold transition-all duration-700 hover:scale-105 cursor-default ${scrolled ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
            }`}
          style={{
            color: darkMode ? '#8C1007' : '#660B05',
            fontFamily: 'Times New Roman, serif'
          }}
        >
          Nandhana R S
        </div>

        {/* Right side - Navigation */}
        <div
          className="flex items-center gap-8 px-8 py-3 rounded-full transition-all duration-300"
          style={{
            background: darkMode ? 'rgba(140, 16, 7, 0.1)' : 'rgba(102, 11, 5, 0.05)',
            border: `1px solid ${darkMode ? 'rgba(140, 16, 7, 0.3)' : 'rgba(102, 11, 5, 0.2)'}`,
            backdropFilter: 'blur(10px)',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
          }}
        >
          <button
            onClick={() => scrollToSection('about')}
            className="nav-link text-lg font-medium transition-all duration-300 hover:scale-105"
            style={{ color: navTextColor }}
          >
            About Me
          </button>
          <button
            onClick={() => scrollToSection('my-projects')}
            className="nav-link text-lg font-medium transition-all duration-300 hover:scale-105"
            style={{ color: navTextColor }}
          >
            My Projects
          </button>
          <button
            onClick={() => scrollToSection('section-my-works')}
            className="nav-link text-lg font-medium transition-all duration-300 hover:scale-105"
            style={{ color: navTextColor }}
          >
            My Experiences
          </button>
          <a
            href={resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link text-lg font-medium transition-all duration-300 hover:scale-105"
            style={{ color: navTextColor }}
          >
            Resume
          </a>
          <button
            onClick={() => scrollToSection('contact')}
            className="nav-link text-lg font-medium transition-all duration-300 hover:scale-105"
            style={{ color: navTextColor }}
          >
            Get in Touch
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full transition-all duration-300 hover:scale-110 hover:rotate-12 ml-2"
            style={{
              background: darkMode ? '#8C1007' : '#660B05',
              color: '#FFF0C4',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
            }}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>

      <style>{`
        .nav-link {
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: ${darkMode ? '#8C1007' : '#660B05'};
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;