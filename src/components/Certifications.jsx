import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, Award } from 'lucide-react'
import { certifications } from '../data/certifications'

export default function Certifications() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div className="py-24 px-4">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 inline-flex">Certifications</span>
          <h2 className="section-title">
            Credentials & <span className="text-gradient">achievements</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-5 flex items-start gap-4 group"
            >
              {/* Badge */}
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-2xl flex-shrink-0 group-hover:border-blue-500/40 transition-colors">
                {cert.badge}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-semibold text-white text-sm leading-tight">{cert.title}</h3>
                  {cert.credentialUrl && cert.credentialUrl !== '#' && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 transition-colors flex-shrink-0"
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
                <p className="text-blue-400/80 text-xs mb-1">{cert.platform}</p>
                <p className="text-white/40 text-xs mb-2">{cert.date}</p>
                <p className="text-white/50 text-xs leading-relaxed">{cert.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Placeholder CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-2 glass rounded-xl px-5 py-3 text-white/40 text-sm">
            <Award size={16} className="text-blue-400/60" />
            More certifications coming soon
          </div>
        </motion.div>
      </div>
    </div>
  )
}
