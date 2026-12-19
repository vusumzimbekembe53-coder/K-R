
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import heroImage from '../assets/hero.jpg'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-85px)] overflow-hidden bg-[#F7F8FA]"
    >
      <div className="mx-auto grid min-h-[calc(100vh-85px)] max-w-[1600px] lg:grid-cols-2">

        {/* LEFT CONTENT */}
        <div className="relative z-10 flex flex-col justify-center px-6 py-20 md:px-12 lg:px-20 lg:py-24">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-8 flex items-center gap-3"
          >
            <span className="h-[2px] w-10 bg-[#F2B705]" />

            <span className="technical-font text-[10px] tracking-[0.2em] text-[#5C646D]">
              CIVIL ENGINEERING & INFRASTRUCTURE
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="display-font max-w-[700px] text-[clamp(4rem,8vw,7.8rem)] font-bold leading-[0.84] tracking-[-0.045em] text-[#0F223D]"
          >
            BUILDING
            <br />
            WHAT
            <br />
            <span className="text-[#F2B705]">MOVES</span>
            <br />
            COMMUNITIES.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-9 max-w-[440px] text-sm leading-7 text-[#5C646D] md:text-base"
          >
            Reliable civil engineering and infrastructure solutions.
            From bulk pipelines and concrete structures to earthworks
            and stormwater systems, we help build the foundations
            communities depend on.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="group flex items-center gap-5 bg-[#0F223D] px-7 py-5 text-xs font-semibold tracking-wider text-white transition-all duration-300 hover:bg-[#F2B705] hover:text-[#0F223D]"
            >
              DISCUSS YOUR PROJECT

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#services"
              className="flex items-center gap-3 px-4 py-5 text-xs font-semibold tracking-wider text-[#0F223D] transition-colors hover:text-[#9E4B32]"
            >
              EXPLORE SERVICES
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 flex items-center gap-3"
          >
            <MapPin size={15} className="text-[#F2B705]" />

            <span className="technical-font text-[10px] tracking-wider text-[#5C646D]">
              KHUTSONG · CARLETONVILLE · GAUTENG
            </span>
          </motion.div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="group relative min-h-[520px] overflow-hidden bg-[#0F223D] lg:min-h-full"
        >

          <img
            src={heroImage}
            alt="HDPE water pipeline butt-fusion welding equipment at a construction site"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1500ms] ease-out group-hover:scale-[1.03]"
          />

          {/* IMAGE OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F223D]/90 via-[#0F223D]/10 to-[#0F223D]/20" />

          {/* TOP LABEL */}
          <div className="absolute left-8 top-8 flex items-center gap-3 border border-white/30 bg-[#0F223D]/40 px-4 py-3 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#F2B705]" />

            <span className="technical-font text-[9px] tracking-[0.18em] text-white">
              INFRASTRUCTURE IN ACTION
            </span>
          </div>

          {/* IMAGE CAPTION */}
          <div className="absolute bottom-10 left-8 right-8 md:bottom-14 md:left-12 md:right-12">

            <div className="mb-5 h-px w-full bg-white/30" />

            <div className="flex items-end justify-between gap-5">

              <div>
                <p className="technical-font mb-3 text-[9px] tracking-[0.2em] text-[#F2B705]">
                  WATER & SEWER INFRASTRUCTURE
                </p>

                <h2 className="display-font text-4xl font-semibold leading-none text-white md:text-5xl">
                  PRECISION
                  <br />
                  PIPELINE WORK.
                </h2>

                <p className="mt-3 max-w-[350px] text-xs leading-6 text-white/70">
                  Specialist pipeline jointing and infrastructure solutions.
                </p>
              </div>

              <a
                href="#services"
                aria-label="Explore our services"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/50 text-white transition-all duration-300 hover:border-[#F2B705] hover:bg-[#F2B705] hover:text-[#0F223D]"
              >
                <ArrowDown size={19} />
              </a>

            </div>
          </div>

          {/* SIDE LABEL */}
          <div className="technical-font absolute right-5 top-1/2 hidden -translate-y-1/2 rotate-90 text-[9px] tracking-[0.25em] text-white/70 xl:block">
            K&R SOLUTIONS — INFRASTRUCTURE
          </div>

        </motion.div>

      </div>
    </section>
  )
}

export default Hero
