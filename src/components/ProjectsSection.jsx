import React, { useState } from 'react';
import { ExternalLink, Code, X, Folder, Lock, Cpu, Cloud, Globe } from 'lucide-react';
import { Github } from './Icons';
import ScrollReveal from './ScrollReveal';

const PROJECTS_DATA = [
  {
    id: 1,
    num: '01',
    title: 'MELODETECT',
    tech: 'Python | TensorFlow | Flask | k-NN',
    description: 'Scalable system integrating ML models for real-time data processing and decision support.',
    tags: ['Python', 'Machine Learning', 'Flask'],
    icon: Cpu,
    details: 'Implemented using Inception-V3, TF-IDF, PorterStemmer, k-NN algorithm, and Flask for backend. The system integrates advanced machine learning models to analyze and process data in real-time. Achieved a robust test accuracy of 89.32% on 50 epochs.',
    github: 'https://github.com/ggupta020103/MeloDetect',
    demo: 'https://github.com/ggupta020103/MeloDetect',
    codeSnippet: `import numpy as np
from flask import Flask, request, jsonify
from sklearn.neighbors import KNeighborsClassifier

app = Flask(__name__)
knn_model = KNeighborsClassifier(n_neighbors=5)
# Assuming knn_model is pre-trained

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json['features']
    features = np.array(data).reshape(1, -1)
    prediction = knn_model.predict(features)
    return jsonify({'prediction': prediction.tolist()})

if __name__ == '__main__':
    app.run(debug=True)`
  },
  {
    id: 2,
    num: '02',
    title: 'PERSONAL PORTFOLIO',
    tech: 'JavaScript | Node.js | React.js | CSS',
    description: 'Modular web-based system with component-driven architecture focusing on performance and user interaction.',
    tags: ['React', 'JavaScript', 'CSS'],
    icon: Globe,
    details: 'Implemented React Router, state management, and reusable UI components. Built a fully responsive UI using Flexbox/Grid. Designed with a premium, Nothing-inspired aesthetic featuring interactive 3D elements and retro CRT monitors.',
    github: 'https://github.com/ggupta020103/portfolio',
    demo: 'https://ggupta020103.github.io/portfolio',
    codeSnippet: `import React, { useState } from 'react';

export default function PortfolioSection() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section className="portfolio-grid">
      {/* Component-driven architecture implementation */}
      <ProjectCard 
        project={activeProject} 
        onSelect={() => setActiveProject(project.id)} 
      />
      {activeProject && <ProjectModal project={activeProject} />}
    </section>
  );
}`
  },
  {
    id: 3,
    num: '03',
    title: 'FILE MANAGEMENT SYSTEM',
    tech: 'JavaScript | Node.js | JWT',
    description: 'Document management system with role-based access control and structured workflow management.',
    tags: ['Node.js', 'JavaScript', 'JWT'],
    icon: Folder,
    details: 'Features a hierarchical storage architecture, optimized search functionality, and secure backend APIs utilizing JWT authentication. This system enforces strict role-based access control to protect sensitive documentation.',
    github: 'https://github.com/ggupta020103/file-management-system',
    demo: 'https://github.com/ggupta020103/file-management-system',
    codeSnippet: `const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(403).send('A token is required for authentication');

  try {
    const decoded = jwt.verify(token, process.env.TOKEN_KEY);
    req.user = decoded;
  } catch (err) {
    return res.status(401).send('Invalid Token');
  }
  return next();
};

app.post('/api/files/upload', verifyToken, (req, res) => {
  // Handle secure file upload with user permissions
});`
  }
];

