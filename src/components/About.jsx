import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Mail, Phone, Github, Linkedin, Cpu, Radar, GraduationCap, Languages, Sparkles } from 'lucide-react'
import { personal, summary } from '../data'

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label">Who I Am</p>
          <h2 className="section-title gradient-text">About Me</h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10 items-start">
          {/* Avatar / identity panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-2"
          >
            <div className="glass glow-border rounded-2xl p-8 text-center overflow-hidden relative">
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-cyan-400/10 to-transparent" />
              <div className="profile-orbit relative mx-auto mb-5 h-36 w-36">
                <div className="profile-orbit-ring" />
                <div className="profile-orbit-ring profile-orbit-ring-delayed" />
                <img
                  src="/assets/raj-profile.png"
                  alt="Rajendra Singh profile portrait"
                  className="relative z-10 h-36 w-36 rounded-2xl object-cover border border-cyan-300/40 shadow-glow-cyan"
                />
                <div className="absolute -bottom-2 left-1/2 z-20 -translate-x-1/2 metric-pill border-emerald-300/25 bg-navy-950/80 text-emerald-200">
                  <Sparkles size={12} />
                  Open
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{personal.name}</h3>
              <p className="text-sm text-cyan-300 font-mono mb-5">{personal.title}</p>

              <div className="space-y-3 text-left">
                {[
                  { icon: MapPin, label: personal.location },
                  { icon: Mail, label: personal.email, href: `mailto:${personal.email}` },
                  { icon: Phone, label: personal.phone, href: `tel:${personal.phone}` },
                  { icon: Linkedin, label: 'LinkedIn', href: personal.linkedin },
                  { icon: Github, label: 'GitHub', href: personal.github },
                ].map(({ icon: Icon, label, href }) => (
                  <div key={label} className="flex items-center gap-3 text-sm text-slate-400">
                    <Icon size={14} className="text-cyan-300 flex-shrink-0" />
                    {href ? (
                      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="hover:text-blue-300 transition-colors truncate">
                        {label}
                      </a>
                    ) : (
                      <span>{label}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Summary text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-3 space-y-6"
          >
            <div className="glass rounded-2xl p-8 border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-cyan-400/10 border border-cyan-300/20">
                  <Cpu size={17} className="text-cyan-300" />
                </div>
                <h3 className="text-sm font-mono text-cyan-300 tracking-widest uppercase">Professional Summary</h3>
              </div>
              <p className="text-slate-300 leading-relaxed text-[15px]">{summary}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Radar, label: 'Domain Focus', value: 'Electrical & Automation' },
                { icon: GraduationCap, label: 'Graduate Education', value: 'MS EE · Ohio University · Dec 2026 (pending confirmation)' },
                { icon: Cpu, label: 'Experience', value: '10+ Years Technical' },
                { icon: Languages, label: 'Languages', value: 'English, Hindi, Nepali' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="glass glass-hover rounded-xl p-4 border border-white/10">
                  <Icon size={17} className="text-emerald-300 mb-3" />
                  <div className="text-xs font-mono text-cyan-300 mb-1">{label}</div>
                  <div className="text-sm font-semibold text-slate-200">{value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
