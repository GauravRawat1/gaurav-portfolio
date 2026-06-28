import { Github, Linkedin, Mail, BarChart3, Heart } from 'lucide-react'
import { profile } from '../data/profile'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/[0.06] py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
              <BarChart3 size={14} className="text-blue-400" />
            </div>
            <span className="font-semibold text-white/80 text-sm">
              Gaurav Rawat<span className="text-blue-400">.</span>
            </span>
          </div>

          {/* Tagline */}
          <p className="text-white/30 text-xs text-center">
            Made with <Heart size={11} className="inline text-pink-400 mx-1" /> · {year}
          </p>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { href: profile.github, icon: Github },
              { href: profile.linkedin, icon: Linkedin },
              { href: `mailto:${profile.email}`, icon: Mail },
            ].map(({ href, icon: Icon }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg glass glass-hover flex items-center justify-center text-white/40 hover:text-blue-400 transition-all"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
