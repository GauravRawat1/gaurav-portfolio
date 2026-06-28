import { motion } from 'framer-motion'
import { Github, ExternalLink, CheckCircle, Clock } from 'lucide-react'

export default function ProjectCard({ project, index }) {
  const statusConfig = {
    completed: { label: 'Completed', icon: CheckCircle, color: 'text-green-400 bg-green-400/10 border-green-400/20' },
    'in-progress': { label: 'In Progress', icon: Clock, color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20' },
  }
  const status = statusConfig[project.status] || statusConfig.completed
  const StatusIcon = status.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass glass-hover rounded-2xl overflow-hidden group flex flex-col"
    >
      {/* Image / placeholder */}
      <div className="relative h-44 bg-gradient-to-br from-blue-900/20 to-[#141420] overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <span className="text-5xl opacity-30">📊</span>
              <p className="text-white/20 text-xs mt-2">Add screenshot in data/projects.js</p>
            </div>
          </div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 via-transparent to-transparent" />

        {/* Status badge */}
        <div className={`absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${status.color}`}>
          <StatusIcon size={12} />
          {status.label}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-semibold text-white text-base mb-2">{project.title}</h3>
        <p className="text-white/50 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Metrics */}
        {project.metrics && (
          <div className="flex gap-3 mb-4 pb-4 border-b border-white/[0.06]">
            {Object.entries(project.metrics).map(([key, val]) => (
              <div key={key} className="text-center flex-1">
                <p className="text-blue-400 font-semibold text-sm">{val}</p>
                <p className="text-white/30 text-xs capitalize">{key}</p>
              </div>
            ))}
          </div>
        )}

        {/* Links */}
        <div className="flex gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !px-4 !py-2 text-xs flex-1 justify-center"
            >
              <Github size={14} />
              GitHub
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !px-4 !py-2 text-xs flex-1 justify-center"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}
