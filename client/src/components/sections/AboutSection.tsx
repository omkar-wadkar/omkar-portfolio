import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { motion } from 'framer-motion'

const summary =
  'Full Stack Developer With 1 Year Of Experience Building Scalable Web Applications And Delivering End-To-End Solutions. Skilled In Requirement Analysis, Development, Deployment, Problem-Solving And AI-Assisted Engineering.'

export default function AboutSection() {
  return (
    <section id="about-me" className="section overflow-hidden">
      <ScrollReveal className="mb-20">
        <div className="mb-16">
          <h2 className="section-heading">About Me</h2>
          <p className="section-intro">
            I'm Omkar Wadkar, A Full Stack & MERN Stack Developer Based In Pune, India. I Build
            Production-Ready Web Applications With Clean Code, Performance, And Maintainability In Mind.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-12 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-7 card"
        >
          <p className="text-gray-300 text-base leading-relaxed mb-6">{summary}</p>
          <div className="grid grid-cols-2 gap-6 text-base">
            <div>
              <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-1">Location</p>
              <p className="text-[#e2e8f0]">Pune, Maharashtra, India</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-1">Availability</p>
              <p className="text-[#3b82f6]">Open To Work</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-1">Role</p>
              <p className="text-[#e2e8f0]">Full Stack Developer</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-1">Work Type</p>
              <p className="text-[#e2e8f0]">Full-Time · Freelance</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-5 space-y-6"
        >
          <motion.div
            whileHover={{ y: -4 }}
            className="card"
          >
            <h3 className="text-[#3b82f6] font-semibold mb-4 tracking-tight uppercase text-sm">What I Do</h3>
            <ul className="space-y-3 text-base text-gray-300 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-[#3b82f6] mt-0.5">▹</span>
                End-To-End MERN Stack Application Development
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#3b82f6] mt-0.5">▹</span>
                Reusable React Components & REST APIs
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#3b82f6] mt-0.5">▹</span>
                Authentication, Validation & Third-Party Integrations
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#3b82f6] mt-0.5">▹</span>
                Deployment, Docker & CI/CD Pipelines
              </li>
            </ul>
          </motion.div>
          <motion.div
            whileHover={{ y: -4 }}
            className="card"
          >
            <h3 className="text-[#3b82f6] font-semibold mb-4 tracking-tight uppercase text-sm">Open To</h3>
            <ul className="space-y-3 text-base text-gray-300 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-[#3b82f6] mt-0.5">▹</span>
                Full-Time Roles (Pune / Remote)
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#3b82f6] mt-0.5">▹</span>
                Freelance & Contract Projects
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#3b82f6] mt-0.5">▹</span>
                Startup & Product-Based Engineering
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
