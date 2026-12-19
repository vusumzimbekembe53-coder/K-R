
import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import logo from '../assets/logoo.png'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'HOME', href: '#home' },
    { name: 'ABOUT', href: '#about' },
    { name: 'SERVICES', href: '#services' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'CONTACT', href: '#contact' },
  ]

  return (
    <header className="relative z-50 w-full border-b border-[#0F223D]/10 bg-[#F7F8FA]">
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-4 md:px-12 lg:px-20">

        {/* COMPANY LOGO */}
        <a href="#home" className="flex shrink-0 items-center">
          <img
            src={logo}
            alt="K and R Solutions"
            className="h-12 w-auto max-w-[170px] object-contain md:h-14"
          />
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] font-semibold tracking-[0.12em] text-[#5C646D] transition-colors duration-300 hover:text-[#F2B705]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* DESKTOP CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-3 bg-[#0F223D] px-6 py-3 text-xs font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-[#F2B705] hover:text-[#0F223D] lg:flex"
        >
          REQUEST A QUOTE
          <ArrowUpRight size={16} />
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[#0F223D] lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="border-t border-[#0F223D]/10 bg-[#F7F8FA] px-6 py-7 lg:hidden">
          <div className="flex flex-col gap-6">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold tracking-widest text-[#0F223D]"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-[#0F223D] px-5 py-4 text-xs font-semibold tracking-wider text-white"
            >
              REQUEST A QUOTE
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
