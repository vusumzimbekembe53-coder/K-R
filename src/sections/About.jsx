
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const capabilities = [
  {
    number: '01',
    title: 'ENGINEERING',
    description:
      'Technical planning, site surveying and practical engineering support for infrastructure projects.',
  },
  {
    number: '02',
    title: 'CONSTRUCTION',
    description:
      'Civil construction services covering pipelines, concrete structures, drainage and earthworks.',
  },
  {
    number: '03',
    title: 'MAINTENANCE',
    description:
      'Infrastructure maintenance and support to help keep essential systems operating effectively.',
  },
]

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* SECTION INTRODUCTION */}
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F2B705]" />

              <span className="technical-font text-[10px] tracking-[0.2em] text-[#5C646D]">
                ABOUT K&R SOLUTIONS
              </span>
            </div>

            <h2 className="display-font max-w-[500px] text-6xl font-bold uppercase leading-[0.9] tracking-tight text-[#0F223D] md:text-7xl lg:text-8xl">
              BUILT WITH
              <br />
              <span className="text-[#F2B705]">PURPOSE.</span>
              <br />
              BUILT TO LAST.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col justify-end"
          >
            <p className="max-w-[650px] text-base leading-8 text-[#5C646D] md:text-lg">
              K and R Solution is a civil engineering and infrastructure
              construction company based in Khutsong, Carletonville.
              The company provides construction and technical services
              across essential infrastructure disciplines.
            </p>

            <p className="mt-5 max-w-[650px] text-sm leading-7 text-[#5C646D]">
              From water mains and sewer systems to concrete works,
              drainage and construction projects, the focus is on
              practical solutions that respond to the needs of each site.
            </p>

            <a
              href="#services"
              className="group mt-9 inline-flex w-fit items-center gap-4 border-b border-[#0F223D]/30 pb-3 text-xs font-semibold tracking-[0.12em] text-[#0F223D] transition-colors hover:border-[#F2B705] hover:text-[#9E4B32]"
            >
              EXPLORE OUR CAPABILITIES

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </div>

        {/* CAPABILITIES */}
        <div className="mt-24 border-t border-[#0F223D]/15">
          <div className="grid md:grid-cols-3">

            {capabilities.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="group border-b border-[#0F223D]/15 py-9 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"
              >
                <div className="mb-12 flex items-center justify-between">
                  <span className="technical-font text-xs text-[#9E4B32]">
                    / {item.number}
                  </span>

                  <span className="h-2 w-2 bg-[#F2B705] transition-transform duration-300 group-hover:rotate-45 group-hover:scale-150" />
                </div>

                <h3 className="display-font text-4xl font-semibold tracking-wide text-[#0F223D]">
                  {item.title}
                </h3>

                <p className="mt-4 max-w-[330px] text-sm leading-7 text-[#5C646D]">
                  {item.description}
                </p>
              </motion.div>
            ))}

          </div>
        </div>

        {/* LOCATION STRIP */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 flex flex-col justify-between gap-6 bg-[#0F223D] p-8 md:flex-row md:items-center md:px-12 md:py-10"
        >
          <div>
            <p className="technical-font text-[9px] tracking-[0.2em] text-[#F2B705]">
              BASED IN GAUTENG
            </p>

            <h3 className="display-font mt-3 text-4xl font-semibold text-white md:text-5xl">
              KHUTSONG, CARLETONVILLE.
            </h3>
          </div>

          <a
            href="#contact"
            className="group flex w-fit items-center gap-5 bg-[#F2B705] px-6 py-4 text-xs font-bold tracking-wider text-[#0F223D] transition-colors hover:bg-white"
          >
            GET IN TOUCH

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>

      </div>
    </section>
  )
}

export default About
