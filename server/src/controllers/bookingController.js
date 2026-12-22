import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

export const bookCall = async (req, res) => {
  try {
    const { date, time, reason } = req.body

    if (!date || !time) {
      return res.status(400).json({ error: 'Date and time are required' })
    }

    const bookingDate = new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    const bookingTime = new Date(time).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })

    const mailOptions = {
      from: `"Portfolio Booking" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER,
      subject: `New Call Booking - ${bookingDate} at ${bookingTime}`,
      html: `
        <h2>New Call Booking Request</h2>
        <p><strong>Date:</strong> ${bookingDate}</p>
        <p><strong>Time:</strong> ${bookingTime}</p>
        <p><strong>Reason:</strong> ${reason || 'Not specified'}</p>
        <hr />
        <p>Please create a Google Meet calendar event and send invites to both you and the requester.</p>
      `,
    }

    // Only send email if SMTP credentials are configured
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      await transporter.sendMail(mailOptions)
    }

    // TODO: Google Meet / Calendar integration
    // To auto-create a Google Meet calendar event and send invites:
    // 1. Set up a Google Cloud project and enable Google Calendar API
    // 2. Create OAuth2 credentials (service account or user OAuth)
    // 3. Install: npm install googleapis
    // 4. Use google.calendar('v3').events.insert() with conferenceDataVersion: 1
    //    to auto-generate a Google Meet link
    // 5. Add attendees (Omkar's email + user's email) to send invites

    res.status(200).json({
      success: true,
      message: 'Booking received. We will send you a Google Meet invite shortly.',
      data: { date: bookingDate, time: bookingTime, reason },
    })
  } catch (error) {
    console.error('Booking error:', error)
    res.status(500).json({ error: 'Server error. Please try again later.' })
  }
}
