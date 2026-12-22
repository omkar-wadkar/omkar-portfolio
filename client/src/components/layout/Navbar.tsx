import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { href: '/#skills', label: 'Skills' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#about-me', label: 'About Me' },
  { href: '/#contact', label: 'Contact' },
  { href: '/book-a-call', label: 'Book a Call' },
]

export default function Navbar() {
  const location = useLocation()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#020617]/80 backdrop-blur border-b border-gray-800">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-1">
            <span className="text-[#3b82f6] font-semibold tracking-tight text-lg">OW</span>
            <span className="text-gray-500 text-xs font-medium tracking-wider uppercase">Omkar Wadkar</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-base">
            {navLinks.map((link) => {
              const isActive =
                location.pathname === link.href ||
                (link.href !== '/' && location.hash.includes(link.href.replace('#', '')))
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`nav-link ${isActive ? 'text-[#3b82f6]' : ''}`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          <div className="hidden md:block">
            <a href="/book-a-call" className="btn btn-solid text-sm">
              Book a Call
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
