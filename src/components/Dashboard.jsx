import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Clock, FileText, Briefcase, Globe } from 'lucide-react'
import { stats } from '../data'
import useCountUp from '../hooks/useCountUp'

const iconMap = { Clock, FileText, Briefcase, Globe }

function StatCard({ stat, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const count = useCountUp(stat.value, 1800, inView)
  const Icon = iconMap[stat.icon] || Clock

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass glass-hover card-shine rounded-2xl p-6 text-left border border-white/10"
    >
      <div className="flex items-start justify-between mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-300/20">
          <Icon size={22} className="text-cyan-300" />
        </div>
        <span className="text-xs font-mono text-slate-600">0{index + 1}</span>
      </div>
      <div className="text-4xl font-bold gradient-text mb-2">
        {count}{stat.suffix}
      </div>
      <div className="text-sm text-slate-400 leading-snug">{stat.label}</div>
    </motion.div>
  )
}

export default function Dashboard() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="section-label">At a Glance</p>
          <h2 className="section-title gradient-text">Command Center</h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            A quick signal check across engineering depth, research, field experience, and communication.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
