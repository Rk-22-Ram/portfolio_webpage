import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [typingDone, setTypingDone] = useState(false)
  const [showContacts, setShowContacts] = useState(false)
  const contactRef = useRef(null)

  useEffect(() => {
    document.body.classList.remove('theme-dark')
    document.body.classList.add('theme-light')
  }, [])

  // Close contact tooltip when clicking/tapping outside
  useEffect(() => {
    if (!showContacts) return
    const handleOutside = (e) => {
      if (contactRef.current && !contactRef.current.contains(e.target)) {
        setShowContacts(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('touchstart', handleOutside)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('touchstart', handleOutside)
    }
  }, [showContacts])

  const handleNavClick = () => setNavOpen(false)

  return (
    <>
      <nav className="nav">
        <div className="nav-container">
          <button
            className="nav-toggle"
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setNavOpen((open) => !open)}
          >
            ☰
          </button>
          <div className={`nav-links ${navOpen ? 'nav-links-open' : ''}`}>
            <a href="#home" onClick={handleNavClick}>Home</a>
            <a href="#skills" onClick={handleNavClick}>Skills</a>
            <a href="#projects" onClick={handleNavClick}>Projects</a>
          </div>
        </div>
      </nav>

      <header className="hero" id="home">
        <div className="hero-layout">
          <div className="hero-image-wrap">
            <img
              src="/ram.jpeg"
              alt="Ram Kumar"
              className="hero-image"
            />
          </div>
          <div className="hero-text">
            <p className="eyebrow"> </p>
            <h1
              className={typingDone ? 'typing-done' : ''}
              onAnimationEnd={e => { if (e.animationName === 'typing') setTypingDone(true) }}
            >Hello, I'm <span className="accent">Ram Kumar</span></h1>
            <p className="greeting">
              <b>Mechanical Engineer</b> with years of experience in mechanical design,
              analysis, simulation, and product development. Skilled in CAD modeling and FEA,
              with a strong focus on research and development to create efficient and reliable
              solutions. Known for problem-solving abilities and a passion for transforming
              innovative ideas into practical, high-quality products.
            </p>
            <div className="hero-actions">
              <div className="contact-wrapper" ref={contactRef}>
                <button
                  className="btn primary"
                  onClick={() => setShowContacts((open) => !open)}
                >
                  Contact me
                </button>
                {showContacts && (
                  <div className="contacts-tooltip">
                    <p><strong>Email:</strong> <a href="mailto:ram@example.com">ramjkumar22@outlook.com</a></p>
                    <p><strong>Phone:</strong> <a href="+91 8870081883">+91 8870081883</a></p>
                    <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/ram-kumar-jayakumar" target="_blank" rel="noopener noreferrer">linkedin.com/in/ram</a></p>
                    <p><strong>GitHub:</strong> <a href="https://github.com/Rk-22-Ram" target="_blank" rel="noopener noreferrer">github.com/ram</a></p>
                  </div>
                )}
              </div>
              <a href="/Ram_Resume_2026.pdf" download="Ram_Kumar_Resume.pdf" className="btn ghost">Resume</a>
            </div>
            <div className="hero-metrics">
              <div className="metric">
                <p className="metric-label">Experience</p>
                <p className="metric-value">4+ Years</p>
              </div>
              <div className="metric">
                <p className="metric-label">Projects</p>
                <p className="metric-value">15+ Built</p>
              </div>
              <div className="metric">
                <p className="metric-label">Specialty</p>
                <p className="metric-value">Product Design</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="section" id="skills">
          <h2 className="section-title">My Skills</h2>
          <p className="section-subtitle">
            A few of the tools and technologies I've been working with recently.
          </p>
          <div className="skills-grid">
            {[
              { name: 'CATIA',             icon: '🔧', cat: 'cad',        label: 'CAD' },
              { name: 'PTC Creo',          icon: '⚙️', cat: 'cad',        label: 'CAD' },
              { name: 'SolidWorks',        icon: '🛠️', cat: 'cad',        label: 'CAD' },
              { name: 'Autodesk Inventor', icon: '📐', cat: 'cad',        label: 'CAD' },
              { name: 'Python',            icon: '💻', cat: 'programming', label: 'Programming' },
              { name: 'Matlab',            icon: '📊', cat: 'programming', label: 'Programming' },
              { name: 'Ansys',             icon: '🔬', cat: 'simulation',  label: 'Simulation' },
              { name: 'HyperMesh',         icon: '🎯', cat: 'simulation',  label: 'Simulation' },
              { name: 'Machine Learning',  icon: '🔍', cat: 'programming', label: 'Programming' },
              { name: 'Amira',             icon: '📏', cat: 'simulation',  label: 'Simulation' },
            ].map((skill) => (
              <div key={skill.name} className={`skill-card ${skill.cat}`}>
                <span className="skill-icon">{skill.icon}</span>
                <span className="skill-name">{skill.name}</span>
                <span className="skill-badge">{skill.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">A few things I've built recently.</p>
          <div className="projects-grid">
            {[
              {
                title: 'Numeric Modelling',
                desc: 'Numeric Modelling and Evaluation of two different Osteosynthesis plates for fractures following H-TEP Reprocessing and the use of CT dataset from a femur as a 3D geometry basis. Adaptation of plates in standard format as well as a new design and bio-mechanical calculations of the composite under representative loads.',
                tags: ['FEM', 'CT Dataset', 'Biomechanics', 'CAD'],
              },
              {
                title: 'Reconstruction & Simulation',
                desc: 'Development of a representative mechanical Pelvic model (FEM) considering local material data from bone and ligaments. Reconstruction of the geometry from CT dataset, simulation of the model under representative loads and evaluation of results.',
                tags: ['FEM', 'Pelvic Model', 'CT Scan', 'Simulation'],
              },
              {
                title: 'Product Development',
                desc: 'End-to-end product development lifecycle from concept to manufacturing, including design optimization, prototyping, testing, and quality assurance. Focus on creating innovative mechanical solutions that meet industry standards and customer requirements.',
                tags: ['CAD', 'Prototyping', 'Quality Assurance'],
              },
              {
                title: 'Algorithmic Prediction',
                desc: 'Development of predictive algorithms and machine learning models for mechanical systems analysis, failure prediction, and performance optimization. Utilizing Python and data analysis tools to create intelligent systems for engineering applications.',
                tags: ['Python', 'Machine Learning', 'Data Analysis'],
              },
            ].map((project) => (
              <article key={project.title} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <p className="footer-name">Ram Kumar</p>
            <p className="footer-tagline">Mechanical Engineer</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#home">Home</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
          </nav>
          <div className="footer-contacts">
            <a href="mailto:ramjkumar22@outlook.com">ramjkumar22@outlook.com</a>
            <a href="tel:+91 8870081883">+91 8870081883</a>
            <a href="https://www.linkedin.com/in/ram-kumar-jayakumar" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/Rk-22-Ram" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} Ram Kumar. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App
