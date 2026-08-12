import { motion } from 'framer-motion'
import { Github, Download, ChevronDown, Mail } from 'lucide-react'
import { personal } from '../data'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a0a0f 0%, #0d1117 50%, #060608 100%)' }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cpath d='M40 33v14M33 40h14' stroke='rgba(255,255,255,0.06)' stroke-width='1' stroke-linecap='square'/%3E%3C/svg%3E")`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Subtle radial glow top-left and right */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 60% 50% at 15% 20%, rgba(34,211,238,0.07) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 85% 70%, rgba(16,185,129,0.06) 0%, transparent 60%)'
      }} />

      {/* ── BIG TITLE in background ── */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center leading-none"
        >
          <div
            className="font-black uppercase tracking-tighter"
            style={{
              fontSize: 'clamp(3.5rem, 14vw, 13rem)',
              color: 'rgba(255,255,255,0.06)',
              lineHeight: 0.88,
              letterSpacing: '-0.03em',
            }}
          >
            ELECTRICAL
          </div>
          <div
            className="font-black uppercase"
            style={{
              fontSize: 'clamp(2.2rem, 9vw, 8.5rem)',
              color: 'rgba(255,255,255,0.055)',
              lineHeight: 0.9,
              letterSpacing: '-0.01em',
            }}
          >
            &amp; AUTOMATION
          </div>
          <div
            className="font-black uppercase tracking-tighter"
            style={{
              fontSize: 'clamp(3.5rem, 14vw, 13rem)',
              color: 'rgba(255,255,255,0.06)',
              lineHeight: 0.88,
              letterSpacing: '-0.03em',
            }}
          >
            ENGINEER
          </div>
        </motion.div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="relative z-10 mt-auto px-6 md:px-12 pb-10 pt-4">
        <div className="flex flex-col sm:flex-row items-end justify-between gap-6">

          {/* Bottom-left: Welcome text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-xs"
          >
            {/* Status pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-emerald-300 tracking-wider">Available for Opportunities</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
              Welcome to My<br />Portfolio
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              Explore my work, skills, and experience as an electrical &amp; automation engineer dedicated to building reliable industrial systems.
            </p>
          </motion.div>

          {/* Bottom-right: CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-col gap-3 min-w-[180px]"
          >
            <a
              href={personal.resume}
              download
              className="flex items-center justify-between gap-3 px-5 py-3 rounded-xl font-semibold text-sm text-white transition-all duration-200"
              style={{ background: 'rgba(34,211,238,0.15)', border: '1px solid rgba(34,211,238,0.3)' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(34,211,238,0.25)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(34,211,238,0.15)'}
            >
              <span>Download CV</span>
              <Download size={16} />
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 px-5 py-3 rounded-xl font-semibold text-sm text-white transition-all duration-200"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
            >
              <span>GitHub Profile</span>
              <Github size={16} />
            </a>
            <a
              href="#contact"
              className="flex items-center justify-between gap-3 px-5 py-3 rounded-xl font-semibold text-sm text-white transition-all duration-200"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
            >
              <span>Let's Talk</span>
              <Mail size={16} />
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator centered */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="flex flex-col items-center gap-1 mt-8 text-slate-600"
        >
          <span className="text-xs font-mono tracking-[0.25em] uppercase">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={18} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
