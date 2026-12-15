import { motion } from 'framer-motion'
import { MapPin, Mail, Phone, Github, Linkedin, Download, ChevronDown, Zap, Cpu, Radio, Settings, Activity } from 'lucide-react'
import { personal, typingTitles } from '../data'
import useTypewriter from '../hooks/useTypewriter'

const floatIcons = [
  { Icon: Zap, cls: 'float-icon top-24 left-[8%] text-blue-400/30', size: 32 },
  { Icon: Cpu, cls: 'float-icon-2 top-40 right-[10%] text-cyan-400/25', size: 40 },
  { Icon: Radio, cls: 'float-icon-3 bottom-32 left-[12%] text-emerald-400/25', size: 28 },
  { Icon: Settings, cls: 'float-icon-4 top-1/3 left-[3%] text-purple-400/20', size: 36 },
  { Icon: Cpu, cls: 'float-icon-5 bottom-40 right-[8%] text-blue-300/20', size: 44 },
  { Icon: Zap, cls: 'float-icon-6 top-1/2 right-[4%] text-cyan-300/20', size: 24 },
]

export default function Hero() {
  const typed = useTypewriter(typingTitles)

  return (
    <section id="hero" className="hero-media surface-grid relative min-h-screen flex flex-col justify-center px-4 pt-24 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_24%,rgba(34,211,238,0.14),transparent_30%),radial-gradient(circle_at_78%_54%,rgba(16,185,129,0.12),transparent_30%)]" />
      <div className="absolute inset-0 hero-sweep pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 to-transparent" />

      {/* Floating icons */}
      {floatIcons.map(({ Icon, cls, size }, i) => (
        <div key={i} className={`absolute hidden md:block pointer-events-none ${cls}`}>
          <Icon size={size} />
        </div>
      ))}

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="max-w-3xl">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/30 mb-7"
          >
            <span className="status-dot" />
            <span className="text-xs font-mono text-emerald-300">Available for Opportunities</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-5 tracking-tight leading-[0.95]"
          >
            <span className="text-slate-100">Rajendra </span>
            <span className="gradient-text glow-text">"Raj"</span>
            <span className="text-slate-100"> Singh</span>
          </motion.h1>

          {/* Typing title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl md:text-2xl font-mono font-semibold text-cyan-200 mb-6 min-h-[2rem] flex items-center gap-2"
          >
            <span className="text-emerald-400">{'>'}</span>
            <span>{typed}</span>
            <span className="typing-cursor" />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-base md:text-xl text-slate-300 max-w-2xl mb-5 leading-relaxed"
          >
            Leading technical support across industrial automation, 5G RF systems and production engineering to build reliable,
            high-performance technical systems.
          </motion.p>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center gap-2 text-sm text-slate-400 mb-9"
          >
            <span className="metric-pill"><MapPin size={14} className="text-cyan-300" />{personal.location}</span>
            <span className="metric-pill"><Activity size={14} className="text-emerald-300" />Ohio University MS EE · Completed Dec 2026</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48 }}
            className="hidden sm:flex flex-wrap gap-2 mb-9"
          >
            {['Automation', 'Electrical Systems', 'RF Diagnostics', 'Production Support'].map((item, i) => (
              <motion.span
                key={item}
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.4, delay: i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
                className="metric-pill hover:border-cyan-300/40"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-glow-cyan" />
                {item}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center gap-3 mb-10"
          >
            <a href="#contact" className="btn-primary flex items-center gap-2">
              <Mail size={16} /> Get in Touch
            </a>
            <a href={personal.resume} download className="btn-outline flex items-center gap-2">
              <Download size={16} /> Resume
            </a>
            <a href="#projects" className="btn-outline flex items-center gap-2">
              View Projects
            </a>
          </motion.div>

          {/* Contact links row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="flex flex-wrap items-center gap-4 text-sm"
          >
            {[
              { href: `mailto:${personal.email}`, icon: Mail, label: personal.email },
              { href: `tel:${personal.phone}`, icon: Phone, label: personal.phone },
              { href: personal.linkedin, icon: Linkedin, label: 'LinkedIn' },
              { href: personal.github, icon: Github, label: 'GitHub' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-200 transition-colors duration-200"
              >
                <Icon size={14} />
                <span>{label}</span>
              </a>
            ))}
          </motion.div>
        </div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  )
}
