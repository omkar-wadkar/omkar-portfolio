import { motion } from 'framer-motion'

export default function WorkSection() {
  return (
    <section id="work" className="section overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <h2 className="section-heading">work</h2>
        <p className="section-intro">
          client work and organization projects are kept confidential. happy to discuss in conversation.
        </p>
      </motion.div>
    </section>
  )
}
