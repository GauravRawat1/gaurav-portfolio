import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, GraduationCap, Target, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'

const highlights = [
  { icon: GraduationCap, label: 'Degree', value: 'BCA (Bachelor of Computer Applications)' },
  { icon: MapPin, label: 'Location', value: profile.location },
  { icon: Target, label: 'Focus', value: 'Data Analytics & Business Intelligence' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div className="py-24 px-4">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 inline-flex">About Me</span>
          <h2 className="section-title">
            The story <span className="text-gradient">behind the data</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-5"
          >
            {profile.about.map((para, i) => (
              <p key={i} className="text-white/60 leading-relaxed text-base">
                {para}
              </p>
            ))}

            {/* Social row */}
            <div className="flex gap-3 pt-4">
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
                  className="btn-secondary !px-4 !py-2 text-xs"
                >
                  <Icon size={14} />
                  {label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-4"
          >
            {highlights.map(({ icon: Icon, label, value }) => (
              <div key={label} className="glass glass-hover rounded-2xl p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest">{label}</p>
                  <p className="text-white/90 text-sm font-medium mt-0.5">{value}</p>
                </div>
              </div>
            ))}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[
                { value: '5+', label: 'Projects' },
                { value: '5+', label: 'Certificates' },
                { value: '10+', label: 'Tech Skills' },
              ].map(({ value, label }) => (
                <div key={label} className="glass rounded-2xl p-4 text-center">
                  <p className="text-2xl font-bold text-gradient">{value}</p>
                  <p className="text-xs text-white/40 mt-1">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
