import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowRight, ChevronDown } from 'lucide-react'
import { profile } from '../data/profile'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

export default function Hero() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-16 overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/8 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-pink-500/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/3 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDBNIDAgMjAgTCA0MCAyMCBNIDIwIDAgTCAyMCA0ME0gMCAzMCBMIDQwIDMwIE0gMzAgMCBMIDMwIDQwIiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wMikiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div {...fadeUp(0.1)} className="flex justify-center mb-8">
          <span className="section-label">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            {profile.heroFocus}
          </span>
        </motion.div>

        {/* Profile image */}
        <motion.div {...fadeUp(0.2)} className="flex justify-center mb-8">
          <div className="relative animate-float">
            {profile.profileImage ? (
              <img
                src={profile.profileImage}
                alt={profile.name}
                className="w-28 h-28 rounded-2xl object-cover border-2 border-blue-500/30 shadow-2xl shadow-blue-500/20"
              />
            ) : (
              <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-blue-600/30 to-blue-800/20 border border-blue-500/30 flex items-center justify-center shadow-2xl shadow-blue-500/20">
                <span className="text-4xl font-bold text-gradient">GR</span>
              </div>
            )}
            {/* Status badge */}
            <div className="absolute -bottom-2 -right-2 flex items-center gap-1.5 bg-[#141420] border border-white/10 rounded-full px-3 py-1 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-white/70">Open to work</span>
            </div>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1 {...fadeUp(0.3)} className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
          Hi, I'm{' '}
          <span className="text-gradient animate-gradient-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500">
            {profile.name}
          </span>
        </motion.h1>

        {/* Title */}
        <motion.p {...fadeUp(0.4)} className="text-xl md:text-2xl text-white/60 mb-4 font-light">
          {profile.title}
        </motion.p>

        {/* Tagline */}
        <motion.p {...fadeUp(0.5)} className="text-base md:text-lg text-white/40 mb-10 italic max-w-xl mx-auto">
          "{profile.tagline}"
        </motion.p>

        {/* CTA Buttons */}
        <motion.div {...fadeUp(0.6)} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a href="#projects" onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-primary group">
            View Projects
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary group"
          >
            <Download size={16} className="group-hover:-translate-y-0.5 transition-transform" />
            Download Resume
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div {...fadeUp(0.7)} className="flex items-center justify-center gap-4">
          {[
            { href: profile.github, icon: Github, label: 'GitHub' },
            { href: profile.linkedin, icon: Linkedin, label: 'LinkedIn' },
            { href: `mailto:${profile.email}`, icon: Mail, label: 'Email' },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-xl glass glass-hover flex items-center justify-center text-white/50 hover:text-blue-400 transition-all duration-300"
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </motion.div>
    </div>
  )
}
