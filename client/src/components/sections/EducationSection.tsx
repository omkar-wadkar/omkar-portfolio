import { motion } from 'framer-motion'

const education = [
  { degree: 'M.Sc. Computer Science', institution: "Sir Parshurambhau College, Pune", year: '2026', grade: 'CGPA: 8.77' },
  { degree: 'B.Sc. Computer Science', institution: 'MMCC, Pune', year: '2024', grade: 'CGPA: 8.81' },
  { degree: 'HSC', institution: "Abasaheb Garware College, Pune", year: '2021', grade: '78.67 %' },
  { degree: 'SSC', institution: 'SSPM Day School & Jr. College, Pune', year: '2019', grade: '80.80 %' },
]

export default function EducationSection() {
  return (
    <section id="education" className="section bg-gray-900/30 overflow-hidden">
      <div className="mb-16">
        <h2 className="section-heading">Education</h2>
        <p className="section-intro">Academic Background In Computer Science.</p>
      </div>

      <div className="space-y-8">
        {education.map((edu, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="card"
          >
            <div className="flex flex-col md:flex-row items-start md:items-baseline justify-between gap-3 mb-2">
              <div>
                <h3 className="text-[#e2e8f0] font-semibold tracking-tight">{edu.degree}</h3>
                <p className="text-gray-400 text-base">{edu.institution}</p>
              </div>
              <div className="text-right hidden md:block">
                <p className="text-[#3b82f6] font-medium text-base">{edu.year}</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-start text-base text-gray-400">
              <span className="font-medium">{edu.grade}</span>
              <span>{edu.year}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
