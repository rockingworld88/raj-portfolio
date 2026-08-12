import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, ChevronRight } from 'lucide-react'
import { experience } from '../data'

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" ref={ref} className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label">Career</p>
          <h2 className="section-title gradient-text">Experience Timeline</h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-px timeline-line hidden md:block" />

          <div className="space-y-8">
            {experience.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="md:pl-16 relative"
              >
                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-0 top-6 items-center justify-center w-10 h-10 rounded-full bg-navy-900 border-2 border-blue-500/40 z-10">
                  <Briefcase size={16} className="text-blue-400" />
                </div>

                <div className={`glass glass-hover card-shine rounded-2xl p-6 ${job.current ? 'border border-emerald-500/30' : 'border border-blue-500/15'}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-white">{job.role}</h3>
                        {job.current && (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-xs text-emerald-400">
                            <span className="status-dot w-1.5 h-1.5" style={{ width: 6, height: 6 }} />
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-blue-400 text-sm font-medium mt-0.5">{job.company}</p>
                    </div>
                    <span className="text-xs font-mono text-slate-500 bg-slate-800/50 px-2 py-1 rounded-md whitespace-nowrap">
                      {job.period}
                    </span>
                  </div>

                  <ul className="space-y-1.5">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-slate-400">
                        <ChevronRight size={14} className="text-blue-500 flex-shrink-0 mt-0.5" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
