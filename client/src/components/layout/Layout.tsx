import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Cursor from '@/components/ui/Cursor'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Cursor />
      <Navbar />
      <main className="flex-grow">{<Outlet />}</main>
      <Footer />
    </div>
  )
}
