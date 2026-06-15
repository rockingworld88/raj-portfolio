import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Cloud, Network, Monitor, ClipboardList, Cpu, Bot, CheckCircle2, Clock, Calendar } from 'lucide-react'
import { certifications } from '../data'

const iconMap = { Cloud, Network, Monitor, ClipboardList, Cpu, Bot }

const statusConfig = {
  completed: { label: 'Completed', icon: CheckCircle2, cls: 'text-emerald-400 bg-emerald-950/60 border-emerald-500/30' },
  'in-progress': { label: 'In Progress', icon: Clock, cls: 'text-amber-400 bg-amber-950/60 border-amber-500/30' },
  planned: { label: 'Planned', icon: Calendar, cls: 'text-slate-400 bg-slate-800/60 border-slate-600/30' },
}

const colorMap = {
  orange: { border: 'border-orange-500/25', icon: 'text-orange-400', bg: 'bg-orange-500/10' },
  blue: { border: 'border-blue-500/25', icon: 'text-blue-400', bg: 'bg-blue-500/10' },
  cyan: { border: 'border-cyan-500/25', icon: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  purple: { border: 'border-purple-500/25', icon: 'text-purple-400', bg: 'bg-purple-500/10' },
  green: { border: 'border-emerald-500/25', icon: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  pink: { border: 'border-pink-500/25', icon: 'text-pink-400', bg: 'bg-pink-500/10' },
}

export default function Certifications() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="certifications" ref={ref} className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label">Credentials</p>
          <h2 className="section-title gradient-text">Certifications</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, i) => {
            const Icon = iconMap[cert.icon] || Cpu
            const c = colorMap[cert.color] || colorMap.blue
            const s = statusConfig[cert.status]
            const StatusIcon = s.icon

            return (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className={`glass glass-hover card-shine glow-border rounded-2xl p-5 border ${c.border} flex items-start gap-4`}
              >
                <div className={`p-2.5 rounded-xl ${c.bg} border ${c.border} flex-shrink-0`}>
                  <Icon size={20} className={c.icon} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white text-sm mb-2">{cert.name}</h3>
                  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-xs font-medium ${s.cls}`}>
                    <StatusIcon size={10} />
                    {s.label}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
