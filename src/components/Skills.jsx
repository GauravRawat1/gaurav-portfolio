import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code2, BarChart3, Database, Wrench } from 'lucide-react'
import { skillCategories } from '../data/skills'

const iconMap = { Code2, BarChart3, Database, Wrench }

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div className="py-24 px-4 relative">
      {/* Subtle divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-blue-500/20" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 inline-flex">Skills</span>
          <h2 className="section-title">
            Tools I work <span className="text-gradient">with</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-md mx-auto text-sm">
            My toolkit for turning raw data into meaningful insights.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((cat, ci) => {
            const Icon = iconMap[cat.icon] || Code2
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: ci * 0.1 }}
                className="glass glass-hover rounded-2xl p-6"
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Icon size={16} className="text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-white text-sm tracking-wide">{cat.label}</h3>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {cat.skills.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-base">{skill.icon}</span>
                          <span className="text-white/80 text-sm">{skill.name}</span>
                        </div>
                        <span className="text-xs text-white/40">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ duration: 1.2, delay: ci * 0.1 + si * 0.07, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-blue-600 to-blue-400"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
