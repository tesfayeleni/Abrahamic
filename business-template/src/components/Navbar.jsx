import { useState, useEffect } from 'react'
import businessInfo from '../data/businessInfo'

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { label: 'Services',     href: '#services'     },
    { label: 'Gallery',      href: '#gallery'       },
    { label: 'Testimonials', href: '#testimonials'  },
    { label: 'Contact',      href: '#contact'       },
  ]

  const wa = `https://wa.me/${businessInfo.whatsapp}?text=Hello, I'd like to enquire about wedding planning services.`

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(250,245,238,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(201,160,80,0.2)' : 'none',
        padding: scrolled ? '0.75rem 0' : '1.5rem 0',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
        
          <div className="hidden sm:block">
            <div
              className="font-display text-lg font-medium leading-none"
              style={{ color: scrolled ? 'var(--maroon)' : 'var(--cream)' }}
            >
              {businessInfo.name}
            </div>
              <div className="flex items-center gap-2 mt-0.5">
                <img
                  src="/images/logo.png"
                  alt="logo"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover ring-2 ring-[rgba(201,160,80,0.5)] shadow-md"
                />
                <div
                  className="text-xs tracking-widest"
                  style={{
                    color: scrolled ? 'var(--gold)' : 'rgba(250,245,238,0.6)',
                  }}
                >
                  SPIRITUAL WEDDINGS and INBOUND GUESTS MANAGEMENT
                </div>
              </div>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              className="text-xs tracking-widest uppercase font-light transition-all duration-300"
              style={{ color: scrolled ? 'var(--warm-mid)' : 'rgba(250,245,238,0.75)' }}
              onMouseEnter={e => e.target.style.color = 'var(--gold)'}
              onMouseLeave={e => e.target.style.color = scrolled ? 'var(--warm-mid)' : 'rgba(250,245,238,0.75)'}
            >
              {l.label}
            </a>
          ))}
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-maroon">
            Book Now
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {[0,1,2].map(i => (
            <span
              key={i}
              className="block w-6 h-px transition-all duration-300"
              style={{
                background: scrolled ? 'var(--maroon)' : 'var(--cream)',
                transform: menuOpen
                  ? i === 0 ? 'rotate(45deg) translateY(5px)' : i === 2 ? 'rotate(-45deg) translateY(-5px)' : 'scaleX(0)'
                  : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-400"
        style={{
          maxHeight: menuOpen ? '20rem' : '0',
          background: 'var(--cream)',
          borderTop: menuOpen ? '1px solid rgba(201,160,80,0.2)' : 'none',
        }}
      >
        <div className="flex flex-col px-6 py-6 gap-5">
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-xs tracking-widest uppercase pb-3 border-b"
              style={{ color: 'var(--warm-mid)', borderColor: 'rgba(201,160,80,0.15)' }}
            >
              {l.label}
            </a>
          ))}
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-maroon text-center mt-2">
            Book Now
          </a>
        </div>
      </div>
    </nav>
  )
}
