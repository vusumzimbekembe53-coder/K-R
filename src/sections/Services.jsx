
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

import culvertImage from '../assets/1.jpg'
import pipeMaterialsImage from '../assets/2.jpg'
import concreteImage from '../assets/4.jpg'
import trenchingImage from '../assets/5.jpg'
import pipelineConnectionImage from '../assets/6.jpg'

const services = [
  {
    number: '01',
    title: 'Water & Sewer Infrastructure',
    description:
      'Water mains, sewer systems, pipeline installation and specialist HDPE pipe jointing for infrastructure projects.',
    image: trenchingImage,
    imageAlt: 'Water pipeline being installed in an excavated trench',
    imageLabel: 'PIPELINE INSTALLATION',
    tags: ['Water Mains', 'Sewer Systems', 'Pipeline Jointing'],
    featured: true,
  },
  {
    number: '02',
    title: 'Building & Construction',
    description:
      'Building construction, commercial building projects and concrete pouring for structural and infrastructure requirements.',
    image: concreteImage,
    imageAlt: 'Concrete slab construction work',
    imageLabel: 'CONCRETE WORKS',
    tags: ['Building Construction', 'Commercial Construction', 'Concrete Pouring'],
  },
  {
    number: '03',
    title: 'Drilling Services',
    description:
      'Specialist drilling services for projects requiring ground penetration and technical drilling solutions.',
    image: null,
    tags: ['Core Drilling', 'Inclined Drilling', 'Percussion Drilling'],
  },
  {
    number: '04',
    title: 'Drainage & Irrigation',
    description:
      'Drainage systems, culvert installation and irrigation infrastructure designed around site requirements.',
    image: culvertImage,
    imageAlt: 'Culvert installation at a civil engineering construction site',
    imageLabel: 'DRAINAGE INFRASTRUCTURE',
    tags: ['Drainage Systems', 'Irrigation Systems'],
  },
  {
    number: '05',
    title: 'Grouting & Installation',
    description:
      'Cavity filling, grouting and the design and installation of infrastructure-related systems.',
    image: pipelineConnectionImage,
    imageAlt: 'Workers connecting a large water pipeline',
    imageLabel: 'PIPELINE CONNECTIONS',
    tags: ['Cavity Filling', 'Grouting', 'System Installation'],
  },
  {
    number: '06',
    title: 'Plumbing & Maintenance',
    description:
      'Plumbing services and ongoing maintenance support for building and infrastructure systems.',
    image: pipeMaterialsImage,
    imageAlt: 'Large pipes prepared for infrastructure installation',
    imageLabel: 'INFRASTRUCTURE MATERIALS',
    tags: ['Plumbing Services', 'Ongoing Maintenance'],
  },
]

const Services = () => {
  return (
    <section
      id="services"
      className="bg-[#F7F8FA] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* SECTION HEADER */}
        <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F2B705]" />

              <span className="technical-font text-[10px] tracking-[0.2em] text-[#5C646D]">
                WHAT WE DO
              </span>
            </div>

            <h2 className="display-font text-6xl font-bold uppercase leading-[0.88] tracking-tight text-[#0F223D] md:text-8xl">
              SERVICES
              <br />
              <span className="text-[#F2B705]">THAT BUILD.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-[460px] text-sm leading-8 text-[#5C646D] lg:justify-self-end"
          >
            From essential water and sewer infrastructure to construction,
            drilling and maintenance, explore the range of services offered
            by K and R Solution.
          </motion.p>
        </div>

        {/* SERVICES GRID */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service, index) => (
            <motion.article
              key={service.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: (index % 3) * 0.1,
              }}
              className="group flex flex-col overflow-hidden border border-[#0F223D]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0F223D]/5"
            >

              {/* SERVICE IMAGE */}
              {service.image ? (
                <div className="relative h-[240px] overflow-hidden bg-[#0F223D]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F223D]/70 via-transparent to-transparent" />

                  <span className="technical-font absolute bottom-5 left-6 text-[9px] tracking-[0.18em] text-white">
                    {service.imageLabel}
                  </span>
                </div>
              ) : (
                <div className="relative flex h-[240px] items-end overflow-hidden bg-[#0F223D] p-6">
                  <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
                  <div className="absolute -right-5 -top-12 h-48 w-48 rounded-full border border-white/10" />

                  <span className="technical-font relative text-[9px] tracking-[0.18em] text-[#F2B705]">
                    TECHNICAL CONSTRUCTION SERVICES
                  </span>
                </div>
              )}

              {/* SERVICE CONTENT */}
              <div className="flex flex-1 flex-col p-7 md:p-8">

                <div className="mb-9 flex items-center justify-between">
                  <span className="technical-font text-xs text-[#9E4B32]">
                    / {service.number}
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-[#0F223D]/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F2B705]"
                  />
                </div>

                <h3 className="display-font max-w-[340px] text-4xl font-semibold uppercase leading-[0.95] text-[#0F223D]">
                  {service.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-[#5C646D]">
                  {service.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#0F223D]/10 px-3 py-2 text-[9px] font-medium tracking-wide text-[#5C646D]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="mt-9 flex w-fit items-center gap-3 border-b border-[#0F223D]/20 pb-2 text-[10px] font-semibold tracking-[0.12em] text-[#0F223D] transition-colors hover:border-[#F2B705] hover:text-[#9E4B32]"
                >
                  ENQUIRE ABOUT THIS SERVICE
                  <ArrowUpRight size={14} />
                </a>

              </div>
            </motion.article>
          ))}

        </div>

        {/* BOTTOM CTA */}
        <div className="mt-16 flex flex-col justify-between gap-7 border-t border-[#0F223D]/15 pt-9 md:flex-row md:items-center">

          <p className="max-w-[550px] text-sm leading-7 text-[#5C646D]">
            Have a project in mind? Speak to the team about your
            construction or infrastructure requirements.
          </p>

          <a
            href="#contact"
            className="group flex w-fit items-center gap-5 bg-[#0F223D] px-7 py-5 text-xs font-semibold tracking-wider text-white transition-colors duration-300 hover:bg-[#F2B705] hover:text-[#0F223D]"
          >
            DISCUSS YOUR PROJECT

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

        </div>

      </div>
    </section>
  )
}

export default Services
