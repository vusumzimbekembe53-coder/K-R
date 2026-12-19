
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

import culvertImage from '../assets/1.jpg'
import surveyingImage from '../assets/3.jpg'
import concreteImage from '../assets/4.jpg'
import trenchingImage from '../assets/5.jpg'
import pipelineImage from '../assets/6.jpg'
import fusionImage from '../assets/hero.jpg'

const projects = [
  {
    number: '01',
    title: 'Culvert Installation',
    category: 'DRAINAGE & EARTHWORKS',
    description:
      'Site drainage infrastructure and culvert installation work.',
    image: culvertImage,
    imageAlt: 'Culvert installation at an earthworks construction site',
    size: 'large',
  },
  {
    number: '02',
    title: 'Concrete Works',
    category: 'CONCRETE CONSTRUCTION',
    description:
      'Concrete placement and finishing for infrastructure applications.',
    image: concreteImage,
    imageAlt: 'Concrete slab work at a construction site',
    size: 'small',
  },
  {
    number: '03',
    title: 'Pipeline Trenching',
    category: 'WATER INFRASTRUCTURE',
    description:
      'Excavation and pipeline installation within a prepared trench.',
    image: trenchingImage,
    imageAlt: 'Water pipeline installation inside an excavated trench',
    size: 'small',
  },
  {
    number: '04',
    title: 'Pipeline Connections',
    category: 'PIPELINE INFRASTRUCTURE',
    description:
      'On-site work involving large-diameter pipeline connections.',
    image: pipelineImage,
    imageAlt: 'Workers carrying out a large pipeline connection',
    size: 'large',
  },
  {
    number: '05',
    title: 'HDPE Pipe Jointing',
    category: 'SPECIALIST PIPELINE WORK',
    description:
      'HDPE pipe butt-fusion equipment used for pipeline jointing.',
    image: fusionImage,
    imageAlt: 'HDPE pipe butt-fusion welding equipment',
    size: 'small',
  },
  {
    number: '06',
    title: 'Site Surveying',
    category: 'TECHNICAL SUPPORT',
    description:
      'Surveying activity supporting construction and site work.',
    image: surveyingImage,
    imageAlt: 'Surveyor carrying out site measurements',
    size: 'small',
  },
]

const Projects = () => {
  return (
    <section
      id="projects"
      className="overflow-hidden bg-white px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* SECTION HEADER */}
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F2B705]" />

              <span className="technical-font text-[10px] tracking-[0.2em] text-[#5C646D]">
                OUR WORK
              </span>
            </div>

            <h2 className="display-font text-6xl font-bold uppercase leading-[0.88] tracking-tight text-[#0F223D] md:text-8xl">
              WORK
              <br />
              <span className="text-[#F2B705]">ON SITE.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-[440px] text-sm leading-8 text-[#5C646D]"
          >
            A closer look at construction activities, infrastructure
            installation and technical work represented in the
            K&R Solution project photographs.
          </motion.p>

        </div>

        {/* PROJECT GALLERY */}
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">

          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: (index % 2) * 0.12,
              }}
              className="group"
            >

              {/* PROJECT IMAGE */}
              <div
                className={`relative overflow-hidden bg-[#0F223D] ${
                  project.size === 'large'
                    ? 'h-[300px] md:h-[430px]'
                    : 'h-[300px] md:h-[360px]'
                }`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0F223D]/65 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                <span className="technical-font absolute left-6 top-6 border border-white/40 bg-[#0F223D]/30 px-4 py-3 text-[9px] tracking-[0.15em] text-white backdrop-blur-sm">
                  PROJECT / {project.number}
                </span>

                <div className="absolute bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 text-white transition-all duration-300 group-hover:border-[#F2B705] group-hover:bg-[#F2B705] group-hover:text-[#0F223D]">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              {/* PROJECT INFORMATION */}
              <div className="flex flex-col gap-4 border-b border-[#0F223D]/15 py-6 sm:flex-row sm:items-start sm:justify-between">

                <div>
                  <p className="technical-font mb-3 text-[9px] tracking-[0.16em] text-[#9E4B32]">
                    {project.category}
                  </p>

                  <h3 className="display-font text-4xl font-semibold uppercase leading-none text-[#0F223D]">
                    {project.title}
                  </h3>

                  <p className="mt-3 max-w-[390px] text-sm leading-7 text-[#5C646D]">
                    {project.description}
                  </p>
                </div>

                <span className="technical-font pt-1 text-xs text-[#5C646D]/60">
                  / {project.number}
                </span>

              </div>

            </motion.article>
          ))}

        </div>

        {/* BOTTOM STATEMENT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 bg-[#0F223D] px-8 py-12 md:px-14 md:py-16"
        >
          <p className="technical-font text-[9px] tracking-[0.2em] text-[#F2B705]">
            FROM THE GROUND UP
          </p>

          <div className="mt-5 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <h3 className="display-font max-w-[750px] text-5xl font-semibold uppercase leading-[0.95] text-white md:text-7xl">
              EVERY PROJECT
              <br />
              STARTS WITH
              <span className="text-[#F2B705]"> PURPOSE.</span>
            </h3>

            <a
              href="#contact"
              className="group flex w-fit shrink-0 items-center gap-5 bg-[#F2B705] px-7 py-5 text-xs font-bold tracking-wider text-[#0F223D] transition-colors hover:bg-white"
            >
              START A CONVERSATION

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Projects
