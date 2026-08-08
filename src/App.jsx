import React, { useState, useEffect, useRef } from 'react';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactForm from './components/ContactForm';
import AnimatedBackground from './components/AnimatedBackground';
import ScrollReveal from './components/ScrollReveal';
import { 
  Mail, 
  Download, 
  ArrowUpRight, 
  Phone, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Layers, 
  ChevronRight, 
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import { Github, Linkedin } from './components/Icons';

/* ─── Circular SVG Gauge for About Stats ─── */
function CircularGauge({ value, max, label, icon: Icon, display }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const progress = value / max;
  const offset = circumference * (1 - progress);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); obs.unobserve(el); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.unobserve(el);
  }, []);

  return (
    <div
      ref={ref}
      className="widget-card"
      style={{
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px 16px',
        gap: '8px',
      }}
    >
      {/* SVG Ring */}
      <div style={{ position: 'relative', width: '84px', height: '84px' }}>
        <svg width="84" height="84" viewBox="0 0 84 84">
          {/* Track */}
          <circle
            cx="42" cy="42" r={radius}
            fill="none"
            stroke="rgba(255, 42, 42, 0.08)"
            strokeWidth="3"
          />
          {/* Progress */}
          <circle
            cx="42" cy="42" r={radius}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={isVisible ? offset : circumference}
            className="gauge-ring"
            style={{
              transform: 'rotate(-90deg)',
              transformOrigin: '42px 42px',
              transition: `stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.2s`,
              filter: isVisible ? 'drop-shadow(0 0 4px rgba(255, 42, 42, 0.4))' : 'none',
            }}
          />
        </svg>
        {/* Center icon */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}>
          <Icon size={18} style={{ color: 'var(--accent)', opacity: isVisible ? 1 : 0.3, transition: 'opacity 0.6s ease' }} />
        </div>
      </div>
      <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
        {label}
      </span>
      <span style={{
        fontSize: '14px',
        fontWeight: 'bold',
        fontFamily: 'var(--font-mono)',
        color: isVisible ? 'var(--text-primary)' : 'var(--text-muted)',
        transition: 'color 0.6s ease',
      }}>
        {display}
      </span>
    </div>
  );
}

/* ─── Animated Skill Bar ─── */
function SkillItem({ name, level }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); obs.unobserve(el); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.unobserve(el);
  }, []);

  return (
    <li ref={ref}>
      <span>{name}</span>
      <div className="skill-bar-track">
        <div
          className={`skill-bar-fill ${isVisible ? 'animate' : ''}`}
          style={{ '--skill-level': `${level}%` }}
        />
      </div>
    </li>
  );
}

