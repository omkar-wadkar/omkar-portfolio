import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { GradientMesh } from '@/components/ui/Blob'
import { motion } from 'framer-motion'
import { child, staggerContainer } from '@/components/ui/animations'

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap', 'Vite'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST API Development', 'API Integration'],
  },
  {
    title: 'Databases & ORM',
    skills: ['MongoDB', 'PostgreSQL', 'Prisma ORM', 'SQL'],
  },
  {
    title: 'Auth & Validation',
    skills: ['JWT', 'OAuth 2.0', 'bcrypt', 'Zod'],
  },
  {
    title: 'DevOps & Version Control',
    skills: ['Git', 'GitHub', 'Docker', 'Kubernetes', 'AWS', 'CI/CD'],
  },
  {
    title: 'AI-Assisted Development',
    skills: ['Claude Code', 'Antigravity', 'Cursor', 'Groq', 'LLM Integration', 'AI Agents'],
  },
]

export default function SkillsSection() {
  return (
    <section id="skills" className="section overflow-hidden">
      <GradientMesh className="top-1/3 -left-20 w-[600px] h-[300px]" />
      <ScrollReveal className="mb-20">
        <div className="mb-16">
          <h2 className="section-heading">Skills</h2>
          <p className="section-intro">
            Technical Stack Used Across Full-Stack Applications, APIs, And AI-Assisted Engineering Workflows.
          </p>
        </div>
      </ScrollReveal>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-3 gap-6"
      >
        {skillGroups.map((group) => (
          <motion.div
            key={group.title}
            variants={child}
            whileHover={{ y: -4 }}
            className="card group"
          >
            <h3 className="text-[#3b82f6] font-semibold mb-4 tracking-tight uppercase text-sm group-hover:text-white transition-colors">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full border border-gray-700 text-sm font-medium text-gray-400 hover:border-[#3b82f6] hover:text-[#3b82f6] hover:bg-[#3b82f6]/10 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
