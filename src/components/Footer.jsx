import { Github, Linkedin, Mail } from 'lucide-react'
import { personal } from '../data'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-blue-500/10 py-10 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="font-mono text-sm text-blue-400">&lt;raj.singh /&gt;</p>
          <p className="text-xs text-slate-600 mt-1">Electrical & Automation Engineer · Haslet, TX</p>
        </div>

        <div className="flex items-center gap-3">
          {[
            { href: `mailto:${personal.email}`, icon: Mail },
            { href: personal.linkedin, icon: Linkedin },
            { href: personal.github, icon: Github },
          ].map(({ href, icon: Icon }) => (
            <a
              key={href}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-500 hover:text-blue-400 hover:bg-blue-500/10 transition-all duration-200"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        <p className="text-xs text-slate-600">© {year} Rajendra Singh</p>
      </div>
    </footer>
  )
}
