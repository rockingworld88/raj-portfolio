import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Dashboard from './components/Dashboard'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Publications from './components/Publications'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const glowRef = useRef(null)
  const particles = Array.from({ length: 22 }, (_, i) => ({
    left: `${(i * 37) % 100}%`,
    delay: `${(i % 7) * 0.55}s`,
    duration: `${8 + (i % 6) * 1.4}s`,
  }))

  useEffect(() => {
    const onMove = (e) => {
      if (glowRef.current) {
        glowRef.current.style.left = e.clientX + 'px'
        glowRef.current.style.top = e.clientY + 'px'
      }
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div className="relative min-h-screen animated-bg circuit-bg overflow-x-hidden">
      {/* Startup screen */}
      <div className="startup-overlay">
        <div className="startup-name">RAJ SINGH</div>
        <div className="startup-title">Electrical &amp; Automation Engineer</div>
        <div className="startup-bar-wrap">
          <div className="startup-bar" />
        </div>
      </div>
      {/* Mouse glow */}
      <div ref={glowRef} className="mouse-glow" />
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="signal-beam signal-beam-a" />
        <div className="signal-beam signal-beam-b" />
        <div className="signal-beam signal-beam-c" />
        <div className="particle-field">
          {particles.map((particle, i) => (
            <span
              key={i}
              className="data-particle"
              style={{
                left: particle.left,
                animationDelay: particle.delay,
                animationDuration: particle.duration,
              }}
            />
          ))}
        </div>
      </div>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Dashboard />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Publications />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
