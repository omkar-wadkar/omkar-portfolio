import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { motion } from 'framer-motion'
import { child } from '@/components/ui/animations'

const experiences = [
  {
    company: 'Techonsy Software Pvt. Ltd.',
    role: 'Full Stack Developer',
    period: 'December 2025 – Present',
    location: 'Pune, Maharashtra, India',
    description:
      'Develop And Enhance Full-Stack Web Applications Using React.js, TypeScript, Node.js, Express.js And Database Technologies. Build Reusable Frontend Components, Application Workflows, REST APIs And Database-Driven Features. Work Across Interconnected Modules, User Roles, Authentication, Validations And Third-Party Integrations. Analyse Business Requirements, Investigate Existing Codebases, Debug Issues And Deliver Feature Enhancements.',
    stats: [
      { label: 'Role', value: 'Full Stack Developer' },
      { label: 'Stack', value: 'MERN · TypeScript' },
      { label: 'Since', value: 'Dec 2025' },
    ],
  },
]

export default function ExperienceSection() {
  return (
    <section id="experience" className="section bg-gray-900/30 overflow-hidden">
      <ScrollReveal className="mb-20">
        <div className="mb-16">
          <h2 className="section-heading">Experience</h2>
          <p className="section-intro">Professional Experience As A Full Stack Developer.</p>
        </div>
      </ScrollReveal>

      <div className="space-y-12">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            variants={child}
            whileHover={{ y: -6 }}
            className="card"
          >
            <div className="flex flex-col md:flex-row items-start md:items-baseline justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-[#e2e8f0]">{exp.role}</h3>
                <p className="text-[#3b82f6] font-semibold tracking-tight">{exp.company}</p>
                <p className="text-gray-400 text-base mt-1">{exp.period} · {exp.location}</p>
              </div>
              <div className="flex gap-3 text-sm font-semibold text-gray-400">
                {exp.stats.map((s) => (
                  <span key={s.label} className="flex items-center gap-1">
                    {s.label}: <span className="text-[#e2e8f0]">{s.value}</span>
                  </span>
                ))}
              </div>
            </div>
            <p className="text-gray-300 text-base leading-relaxed mb-6">{exp.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
