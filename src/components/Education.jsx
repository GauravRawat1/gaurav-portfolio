import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, Calendar, Star } from 'lucide-react'
import { education } from '../data/education'

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div className="py-24 px-4">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 inline-flex">Education</span>
          <h2 className="section-title">
            Academic <span className="text-gradient">foundation</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/30 via-blue-500/10 to-transparent" />

          <div className="space-y-8">
            {education.map((edu, i) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative flex gap-6"
              >
                {/* Dot */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-[#0a0a0f] border border-blue-500/30 flex items-center justify-center shadow-lg shadow-blue-500/10">
                    <GraduationCap size={18} className="text-blue-400" />
                  </div>
                </div>

                {/* Card */}
                <div className="glass glass-hover rounded-2xl p-5 flex-1">
                  <div className="flex items-start justify-between mb-3 gap-3">
                    <div>
                      <h3 className="font-semibold text-white text-base">{edu.degree}</h3>
                      <p className="text-blue-400/80 text-sm mt-0.5">{edu.college}</p>
                      {edu.university && (
                        <p className="text-white/40 text-xs mt-0.5">{edu.university}</p>
                      )}
                    </div>
                    {edu.status === 'pursuing' && (
                      <span className="flex-shrink-0 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs">
                        Pursuing
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mb-3">
                    <div className="flex items-center gap-1.5 text-white/40 text-xs">
                      <Calendar size={13} />
                      {edu.duration}
                    </div>
                    <div className="flex items-center gap-1.5 text-white/40 text-xs">
                      <Star size={13} className="text-yellow-400/60" />
                      CGPA/Score: <span className="text-white/60">{edu.cgpa}</span>
                    </div>
                  </div>

                  {edu.highlights && edu.highlights.length > 0 && (
                    <ul className="space-y-1">
                      {edu.highlights.map((h, hi) => (
                        <li key={hi} className="flex items-start gap-2 text-white/50 text-xs">
                          <span className="w-1 h-1 rounded-full bg-blue-400/50 mt-1.5 flex-shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
