import { createBrowserRouter } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import Home from '@/pages/Home'
import Contact from '@/pages/Contact'
import BookACallPage from '@/pages/BookACall'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'contact', Component: Contact },
      { path: 'book-a-call', Component: BookACallPage },
    ],
  },
])
