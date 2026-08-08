import React, { useState, useEffect } from 'react';
import { Terminal, Calendar, Briefcase, ChevronRight, BarChart2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const EXPERIENCE_DATA = [
  {
    id: 1,
    period: 'FEB 2026 - PRESENT',
    role: 'FRONTEND DEVELOPER INTERN',
    company: 'Mjunction Services Limited',
    description: 'Developing and maintaining production-level applications using React Native for both Web and Mobile platforms. Building reusable, responsive, and scalable UI components.',
    metrics: {
      latency: '-20%',
      coverage: '95.0%',
      uptime: '99.9%',
      deployments: '50+'
    },
    stack: ['React Native', 'JavaScript', 'REST API', 'Copilot', 'Cursor AI'],
    achievements: [
      'Built reusable, responsive, and scalable UI components to ensure consistency across devices.',
      'Integrated REST APIs and managed asynchronous data flow to deliver dynamic user experiences.',
      'Collaborated with cross-functional teams to translate business requirements into efficient frontend solutions.',
      'Leveraged AI-assisted tools like GitHub Copilot and Cursor AI to improve development efficiency.'
    ]
  },
  {
    id: 2,
    period: 'MAY 2025 - JULY 2025',
    role: 'SUMMER RESEARCH INTERN',
    company: 'IIEST Shibpur',
    description: 'Researched and implemented deepfake detection models (ConvNeXt, Swin Transformer, EfficientNet-V3).',
    metrics: {
      accuracy: '98.0%',
      models: '3+',
      latency: '-10%',
      dataset: '10GB+'
    },
    stack: ['Python', 'PyTorch', 'TensorFlow', 'ConvNeXt', 'Swin Transformer'],
    achievements: [
      'Designed and executed research on advanced deepfake detection models.',
      'Implemented, tested, and evaluated ConvNeXt, Swin Transformer, and EfficientNet-V3 algorithms.',
      'Fine-tuned hyperparameters to improve classification accuracy across diverse datasets.',
      'Achieved a peak test accuracy of 98.0% on standard validation benchmarks.'
    ]
  }
];

export default function ExperienceSection() {
  const [selectedId, setSelectedId] = useState(1);
  const [typingText, setTypingText] = useState('');
  const activeJob = EXPERIENCE_DATA.find(job => job.id === selectedId) || EXPERIENCE_DATA[0];

  // Simulated printing text animation when selecting a job
  useEffect(() => {
    let index = 0;
    const fullText = `ACCESSING FILE: ${activeJob.company.toUpperCase().replace(/\s/g, '_')}_LOG.SYS... OK\nLOADING WORK RECORD DATA... DONE.\nCOMPILING STATS FOR: ${activeJob.role}... READY.\n`;
    setTypingText('');
    
    const interval = setInterval(() => {
      setTypingText(prev => prev + fullText.charAt(index));
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [selectedId]);

  return (
    <section id="experience" className="full-screen-section section-divider" style={{ padding: '48px 0' }}>
      <div className="container">
        {/* Section Header */}
        <ScrollReveal>
          <div style={{ marginBottom: '32px' }}>
            <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 'bold' }}>
              [05] HISTORY
            </span>
            <h2 style={{ fontSize: '32px', marginTop: '6px' }}>PROFESSIONAL EXPERIENCE</h2>
          </div>
        </ScrollReveal>

        {/* Layout Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px', content: 'stretch' }} className="md-grid-2">
          {/* Timeline List with connector */}
          <ScrollReveal direction="left" delay={100}>
            <div className="timeline-connector" style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingLeft: '20px' }}>
              {EXPERIENCE_DATA.map((job) => {
                const isSelected = job.id === selectedId;
                return (
                  <div
                    key={job.id}
                    onClick={() => setSelectedId(job.id)}
                    className="widget-card"
                    style={{
                      cursor: 'pointer',
                      borderColor: isSelected ? 'var(--accent)' : undefined,
                      background: isSelected ? 'rgba(255, 42, 42, 0.03)' : undefined,
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      position: 'relative',
                    }}
                  >
                    {/* Timeline dot */}
                    <div style={{
                      position: 'absolute',
                      left: '-28px',
                      top: '24px',
                      width: '14px',
                      height: '14px',
                      border: `2px solid ${isSelected ? 'var(--accent)' : 'var(--text-muted)'}`,
                      borderRadius: '50%',
                      background: isSelected ? 'var(--accent)' : 'var(--bg)',
                      transition: 'all 0.3s ease',
                      boxShadow: isSelected ? '0 0 10px rgba(255, 42, 42, 0.4)' : 'none',
                      zIndex: 1,
                    }}>
                      {isSelected && <span style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '4px',
                        height: '4px',
                        background: '#000',
                        borderRadius: '50%',
                      }} />}
                    </div>

                    <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                      {/* Timeline Data */}
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: '6px' }}>
                          <span style={{ color: 'var(--accent)', fontSize: '12px', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>
                            {job.period}
                          </span>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                            {job.company}
                          </span>
                        </div>
                        
                        <h3 style={{ fontSize: '16px', marginBottom: '8px', letterSpacing: '0.02em', color: isSelected ? 'var(--accent)' : 'var(--text-primary)', transition: 'color 0.3s ease' }}>
                          {job.role}
                        </h3>
                        
                        <p style={{ color: 'var(--text-secondary)', fontSize: '11px', lineHeight: '1.5' }}>
                          {job.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Interactive Work Stats Terminal */}
          <ScrollReveal direction="right" delay={200}>
            <div className="crt-monitor" style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: '340px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '9px', color: 'var(--text-muted)' }}>
                <span>SYSTEM.VIEWER // PORTFOLIO_CORE</span>
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                  <span>RECORD_LOGS</span>
                  <span className="crt-led"></span>
                </div>
              </div>

              <div className="crt-bezel" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div className="crt-screen-container" style={{ flex: 1, height: 'auto', display: 'flex', flexDirection: 'column' }}>
                  <div className="crt-scanline"></div>
                  <div className="crt-screen red-theme scrollbar-thin" style={{ flex: 1, padding: '14px', fontSize: '10px' }}>
                    {/* Print initial command logs */}
                    <div style={{ whiteSpace: 'pre-wrap', color: 'rgba(239, 68, 68, 0.7)', marginBottom: '12px', lineHeight: '1.3' }}>
                      {typingText}
                    </div>

                    {typingText.length >= 80 && (
                      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        {/* Metric widgets inside terminal */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '10px', background: 'rgba(239,68,68,0.02)' }}>
                          <div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '8px' }}>API LATENCY</div>
                            <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#fafafa' }}>{activeJob.metrics.latency}</div>
                          </div>
                          <div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '8px' }}>TEST COVERAGE</div>
                            <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#fafafa' }}>{activeJob.metrics.coverage}</div>
                          </div>
                          <div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '8px' }}>SYS UPTIME</div>
                            <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#fafafa' }}>{activeJob.metrics.uptime}</div>
                          </div>
                          <div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '8px' }}>DEPLOYMENTS</div>
                            <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#fafafa' }}>{activeJob.metrics.deployments}</div>
                          </div>
                        </div>

                        {/* Stack Pills */}
                        <div>
                          <span style={{ color: 'var(--text-muted)', fontSize: '8px', display: 'block', marginBottom: '4px' }}>SYS_STACK:</span>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                            {activeJob.stack.map(s => (
                              <span key={s} style={{ border: '1px solid rgba(239, 68, 68, 0.3)', padding: '1px 5px', fontSize: '8px', background: 'rgba(239,68,68,0.05)', color: '#fafafa' }}>
                                {s.toUpperCase()}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Achievements */}
                        <div>
                          <span style={{ color: 'var(--text-muted)', fontSize: '8px', display: 'block', marginBottom: '6px' }}>KEY_ACCOMPLISHMENTS:</span>
                          <ul style={{ margin: 0, paddingLeft: '14px', listStyleType: 'square', display: 'flex', flexDirection: 'column', gap: '6px', color: '#fafafa', fontSize: '9px', lineHeight: '1.4' }}>
                            {activeJob.achievements.map((ach, idx) => (
                              <li key={idx}>{ach}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                    <span className="terminal-cursor"></span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Inline styles for responsive grid layout */}
      <style>{`
        .md-grid-2 {
          grid-template-columns: 1fr;
        }
        @media (min-width: 768px) {
          .md-grid-2 {
            grid-template-columns: 1fr 1fr;
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
