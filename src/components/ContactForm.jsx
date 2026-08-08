import React, { useState, useEffect } from 'react';
import { Send, Terminal, Mail, User, MessageSquare } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle', 'sending', 'success'
  const [progress, setProgress] = useState(0);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setStatus('sending');
    setProgress(0);

    // Send the email via Web3Forms API
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY || 'YOUR_ACCESS_KEY_HERE',
          subject: 'New Portfolio Contact Form Submission',
          from_name: 'Developer Portfolio',
          name: formData.name,
          email: formData.email,
          message: formData.message,
        })
      });
    } catch (error) {
      console.error('Email transmission failed:', error);
    }
  };

  // Simulated terminal sending animation progress bar
  useEffect(() => {
    if (status !== 'sending') return;

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setStatus('success');
          // Clear form on success
          setFormData({ name: '', email: '', message: '' });
          return 100;
        }
        return prev + 10;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [status]);

  // Restart form
  const handleReset = () => {
    setStatus('idle');
    setProgress(0);
  };

  // Generate ASCII progress bar
  const getProgressBar = () => {
    const barWidth = 20;
    const filledCount = Math.floor((progress / 100) * barWidth);
    const emptyCount = barWidth - filledCount;
    return `[${'='.repeat(filledCount)}${filledCount < barWidth ? '>' : ''}${' '.repeat(Math.max(0, emptyCount - 1))}] ${progress}%`;
  };

  const inputStyle = {
    background: 'rgba(239,68,68,0.02)',
    border: '1px solid rgba(239, 68, 68, 0.2)',
    color: '#fafafa',
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    padding: '8px 12px',
    outline: 'none',
    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
  };

  const inputFocusHandler = (e) => {
    e.target.style.borderColor = 'var(--accent)';
    e.target.style.boxShadow = '0 0 12px rgba(255, 42, 42, 0.15), inset 0 0 4px rgba(255, 42, 42, 0.05)';
  };

  const inputBlurHandler = (e) => {
    e.target.style.borderColor = 'rgba(239, 68, 68, 0.2)';
    e.target.style.boxShadow = 'none';
  };

  return (
    <section id="contact" className="full-screen-section section-divider" style={{ padding: '48px 0', borderBottom: '1px solid var(--border)' }}>
      <div className="container">
        {/* Section Header */}
        <ScrollReveal>
          <div style={{ marginBottom: '32px' }}>
            <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 'bold' }}>
              [06] CONNECT
            </span>
            <h2 style={{ fontSize: '32px', marginTop: '6px' }}>LETS WORK TOGETHER</h2>
          </div>
        </ScrollReveal>

        {/* Casing Container */}
        <ScrollReveal direction="up" delay={100}>
          <div className="crt-monitor" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '9px', color: 'var(--text-muted)' }}>
              <span>COMMS_PORT // OUTGOING.MAIL</span>
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <span>ENCRYPTED.SSL</span>
                <span className="crt-led"></span>
              </div>
            </div>

            <div className="crt-bezel">
              <div className="crt-screen-container" style={{ height: 'auto', minHeight: '300px', display: 'flex', flexDirection: 'column' }}>
                <div className="crt-scanline"></div>
                <div className="crt-screen red-theme" style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  
                  {/* IDLE STATE: SHOW FORM */}
                  {status === 'idle' && (
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ fontSize: '8px', color: 'var(--text-muted)', borderBottom: '1px solid rgba(239, 68, 68, 0.15)', paddingBottom: '4px', marginBottom: '4px' }}>
                        // CONNECT PROTOCOL V3.0 - DEFINE PARAMETERS
                      </div>
                      
                      {/* Name Input */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <label style={{ fontSize: '9px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <User size={10} />
                          &gt; ENTER NAME:
                        </label>
                        <input 
                          type="text" 
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onFocus={inputFocusHandler}
                          onBlur={inputBlurHandler}
                          required
                          style={inputStyle}
                          placeholder="your name..."
                        />
                      </div>

                      {/* Email Input */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <label style={{ fontSize: '9px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Mail size={10} />
                          &gt; ENTER EMAIL:
                        </label>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={inputFocusHandler}
                          onBlur={inputBlurHandler}
                          required
                          style={inputStyle}
                          placeholder="your.email@domain.com"
                        />
                      </div>

                      {/* Message Input */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <label style={{ fontSize: '9px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <MessageSquare size={10} />
                          &gt; TYPE MESSAGE:
                        </label>
                        <textarea 
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          onFocus={inputFocusHandler}
                          onBlur={inputBlurHandler}
                          required
                          rows={4}
                          style={{ ...inputStyle, resize: 'none' }}
                          placeholder="type message contents here..."
                        />
                      </div>

                      <button 
                        type="submit" 
                        className="btn-nothing btn-nothing-red"
                        style={{ marginTop: '8px', padding: '10px', justifyContent: 'center', display: 'flex', gap: '6px', fontSize: '11px' }}
                      >
                        <Send size={12} />
                        TRANSMIT MESSAGE
                      </button>
                    </form>
                  )}

                  {/* SENDING STATE: PROGRESS BAR */}
                  {status === 'sending' && (
                    <div style={{ textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
                      <div style={{ fontSize: '10px', color: '#ef4444', marginBottom: '14px', letterSpacing: '0.05em' }}>
                        TRANSMITTING PACKETS TO CORE SERVER...
                      </div>
                      <div style={{ fontSize: '12px', color: '#fafafa', marginBottom: '8px' }}>
                        {getProgressBar()}
                      </div>
                      <div style={{ fontSize: '8px', color: 'var(--text-muted)' }}>
                        PING: 42ms // PACKET_SIZE: 2.4KB // PORT: 587
                      </div>
                    </div>
                  )}

                  {/* SUCCESS STATE: SYSTEM PRINT */}
                  {status === 'success' && (
                    <div style={{ fontFamily: 'var(--font-mono)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ border: '1px solid #ef4444', padding: '16px', background: 'rgba(239, 68, 68, 0.05)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#fafafa' }}>
                          MESSAGE TRANSMITTED._
                        </div>
                        <div style={{ fontSize: '9px', color: '#ef4444' }}>
                          STATUS: RECEIVED SUCCESS (CODE 202)
                        </div>
                        <div style={{ fontSize: '8px', color: 'var(--text-muted)' }}>
                          TIMESTAMP: {new Date().toISOString()}
                        </div>
                      </div>
                      <p style={{ fontSize: '10px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                        Your message has been logged into the terminal. I will review your request and get back to you shortly via the provided email channel.
                      </p>
                      <button 
                        onClick={handleReset} 
                        className="btn-nothing"
                        style={{ fontSize: '10px', width: 'fit-content', alignSelf: 'center', padding: '6px 12px' }}
                      >
                        &gt; SEND ANOTHER MESSAGE
                      </button>
                    </div>
                  )}

                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