export default function ProjectsSection() {
  const [selectedTag, setSelectedTag] = useState('ALL');
  const [activeProject, setActiveProject] = useState(null);

  // Extract all tags from project list
  const allTags = ['ALL', ...new Set(PROJECTS_DATA.flatMap(p => p.tags))];

  // Filter projects by selected tag
  const filteredProjects = selectedTag === 'ALL'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.tags.includes(selectedTag));

  return (
    <section id="projects" className="full-screen-section section-divider" style={{ padding: '48px 0' }}>
      <div className="container">
        {/* Section Header */}
        <ScrollReveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '32px' }}>
            <div>
              <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 'bold' }}>
                [04] SHOWCASE
              </span>
              <h2 style={{ fontSize: '32px', marginTop: '6px' }}>FEATURED PROJECTS</h2>
            </div>
            <span style={{ color: 'var(--text-muted)', fontSize: '10px' }}>
              TOTAL COUNT: {PROJECTS_DATA.length}
            </span>
          </div>
        </ScrollReveal>

        {/* Tag Filters */}
        <ScrollReveal delay={100}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`btn-nothing ${selectedTag === tag ? 'active' : ''}`}
                style={{ padding: '6px 12px', fontSize: '9px' }}
              >
                {tag}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {filteredProjects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <ScrollReveal key={project.id} delay={150 + index * 100} direction="up">
                <div 
                  className="widget-card project-card" 
                  style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', minHeight: '280px', position: 'relative', zIndex: 1 }}
                >
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    {/* Top bar on card */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                      <div style={{ padding: '8px', border: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                        <IconComponent size={18} className="glow-pulse" style={{ color: 'var(--accent)' }} />
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: '12px', fontWeight: 'bold' }}>
                        {project.num}
                      </span>
                    </div>

                    {/* Title and stats */}
                    <h3 style={{ fontSize: '18px', marginBottom: '8px', letterSpacing: '-0.01em', lineHeight: '1.2' }}>
                      {project.title}
                    </h3>
                    <div style={{ fontSize: '9px', color: 'var(--accent)', fontFamily: 'var(--font-mono)', marginBottom: '14px', textTransform: 'uppercase' }}>
                      {project.tech}
                    </div>

                    {/* Short Description */}
                    <p style={{ color: 'var(--text-secondary)', fontSize: '11px', lineHeight: '1.5', marginBottom: '20px' }}>
                      {project.description}
                    </p>
                  </div>

                  {/* Footer with Pill Badges and View Action */}
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px' }}>
                      {project.tags.map(tag => (
                        <span key={tag} style={{ fontSize: '8px', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', padding: '2px 6px', fontFamily: 'var(--font-mono)' }}>
                          [{tag.toUpperCase()}]
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setActiveProject(project)}
                      className="btn-nothing btn-nothing-red"
                      style={{ fontSize: '10px', width: '100%', justifyContent: 'center', padding: '8px' }}
                    >
                      &gt; VIEW PROJECT
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* OS-Style Terminal Modal Popup */}
      {activeProject && (
        <div className="nothing-modal-overlay" onClick={() => setActiveProject(null)}>
          <div className="nothing-modal-box" onClick={e => e.stopPropagation()}>
            
            {/* Modal Header */}
            <div className="nothing-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="crt-led" style={{ width: '5px', height: '5px' }}></span>
                <span className="nothing-modal-title">PROJECT_EXPLORER.EXE v2.0 - {activeProject.title}</span>
              </div>
              <button 
                onClick={() => setActiveProject(null)} 
                style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center' }}
              >
                <X size={14} style={{ color: 'var(--accent)' }} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="nothing-modal-body" style={{ maxHeight: '80vh', overflowY: 'auto' }}>
              <div style={{ marginBottom: '20px' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '8px', display: 'block', marginBottom: '4px', fontFamily: 'var(--font-mono)' }}>
                  // SYSTEM DEFINITION
                </span>
                <p style={{ color: 'var(--text-primary)', fontSize: '13px', lineHeight: '1.6' }}>
                  {activeProject.details}
                </p>
              </div>

              {/* Stack Details */}
              <div style={{ border: '1px solid var(--border)', padding: '12px', background: 'rgba(0,0,0,0.2)', marginBottom: '20px' }}>
                <span style={{ color: 'var(--accent)', fontSize: '9px', fontWeight: 'bold', display: 'block', marginBottom: '8px', fontFamily: 'var(--font-mono)' }}>
                  &gt; STACK ENVIRONMENT
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '10px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                  {activeProject.tags.map(tag => (
                    <span key={tag}>• {tag}</span>
                  ))}
                </div>
              </div>

              {/* Code Snippet Box */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 12px', border: '1px solid var(--border)', borderBottom: 'none', background: 'rgba(255,255,255,0.02)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '9px', color: 'var(--text-muted)' }}>
                    <Code size={10} />
                    <span>SOURCE_CODE.RAW</span>
                  </div>
                  <span style={{ fontSize: '8px', color: 'var(--accent)' }}>UTF-8</span>
                </div>
                <pre style={{ margin: 0, border: '1px solid var(--border)', background: '#050507', padding: '16px', overflowX: 'auto', fontSize: '9px', fontFamily: 'var(--font-mono)', color: '#a1a1aa', lineSpacing: '1.4' }}>
                  <code>{activeProject.codeSnippet}</code>
                </pre>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <a 
                  href={activeProject.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-nothing" 
                  style={{ flex: 1, justifyContent: 'center', textDecoration: 'none', gap: '6px' }}
                >
                  <Github size={12} />
                  GITHUB SOURCE
                </a>
                <a 
                  href={activeProject.demo} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-nothing btn-nothing-red" 
                  style={{ flex: 1, justifyContent: 'center', textDecoration: 'none', gap: '6px' }}
                >
                  <ExternalLink size={12} />
                  LIVE DEMO
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
