import { Github, Linkedin, ArrowUp } from 'lucide-react'
import { motion } from 'framer-motion'

const socials = [
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/omkar-wadkar-34177116a' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/omkar-wadkar' },
]

export default function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-gray-800 px-6 pb-12 pt-16 max-w-5xl mx-auto">
      <motion.div
        whileHover={{ y: -2 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10"
      >
        <div className="flex items-center gap-1">
          <span className="text-[#3b82f6] font-semibold tracking-tight text-lg">OW</span>
          <span className="text-gray-500 text-xs font-medium tracking-wider uppercase">Omkar Wadkar</span>
        </div>
        <div className="flex gap-4 text-sm text-gray-400">
          <span>Made In Pune</span>
          <span className="mx-1">·</span>
          <span>{new Date().getFullYear()}</span>
        </div>
      </motion.div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-sm text-gray-500 border-t border-gray-800 pt-8">
        <div className="flex gap-4">
          {socials.map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="hover:text-[#3b82f6] transition-colors"
            >
              {s.label}
            </motion.a>
          ))}
        </div>
        <motion.div
          whileHover={{ y: -2 }}
          className="flex items-center gap-2 cursor-pointer hover:text-[#3b82f6] transition-colors"
          onClick={() => window.scrollTo(0, 0)}
        >
          <ArrowUp className="w-4 h-4" /> Back To Top
        </motion.div>
      </div>
    </footer>
  )
}