export default function App() {
  const [typingText, setTypingText] = useState('');
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const roles = [
    'SOFTWARE ENGINEER',
    'FULL STACK DEVELOPER',
    'AI ENGINEER'
  ];

  // Role Typing Animation Effect
  useEffect(() => {
    let role = roles[currentRoleIndex];
    let isDeleting = false;
    let text = '';
    let typingSpeed = 100;
    let currentTimeout;

    const type = () => {
      if (!isDeleting) {
        text = role.substring(0, text.length + 1);
        setTypingText(text);
        if (text === role) {
          isDeleting = true;
          typingSpeed = 2000; // Pause at full word
        } else {
          typingSpeed = 100;
        }
      } else {
        text = role.substring(0, text.length - 1);
        setTypingText(text);
        if (text === '') {
          isDeleting = false;
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          return; // Stop the loop, let the next effect cycle take over
        } else {
          typingSpeed = 50;
        }
      }
      currentTimeout = setTimeout(type, typingSpeed);
    };

    currentTimeout = setTimeout(type, 500);
    return () => clearTimeout(currentTimeout);
  }, [currentRoleIndex]);

  // Resume Download Simulator
  const handleDownloadResume = (e) => {
    e.preventDefault();
    if (downloading) return;
    setDownloading(true);
    setDownloadProgress(0);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDownloading(false);
            // Open the actual resume in new tab
            window.open('https://drive.google.com/file/d/1D_U3fn4mN7afW-T0keo7yJ0FuDd0w3Lx/view?usp=sharing', '_blank');
          }, 600);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
      
      {/* Animated particle background — renders behind everything */}
      <AnimatedBackground />

      {/* Top Navbar */}
      <header style={{ borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, background: 'rgba(9,9,11,0.85)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', zIndex: 50 }}>
        <div className="container" style={{ height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <a href="#home" style={{ textDecoration: 'none', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="crt-led" style={{ width: '6px', height: '6px' }}></span>
            <span style={{ fontFamily: 'var(--font-dot)', fontSize: '16px', fontWeight: '800' }}>
              &lt;DEVELOPER.PORTFOLIO&gt;
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" style={{ display: 'flex', gap: '20px' }}>
            <a href="#home" className="nav-link"><span>[01]</span> HOME</a>
            <a href="#about" className="nav-link"><span>[02]</span> ABOUT</a>
            <a href="#skills" className="nav-link"><span>[03]</span> SKILLS</a>
            <a href="#projects" className="nav-link"><span>[04]</span> PROJECTS</a>
            <a href="#experience" className="nav-link"><span>[05]</span> EXPERIENCE</a>
            <a href="#contact" className="nav-link"><span>[06]</span> CONTACT</a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-toggle btn-nothing" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ padding: '6px', display: 'none' }}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav className="mobile-nav" style={{ borderBottom: '1px solid var(--border)', display: 'flex', flexDirection: 'column', padding: '16px 24px', gap: '14px', background: 'rgba(9,9,11,0.95)', backdropFilter: 'blur(12px)' }}>
            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="nav-link"><span>[01]</span> HOME</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="nav-link"><span>[02]</span> ABOUT</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="nav-link"><span>[03]</span> SKILLS</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="nav-link"><span>[04]</span> PROJECTS</a>
            <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="nav-link"><span>[05]</span> EXPERIENCE</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="nav-link"><span>[06]</span> CONTACT</a>
          </nav>
        )}
      </header>

      {/* Main Sections */}
      <main style={{ flex: 1, position: 'relative', zIndex: 1 }}>

        {/* ═══════════════════════════════════════════
            HERO SECTION
            ═══════════════════════════════════════════ */}
        <section id="home" className="full-screen-section" style={{ padding: '64px 0 48px' }}>
          <div className="container">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', justifyContent: 'center' }}>
              {/* Heading and info */}
              <ScrollReveal direction="up" delay={100}>
                <div>
                  <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 'bold' }}>
                    // SYSTEM INITIALIZED
                  </span>
                  
                  <h1 style={{ fontSize: '48px', marginTop: '16px', marginBottom: '12px', lineHeight: '1.1', minHeight: '110px' }}>
                    HELLO, I'M GAURAV, <br />
                    <span style={{ color: 'var(--accent)' }}>{typingText}</span>
                    <span className="terminal-cursor"></span>
                  </h1>

                  {/* Animated gradient accent line */}
                  <div className="accent-line" style={{ width: '120px', marginBottom: '24px' }} />

                  <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.7', marginBottom: '28px', maxWidth: '600px' }}>
                    IT graduate at IIEST Shibpur, passionate about Full Stack Development, Frontend Engineering, and leveraging AI-assisted development tools to build scalable and intelligent applications.
                  </p>

                  {/* Tech Highlights */}
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '32px', fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    <span style={{ color: 'var(--accent)' }}>&gt;</span>
                    <span>React Native | JavaScript | Python | Node.js</span>
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                    <a href="#projects" className="btn-nothing btn-nothing-red">
                      &gt; VIEW PROJECTS
                    </a>
                    
                    <button 
                      onClick={handleDownloadResume} 
                      className="btn-nothing"
                      style={{ minWidth: '180px', justifyContent: 'center' }}
                    >
                      {downloading ? (
                        <span>[{'#'.repeat(Math.floor(downloadProgress/10))}{'.'.repeat(10-Math.floor(downloadProgress/10))}] {downloadProgress}%</span>
                      ) : (
                        <>
                          <Download size={14} />
                          DOWNLOAD RESUME
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Scroll Down Indicator */}
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '48px' }}>
              <a href="#about" className="scroll-indicator" style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                textDecoration: 'none',
                color: 'var(--text-muted)',
                fontSize: '9px',
                fontFamily: 'var(--font-mono)',
                position: 'absolute',
                bottom: '24px',
                left: '50%',
              }}>
                <span>SCROLL</span>
                <ChevronDown size={14} style={{ color: 'var(--accent)' }} />
              </a>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            ABOUT ME SECTION
            ═══════════════════════════════════════════ */}
        <section id="about" className="full-screen-section section-divider" style={{ padding: '48px 0' }}>
          <div className="container">
            {/* Header */}
            <ScrollReveal>
              <div style={{ marginBottom: '32px' }}>
                <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 'bold' }}>
                  [02] CONSOLE.LOG(ABOUT)
                </span>
                <h2 style={{ fontSize: '32px', marginTop: '6px' }}>ABOUT ME</h2>
              </div>
            </ScrollReveal>

            {/* Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }} className="md-grid-2">
              <ScrollReveal direction="left" delay={100}>
                <div className="widget-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.7', marginBottom: '16px' }}>
                    I'm an IT graduate (2022-26) at the Indian Institute of Engineering Science and Technology, Shibpur. I enjoy building clean, scalable, and responsive web and mobile applications.
                  </p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.7' }}>
                    My core interests lie in Full Stack Development, Frontend Engineering, and Product Development. I continuously leverage AI-assisted tools like GitHub Copilot and Cursor AI to accelerate and optimize my workflow.
                  </p>
                </div>
              </ScrollReveal>

              {/* Circular Gauge Stat Widgets */}
              <ScrollReveal direction="right" delay={200}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                  <CircularGauge icon={Briefcase} label="EXPERIENCE" display="1+ YEARS" value={1} max={5} />
                  <CircularGauge icon={Layers} label="PROJECTS" display="5+ COMPLETE" value={5} max={10} />
                  <CircularGauge icon={GraduationCap} label="EDUCATION" display="B.TECH IN IT" value={4} max={4} />
                  <CircularGauge icon={MapPin} label="BASED IN" display="WEST BENGAL" value={1} max={1} />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            SKILLS SECTION
            ═══════════════════════════════════════════ */}
        <section id="skills" className="full-screen-section section-divider" style={{ padding: '48px 0' }}>
          <div className="container">
            {/* Header */}
            <ScrollReveal>
              <div style={{ marginBottom: '32px' }}>
                <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 'bold' }}>
                  [03] STACK.MAP(SKILLS)
                </span>
                <h2 style={{ fontSize: '32px', marginTop: '6px' }}>TECHNICAL CAPABILITIES</h2>
              </div>
            </ScrollReveal>

            {/* Grid */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {/* Skills columns */}
              <ScrollReveal direction="up" delay={100}>
                <div className="widget-card skills-inner-grid" style={{ display: 'grid', gap: '20px', padding: '24px' }}>
                  <div>
                    <h4 style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', paddingBottom: '6px', marginBottom: '10px' }}>
                      // LANGUAGES
                    </h4>
                    <ul className="list-tech">
                      <SkillItem name="Java" level={90} />
                      <SkillItem name="Python" level={85} />
                      <SkillItem name="JavaScript" level={92} />
                      <SkillItem name="SQL" level={78} />
                      <SkillItem name="HTML / CSS" level={95} />
                    </ul>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', paddingBottom: '6px', marginBottom: '10px' }}>
                      // FRONTEND
                    </h4>
                    <ul className="list-tech">
                      <SkillItem name="ReactJS" level={90} />
                      <SkillItem name="Tailwind CSS" level={88} />
                      <SkillItem name="Redux Toolkit" level={75} />
                      <SkillItem name="Bootstrap" level={80} />
                      <SkillItem name="Material UI" level={72} />
                    </ul>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', paddingBottom: '6px', marginBottom: '10px' }}>
                      // BACKEND
                    </h4>
                    <ul className="list-tech">
                      <SkillItem name="Node.js" level={85} />
                      <SkillItem name="Express.js" level={82} />
                      <SkillItem name="Django" level={70} />
                      <SkillItem name="REST APIs" level={90} />
                      <SkillItem name="GraphQL" level={65} />
                    </ul>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', borderBottom: '1px solid var(--border)', paddingBottom: '6px', marginBottom: '10px' }}>
                      // DEV-TOOLS
                    </h4>
                    <ul className="list-tech">
                      <SkillItem name="Git & GitHub" level={92} />
                      <SkillItem name="Docker" level={68} />
                      <SkillItem name="Postman" level={85} />
                      <SkillItem name="VS Code" level={95} />
                      <SkillItem name="Linux Shell" level={75} />
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <ProjectsSection />

        {/* EXPERIENCE SECTION */}
        <ExperienceSection />

        {/* CONTACT SECTION */}
        <ContactForm />

      </main>

      {/* FOOTER SECTION */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '32px 0 24px', background: 'rgba(7, 7, 9, 0.9)', position: 'relative', zIndex: 1 }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span className="crt-led blink"></span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-secondary)' }}>
                &gt; let's build something great together.
              </span>
            </div>

            {/* Social Links */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-nothing" style={{ padding: '6px' }} title="GitHub">
                <Github size={14} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="btn-nothing" style={{ padding: '6px' }} title="LinkedIn">
                <Linkedin size={14} />
              </a>
              <a href="mailto:ggupta020103@gmail.com" className="btn-nothing" style={{ padding: '6px' }} title="Email">
                <Mail size={14} />
              </a>
            </div>
          </div>

          {/* Separation line */}
          <div style={{ borderTop: '1px dashed var(--border)', margin: '16px 0', width: '100%' }}></div>

          {/* Contact Details and Copy */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Mail size={10} style={{ color: 'var(--accent)' }} /> ggupta020103@gmail.com
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Phone size={10} style={{ color: 'var(--accent)' }} /> +91 9123307843
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={10} style={{ color: 'var(--accent)' }} /> West Bengal, India
              </span>
            </div>
            
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <span>© {new Date().getFullYear()} ALL RIGHTS RESERVED</span>
              <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>&lt;/CODE.END&gt;</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Internal CSS for layout spacing, responsive nav & links */}
      <style>{`
        .nav-link {
          font-family: var(--font-mono);
          font-size: 11px;
          text-decoration: none;
          color: var(--text-secondary);
          transition: all 0.3s ease;
          padding: 8px 4px;
          position: relative;
        }
        .nav-link span {
          color: var(--accent);
          font-weight: bold;
          margin-right: 4px;
        }
        .nav-link:hover {
          color: var(--text-primary);
          text-shadow: 0 0 8px rgba(var(--accent-rgb), 0.3);
        }
        .nav-link:hover::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 1px;
          background: var(--accent);
          box-shadow: 0 0 6px rgba(var(--accent-rgb), 0.4);
        }

        .skills-inner-grid {
          grid-template-columns: 1fr;
        }

        @media (min-width: 768px) {
          .skills-inner-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
}
