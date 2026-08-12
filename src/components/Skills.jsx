import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Zap, Settings, Radio, Users, CheckCircle2 } from 'lucide-react'
import { skills } from '../data'

const iconMap = { Zap, Settings, Radio, Users }

const colorMap = {
  blue: { border: 'border-blue-500/30', icon: 'text-blue-400', bg: 'bg-blue-500/10', dot: 'bg-blue-400' },
  cyan: { border: 'border-cyan-500/30', icon: 'text-cyan-400', bg: 'bg-cyan-500/10', dot: 'bg-cyan-400' },
  green: { border: 'border-emerald-500/30', icon: 'text-emerald-400', bg: 'bg-emerald-500/10', dot: 'bg-emerald-400' },
  purple: { border: 'border-purple-500/30', icon: 'text-purple-400', bg: 'bg-purple-500/10', dot: 'bg-purple-400' },
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" ref={ref} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label">Capabilities</p>
          <h2 className="section-title gradient-text">Skills Matrix</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((cat, i) => {
            const Icon = iconMap[cat.icon] || Zap
            const c = colorMap[cat.color] || colorMap.blue

            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`glass glass-hover card-shine glow-border rounded-2xl p-6 border ${c.border}`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-2.5 rounded-xl ${c.bg} border ${c.border}`}>
                    <Icon size={20} className={c.icon} />
                  </div>
                  <h3 className="font-bold text-white">{cat.category}</h3>
                </div>

                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 size={14} className={`${c.icon} flex-shrink-0 mt-0.5`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
