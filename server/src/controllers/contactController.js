import Contact from '../models/Contact.js'

export const submitContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' })
    }

    const contact = await Contact.create({ name, email, subject, message })

    res.status(201).json({
      success: true,
      message: 'Message received successfully',
      data: { id: contact._id },
    })
  } catch (error) {
    console.error('Contact submission error:', error)
    res.status(500).json({ error: 'Server error. Please try again later.' })
  }
}
