
import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import logo from '../assets/logoo.png'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="overflow-hidden bg-[#0F223D] text-white">

      <div className="mx-auto max-w-[1440px] px-6 pb-16 pt-20 md:px-12 lg:px-20 lg:pt-28">

        <div className="grid gap-16 border-b border-white/15 pb-16 lg:grid-cols-[1.3fr_0.7fr_1fr] lg:gap-12">

          {/* BRAND */}
          <div>
            <a href="#home" className="inline-flex items-center bg-amber-50 rounded-4xl">
              <img
                src={logo}
                alt="K and R Solutions"
                className="h-16 w-auto max-w-[200px] object-contain"
              />
            </a>

            <p className="mt-8 max-w-[340px] text-sm leading-8 text-white/60">
              Civil engineering and infrastructure solutions
              built around the needs of communities, businesses
              and essential development.
            </p>

            <a
              href="https://wa.me/27671922978"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#F2B705] pb-2 text-xs font-semibold tracking-wider text-[#F2B705] transition-colors hover:text-white"
            >
              SPEAK TO OUR TEAM
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* QUICK LINKS */}
          <div>
            <p className="technical-font mb-8 text-[10px] tracking-[0.2em] text-[#F2B705]">
              EXPLORE
            </p>

            <nav className="flex flex-col items-start gap-5">
              {[
                ['Home', '#home'],
                ['About', '#about'],
                ['Services', '#services'],
                ['Projects', '#projects'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="text-sm text-white/65 transition-colors hover:text-[#F2B705]"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* CONTACT */}
          <div>
            <p className="technical-font mb-8 text-[10px] tracking-[0.2em] text-[#F2B705]">
              GET IN TOUCH
            </p>

            <a
              href="tel:+27671922978"
              className="group mb-7 flex items-start gap-4"
            >
              <Phone
                size={17}
                className="mt-1 shrink-0 text-[#F2B705]"
              />

              <div>
                <p className="technical-font mb-2 text-[9px] tracking-wider text-white/40">
                  CALL OUR TEAM
                </p>

                <p className="text-sm text-white transition-colors group-hover:text-[#F2B705]">
                  067 192 2978
                </p>
              </div>
            </a>

            <div className="flex items-start gap-4">
              <MapPin
                size={17}
                className="mt-1 shrink-0 text-[#F2B705]"
              />

              <div>
                <p className="technical-font mb-2 text-[9px] tracking-wider text-white/40">
                  VISIT US
                </p>

                <p className="max-w-[250px] text-sm leading-7 text-white/65">
                  1754 Aquamarine Street,
                  <br />
                  Khutsong, Carletonville,
                  <br />
                  2499, South Africa.
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=1754+Aquamarine+Street+Khutsong+Carletonville+2499"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold tracking-wider text-[#F2B705] transition-colors hover:text-white"
                >
                  GET DIRECTIONS
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* BRAND STATEMENT */}
        <div className="relative overflow-hidden py-16 md:py-20">
          <div className="pointer-events-none absolute -right-5 top-1/2 -translate-y-1/2 select-none">
            <span className="display-font text-[clamp(8rem,20vw,19rem)] font-bold leading-none tracking-tighter text-white/[0.035]">
              K&R
            </span>
          </div>

          <div className="relative z-10">
            <p className="technical-font mb-5 text-[9px] tracking-[0.2em] text-[#F2B705]">
              ENGINEERING THE FUTURE
            </p>

            <h2 className="display-font max-w-[850px] text-5xl font-semibold uppercase leading-[0.9] tracking-tight md:text-7xl lg:text-8xl">
              BUILDING
              <br />
              WHAT MATTERS.
            </h2>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col justify-between gap-5 border-t border-white/15 pt-7 md:flex-row md:items-center">

          <p className="technical-font text-[9px] tracking-wider text-white/40">
            © {currentYear} K&R SOLUTIONS. ALL RIGHTS RESERVED.
          </p>

          <p className="technical-font text-[9px] tracking-wider text-white/40">
            CIVIL ENGINEERING · INFRASTRUCTURE · CONSTRUCTION
          </p>

          <a
            href="#home"
            className="technical-font w-fit text-[9px] tracking-wider text-[#F2B705] transition-colors hover:text-white"
          >
            BACK TO TOP ↑
          </a>

        </div>

      </div>
    </footer>
  )
}

export default Footer
