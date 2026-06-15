import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FileText, BookOpen } from 'lucide-react'
import { publications } from '../data'

export default function Publications() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="publications" ref={ref} className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label">Research</p>
          <h2 className="section-title gradient-text">Publications</h2>
          <p className="text-slate-400 text-sm mt-2">Published research in antenna design and RF systems</p>
        </motion.div>

        <div className="space-y-5">
          {publications.map((pub, i) => (
            <motion.div
              key={pub.title}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="glass glass-hover card-shine glow-border rounded-2xl p-6 border border-blue-500/20"
            >
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 flex-shrink-0">
                  <BookOpen size={18} className="text-blue-400" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-blue-400">Paper {String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="font-semibold text-white leading-snug mb-2 text-sm md:text-base">
                    {pub.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3">{pub.area}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {pub.tags.map((t) => (
                      <span key={t} className="tech-tag">{t}</span>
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
