import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Bot, Wrench, Radio, Cpu, Microscope, X, ChevronRight, ArrowRight } from 'lucide-react'
import { projects } from '../data'

const iconMap = { Bot, Wrench, Radio, Cpu, Microscope }

const colorMap = {
  blue: { tag: 'tech-tag', border: 'border-blue-400/30', icon: 'text-blue-300', bg: 'bg-blue-500/10', badge: 'bg-blue-400/10 text-blue-200 border-blue-300/20' },
  cyan: { tag: 'tech-tag-cyan', border: 'border-cyan-400/30', icon: 'text-cyan-300', bg: 'bg-cyan-500/10', badge: 'bg-cyan-400/10 text-cyan-200 border-cyan-300/20' },
  green: { tag: 'tech-tag-green', border: 'border-emerald-400/30', icon: 'text-emerald-300', bg: 'bg-emerald-500/10', badge: 'bg-emerald-400/10 text-emerald-200 border-emerald-300/20' },
  amber: { tag: 'tech-tag', border: 'border-amber-400/30', icon: 'text-amber-300', bg: 'bg-amber-500/10', badge: 'bg-amber-400/10 text-amber-200 border-amber-300/20' },
  purple: { tag: 'tech-tag', border: 'border-purple-400/30', icon: 'text-purple-300', bg: 'bg-purple-500/10', badge: 'bg-purple-400/10 text-purple-200 border-purple-300/20' },
}

function Modal({ project, onClose }) {
  const c = colorMap[project.color] || colorMap.blue
  const Icon = iconMap[project.icon] || Cpu

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3 }}
          className={`glass rounded-2xl border ${c.border} max-w-2xl w-full p-8 relative overflow-hidden`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/8 to-transparent pointer-events-none" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>

          <div className="relative flex items-center gap-4 mb-6">
            <div className={`p-3 rounded-xl ${c.bg} border ${c.border}`}>
              <Icon size={24} className={c.icon} />
            </div>
            <div>
              <span className={`text-xs font-mono px-2 py-1 rounded-full border ${c.badge}`}>
                Project {project.num}
              </span>
              <h3 className="text-xl font-bold text-white mt-1">{project.title}</h3>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <h4 className={`text-xs font-mono ${c.icon} uppercase tracking-widest mb-2`}>Challenge</h4>
              <p className="text-slate-300 text-sm leading-relaxed">{project.problem}</p>
            </div>
            <div>
              <h4 className={`text-xs font-mono ${c.icon} uppercase tracking-widest mb-2`}>My Role</h4>
              <p className="text-slate-300 text-sm leading-relaxed">{project.role}</p>
            </div>
            <div>
              <h4 className={`text-xs font-mono ${c.icon} uppercase tracking-widest mb-2`}>Impact</h4>
              <p className="text-slate-300 text-sm leading-relaxed">{project.impact}</p>
            </div>
            <div>
              <h4 className={`text-xs font-mono ${c.icon} uppercase tracking-widest mb-2`}>Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {project.areas.map((a) => (
                  <span key={a} className={c.tag}>{a}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

function ProjectCard({ project, index, onOpen }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const c = colorMap[project.color] || colorMap.blue
  const Icon = iconMap[project.icon] || Cpu

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      onClick={() => onOpen(project)}
      className={`glass glass-hover card-shine rounded-2xl p-6 border ${c.border} cursor-pointer group relative overflow-hidden`}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 opacity-70" />
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2.5 rounded-xl ${c.bg} border ${c.border}`}>
          <Icon size={20} className={c.icon} />
        </div>
        <span className={`text-xs font-mono px-2 py-1 rounded-full border ${c.badge}`}>{project.num}</span>
      </div>

      <h3 className="font-bold text-white mb-2 group-hover:text-cyan-200 transition-colors">
        {project.title}
      </h3>
      <p className="text-sm text-slate-400 mb-4 leading-relaxed">{project.short}</p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.areas.slice(0, 3).map((a) => (
          <span key={a} className={c.tag}>{a}</span>
        ))}
        {project.areas.length > 3 && (
          <span className="text-xs text-slate-500 self-center">+{project.areas.length - 3}</span>
        )}
      </div>

      <div className={`flex items-center gap-1 text-xs font-mono ${c.icon} group-hover:gap-2 transition-all`}>
        <span>View details</span>
        <ArrowRight size={12} />
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="projects" ref={ref} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label">Portfolio</p>
          <h2 className="section-title gradient-text">Featured Projects</h2>
          <p className="text-slate-400 text-sm mt-2 max-w-xl mx-auto">
            Applied work across automation support, production troubleshooting, RF optimization, and field power systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={setActiveProject} />
          ))}
        </div>
      </div>

      {activeProject && (
        <Modal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  )
}
