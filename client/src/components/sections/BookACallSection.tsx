import { useState } from 'react'
import { Clock, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'

function getDates() {
  const dates = []
  for (let i = 0; i < 6; i++) {
    const d = new Date()
    d.setDate(d.getDate() + i)
    dates.push(d)
  }
  return dates
}

function getTimeSlots() {
  const slots = []
  for (let h = 20; h < 24; h++) {
    for (const m of [0, 30]) {
      if (h === 23 && m === 30) break
      const date = new Date()
      date.setHours(h, m, 0, 0)
      slots.push(date)
    }
  }
  return slots
}

function formatTime(d: Date) {
  return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID'
const EMAILJS_BOOKING_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_BOOKING_TEMPLATE_ID || 'YOUR_BOOKING_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'

export default function BookACallSection() {
  const dates = getDates()
  const timeSlots = getTimeSlots()
  const [selectedDate, setSelectedDate] = useState<Date>(dates[0])
  const [selectedTime, setSelectedTime] = useState<Date | null>(null)
  const [customTime, setCustomTime] = useState('')
  const [reason, setReason] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleBookNow = async (e: React.FormEvent) => {
    e.preventDefault()
    const timeToBook = selectedTime || (customTime ? new Date(selectedDate.toDateString() + ' ' + customTime) : null)
    if (!timeToBook) return
    setStatus('loading')
    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_BOOKING_TEMPLATE_ID, {
        date: selectedDate.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        time: timeToBook.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        reason: reason || 'Not specified',
        to_email: 'omkar.a.wadkar@gmail.com',
      }, EMAILJS_PUBLIC_KEY)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="book-a-call" className="section overflow-hidden">
      <div className="text-center mb-20">
        <h2 className="section-heading">Book a Call</h2>
        <p className="section-intro">
          Select A Date And Time Slot Below. I Will Send You A Google Meet Invite For Our Conversation.
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-5 space-y-8"
        >
          <div className="card">
            <h3 className="text-[#3b82f6] font-semibold mb-6 tracking-tight uppercase text-sm">Select Date</h3>
            <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
              {dates.map((d) => {
                const isSelected = selectedDate.toDateString() === d.toDateString()
                return (
                  <button
                    key={d.toISOString()}
                    onClick={() => setSelectedDate(d)}
                    className={`flex flex-col items-center gap-2 min-w-[90px] px-4 py-3 rounded-xl border transition-all duration-300 ${
                      isSelected
                        ? 'border-[#3b82f6] bg-[#3b82f6]/20 shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                        : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                    }`}
                  >
                    <div className="text-xs font-medium text-gray-400">{d.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                    <div className={`text-lg font-semibold ${
                      isSelected ? 'text-[#3b82f6]' : 'text-[#e2e8f0]'
                    }`}>{d.getDate()}</div>
                    <div className="text-xs font-medium text-gray-500">{d.toLocaleDateString('en-US', { month: 'short' })}</div>
                  </button>
                )
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-7"
        >
          <div className="card p-10">
            <h3 className="text-[#3b82f6] font-semibold mb-6 tracking-tight uppercase text-sm">Select Time Slot</h3>

            <div className="space-y-3 mb-8">
              {timeSlots.map((slot) => {
                const isSelected = selectedTime?.toISOString() === slot.toISOString()
                return (
                  <button
                    key={slot.toISOString()}
                    onClick={() => setSelectedTime(slot)}
                    className={`w-full flex items-center justify-between gap-4 px-5 py-3.5 rounded-lg border transition-all duration-200 ${
                      isSelected
                        ? 'border-[#3b82f6] bg-[#3b82f6]/20 text-white shadow-[0_0_10px_rgba(59,130,246,0.25)]'
                        : 'border-gray-700 bg-gray-800/50 text-gray-300 hover:border-gray-600 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-gray-500 shrink-0" />
                      <span className="text-base font-medium">{formatTime(slot)}</span>
                    </div>
                    <div className={`w-6 h-6 rounded-full transition-colors ${
                      isSelected
                        ? 'bg-[#3b82f6] border-[#3b82f6]'
                        : 'border-gray-600 bg-transparent'
                    }`} />
                  </button>
                )
              })}
            </div>

            <div className="space-y-3 mb-8">
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Or Enter Custom Time</label>
              <div className="flex gap-3">
                <input
                  type="time"
                  className="flex-1 px-4 py-3.5 rounded-lg border border-gray-700 bg-[#020617] text-[#e2e8f0] placeholder-gray-500 focus:outline-none focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] transition-all text-base"
                  value={customTime}
                  onChange={(e) => {
                    setCustomTime(e.target.value)
                    if (e.target.value) setSelectedTime(null)
                  }}
                  placeholder="Custom time"
                />
                <span className="text-xs text-gray-500">HH:MM</span>
              </div>
              <p className="text-xs text-gray-500">Pick any time outside the preset slots above.</p>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Reason For Call</label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-[#020617] text-[#e2e8f0] placeholder-gray-500 focus:outline-none focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] transition-all"
                placeholder="E.g. Job opportunity, freelance project, collaboration..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>

            {status === 'error' && (
              <div className="mt-5 p-3 rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 text-sm flex items-center gap-2">
                Failed To Book. Please Try Again.
              </div>
            )}
            {status === 'success' && (
              <div className="mt-5 p-3 rounded-lg border border-green-500/20 bg-green-500/10 text-green-400 text-sm flex items-center gap-2">
                Call Booked! Check Your Email For The Google Meet Invite.
              </div>
            )}

            <button
              onClick={handleBookNow}
              disabled={!selectedTime && !customTime || status === 'loading'}
              className={`mt-8 w-full btn ${(!selectedTime && !customTime) ? 'opacity-50 cursor-not-allowed' : 'btn-solid'}`}
            >
              {status === 'loading' ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Booking...
                </span>
              ) : (
                <>
                  Book Now <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
