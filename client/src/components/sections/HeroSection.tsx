import { ArrowRight, Github, Linkedin } from 'lucide-react'
import { MockupCard } from '@/components/ui/MockupCard'
import { GradientMesh } from '@/components/ui/Blob'

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-24 px-6 max-w-5xl mx-auto overflow-hidden">
      <GradientMesh />
      <div className="relative z-10 max-w-2xl">
        <div className="text-gray-500 text-xs font-medium tracking-wider uppercase mb-3">
          Available For Work & Freelance
        </div>
        <h1 className="text-5xl md:text-7xl font-normal tracking-tight text-[#e2e8f0] leading-tight mb-6">
          Hey, I'm<span className="font-semibold"> Omkar.</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-xl mb-10 leading-relaxed">
          Full Stack & MERN Developer Building Scalable Web Applications And End-To-End Solutions.
          Open To Full-Time Roles And Freelance Collaborations.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#skills" className="btn btn-solid">
            See My Skills <ArrowRight className="w-4 h-4" />
          </a>
          <a href="mailto:omkar.a.wadkar@gmail.com" className="btn btn-ghost">
            Contact Me
          </a>
        </div>
        <div className="mt-8 mb-12 flex items-center gap-5">
          <a
            href="https://github.com/omkar-wadkar"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg border border-gray-700 bg-[#020617] flex items-center justify-center text-gray-400 hover:text-[#3b82f6] hover:border-[#3b82f6] hover:bg-gray-800 transition-all"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/omkar-wadkar-34177116a"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg border border-gray-700 bg-[#020617] flex items-center justify-center text-gray-400 hover:text-[#3b82f6] hover:border-[#3b82f6] hover:bg-gray-800 transition-all"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </div>
      <div className="relative z-0">
        <MockupCard className="mt-16 md:mt-0" />
      </div>
    </section>
  )
}
