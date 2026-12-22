import express from 'express'
import { bookCall } from '../controllers/bookingController.js'

const router = express.Router()

router.post('/', bookCall)

export default router
