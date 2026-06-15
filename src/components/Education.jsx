import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { education } from '../data'

const colorMap = {
  blue: 'border-blue-500/30 bg-blue-500/5',
  cyan: 'border-cyan-500/30 bg-cyan-500/5',
  green: 'border-emerald-500/30 bg-emerald-500/5',
}

const tagColorMap = {
  blue: 'tech-tag',
  cyan: 'tech-tag-cyan',
  green: 'tech-tag-green',
}

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" ref={ref} className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label">Academic Background</p>
          <h2 className="section-title gradient-text">Education</h2>
        </motion.div>

        <div className="relative space-y-5">
          <div className="absolute left-6 top-4 bottom-4 hidden sm:block w-px bg-gradient-to-b from-cyan-300/0 via-cyan-300/40 to-emerald-300/0" />
          {education.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className={`glass glass-hover card-shine rounded-2xl p-6 border ${colorMap[edu.color]} relative overflow-hidden`}
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 opacity-70" />
              <div className="flex items-start gap-4">
                <div className="relative z-10 text-3xl rounded-2xl border border-cyan-300/20 bg-white/5 p-3 shadow-glow-sm">{edu.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-bold text-white leading-snug">{edu.degree}</h3>
                      <p className="text-cyan-300 text-sm mt-0.5">{edu.school}</p>
                    </div>
                    <span className="metric-pill text-emerald-200 border-emerald-300/20 bg-emerald-400/5 whitespace-nowrap">
                      {edu.year}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {edu.tags.map((t) => (
                      <span key={t} className={tagColorMap[edu.color]}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
