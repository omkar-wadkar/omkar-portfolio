import { useState } from 'react'
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'

const contacts = [
  { icon: Mail, label: 'Email', value: 'omkar.a.wadkar@gmail.com', href: 'mailto:omkar.a.wadkar@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 9975287998', href: 'tel:+919975287998' },
  { icon: MapPin, label: 'Location', value: 'Pune, Maharashtra, India' },
]

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID'
const EMAILJS_CONTACT_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID || 'YOUR_CONTACT_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_CONTACT_TEMPLATE_ID, {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_email: 'omkar.a.wadkar@gmail.com',
      }, EMAILJS_PUBLIC_KEY)
      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <h2 className="section-heading">Building Something? Say Hi.</h2>
        <p className="section-intro">
          Open To Full-Time Opportunities And Freelance Projects. Send Me A Message And I Will Get Back To You Soon.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-12 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-5 space-y-8"
        >
          <div className="space-y-6">
            {contacts.map((c) => (
              <motion.div
                key={c.label}
                whileHover={{ x: 4 }}
                className="flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-lg border border-gray-700 flex items-center justify-center text-[#3b82f6] flex-shrink-0">
                  <c.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-1">{c.label}</p>
                  {c.href ? (
                    <a href={c.href} className="text-[#e2e8f0] font-semibold text-base hover:text-[#3b82f6] transition-colors">
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-[#e2e8f0] font-semibold text-base">{c.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div whileHover={{ y: -4 }} className="card">
            <h3 className="text-[#3b82f6] font-semibold mb-4 tracking-tight uppercase text-sm">Let's Collaborate</h3>
            <p className="text-gray-300 text-base mb-6 leading-relaxed">
              Whether You Have A Project Idea, A Full-Time Role, Or Just Want To Connect — I'd Love To Hear From You.
            </p>
            <div className="flex gap-4">
              <a href="mailto:omkar.a.wadkar@gmail.com" className="btn btn-solid flex-1 text-sm">
                Email Me
              </a>
              <a
                href="https://www.linkedin.com/in/omkar-wadkar-34177116a"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost flex-1 text-sm"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-7"
        >
          <motion.div whileHover={{ y: -4 }} className="card p-10">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-[#020617] text-[#e2e8f0] placeholder-gray-500 focus:outline-none focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] transition-all"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-[#020617] text-[#e2e8f0] placeholder-gray-500 focus:outline-none focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] transition-all"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Subject</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-[#020617] text-[#e2e8f0] placeholder-gray-500 focus:outline-none focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] transition-all"
                  placeholder="Job Opportunity / Freelance Project"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Message</label>
                <textarea
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-[#020617] text-[#e2e8f0] placeholder-gray-500 focus:outline-none focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] transition-all"
                  placeholder="Tell Me About Your Project Or Role..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              {status === 'error' && (
                <div className="p-3 rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 text-sm flex items-center gap-2">
                  Failed To Send Message. Please Try Again.
                </div>
              )}
              {status === 'success' && (
                <div className="p-3 rounded-lg border border-green-500/20 bg-green-500/10 text-green-400 text-sm flex items-center gap-2">
                  Message Sent Successfully!
                </div>
              )}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn btn-solid w-full"
              >
                {status === 'loading' ? 'Sending...' : (
                  <>
                    Send Message <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
