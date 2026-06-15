import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Github, Send } from 'lucide-react'
import { personal } from '../data'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const fd = new FormData(e.target)
    const name = fd.get('name')
    const email = fd.get('email')
    const message = fd.get('message')
    const mailto = `mailto:${personal.email}?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(`From: ${name} <${email}>\n\n${message}`)}`
    window.location.href = mailto
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" ref={ref} className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label">Let's Connect</p>
          <h2 className="section-title gradient-text">Get in Touch</h2>
          <p className="text-slate-400 text-sm mt-2 max-w-md mx-auto">
            Open to new opportunities, collaborations, and conversations about engineering.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-4"
          >
            {[
              { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
              { icon: Phone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}` },
              { icon: MapPin, label: 'Location', value: personal.location },
              { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/rajendra-singh-997a49275', href: personal.linkedin },
              { icon: Github, label: 'GitHub', value: 'github.com/rockingworld88', href: personal.github },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="glass glass-hover rounded-xl p-4 flex items-center gap-4 border border-blue-500/15">
                <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <Icon size={16} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500">{label}</div>
                  {href ? (
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-sm text-slate-200 hover:text-blue-300 transition-colors">
                      {value}
                    </a>
                  ) : (
                    <span className="text-sm text-slate-200">{value}</span>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl border border-blue-500/20 p-6 space-y-4">
              <div>
                <label className="block text-xs font-mono text-blue-400 mb-1.5">Name</label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full bg-navy-950/60 border border-blue-500/20 rounded-lg px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-400/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-blue-400 mb-1.5">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="w-full bg-navy-950/60 border border-blue-500/20 rounded-lg px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-400/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-blue-400 mb-1.5">Message</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me what's on your mind..."
                  className="w-full bg-navy-950/60 border border-blue-500/20 rounded-lg px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-400/50 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                <Send size={15} />
                {sent ? 'Opening email client...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
