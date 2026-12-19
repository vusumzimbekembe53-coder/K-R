
import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin, Phone, Mail, Clock } from 'lucide-react'

const Contact = () => {
  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const name = formData.get('name')
    const company = formData.get('company')
    const email = formData.get('email')
    const phone = formData.get('phone')
    const service = formData.get('service')
    const message = formData.get('message')

    const enquiry = `
NEW PROJECT ENQUIRY

Name: ${name}
Company: ${company || 'Not provided'}
Email: ${email}
Phone: ${phone}
Service: ${service}

Project details:
${message}
    `

    const whatsappUrl = `https://wa.me/27671922978?text=${encodeURIComponent(enquiry)}`

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      id="contact"
      className="bg-[#F7F8FA] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-7 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#F2B705]" />

            <span className="technical-font text-[10px] tracking-[0.2em] text-[#5C646D]">
              CONTACT K&R SOLUTIONS
            </span>
          </div>

          <h2 className="display-font max-w-[900px] text-6xl font-bold uppercase leading-[0.88] tracking-tight text-[#0F223D] md:text-8xl">
            LET'S BUILD
            <br />
            SOMETHING
            <br />
            <span className="text-[#F2B705]">IMPORTANT.</span>
          </h2>

          <p className="mt-8 max-w-[520px] text-sm leading-8 text-[#5C646D] md:text-base">
            Have an infrastructure or construction project in mind?
            Get in touch with our team to discuss your requirements.
          </p>
        </motion.div>

        {/* CONTACT CONTENT */}
        <div className="mt-20 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* CONTACT DETAILS */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col"
          >
            <div className="border-t border-[#0F223D]/20">

              {/* PHONE */}
              <a
                href="tel:+27671922978"
                className="group flex items-start gap-5 border-b border-[#0F223D]/15 py-7"
              >
                <Phone size={19} className="mt-1 text-[#F2B705]" />

                <div>
                  <p className="technical-font text-[9px] tracking-[0.15em] text-[#5C646D]">
                    CALL OUR TEAM
                  </p>

                  <p className="mt-2 text-lg font-semibold text-[#0F223D] transition-colors group-hover:text-[#9E4B32]">
                    067 192 2978
                  </p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="ml-auto text-[#0F223D]/40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              {/* EMAIL */}
              <a
                href="mailto:info@kandrsolution.co.za"
                className="group flex items-start gap-5 border-b border-[#0F223D]/15 py-7"
              >
                <Mail size={19} className="mt-1 text-[#F2B705]" />

                <div>
                  <p className="technical-font text-[9px] tracking-[0.15em] text-[#5C646D]">
                    EMAIL ENQUIRIES
                  </p>

                  <p className="mt-2 break-all text-base font-semibold text-[#0F223D] transition-colors group-hover:text-[#9E4B32]">
                    info@kandrsolution.co.za
                  </p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="ml-auto shrink-0 text-[#0F223D]/40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              {/* ADDRESS */}
              <div className="flex items-start gap-5 border-b border-[#0F223D]/15 py-7">
                <MapPin size={19} className="mt-1 shrink-0 text-[#F2B705]" />

                <div>
                  <p className="technical-font text-[9px] tracking-[0.15em] text-[#5C646D]">
                    OUR LOCATION
                  </p>

                  <p className="mt-2 text-base font-semibold leading-7 text-[#0F223D]">
                    1754 Aquamarine Street,
                    <br />
                    Khutsong, Carletonville,
                    <br />
                    2499, South Africa.
                  </p>
                </div>
              </div>

              {/* HOURS */}
              <div className="flex items-start gap-5 border-b border-[#0F223D]/15 py-7">
                <Clock size={19} className="mt-1 shrink-0 text-[#F2B705]" />

                <div>
                  <p className="technical-font text-[9px] tracking-[0.15em] text-[#5C646D]">
                    BUSINESS HOURS
                  </p>

                  <p className="mt-2 text-base font-semibold text-[#0F223D]">
                    Monday – Friday
                  </p>

                  <p className="mt-1 text-sm text-[#5C646D]">
                    Until 5:00 PM
                  </p>
                </div>
              </div>

            </div>

            {/* WHATSAPP CTA */}
            <a
              href="https://wa.me/27671922978"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 flex w-fit items-center gap-5 bg-[#0F223D] px-7 py-5 text-xs font-semibold tracking-wider text-white transition-colors duration-300 hover:bg-[#F2B705] hover:text-[#0F223D]"
            >
              WHATSAPP OUR TEAM

              <ArrowUpRight size={17} />
            </a>

          </motion.div>

          {/* ENQUIRY FORM */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="bg-white p-7 shadow-sm md:p-12"
          >
            <div className="mb-10">
              <p className="technical-font text-[9px] tracking-[0.18em] text-[#9E4B32]">
                PROJECT ENQUIRY
              </p>

              <h3 className="display-font mt-3 text-4xl font-semibold uppercase text-[#0F223D] md:text-5xl">
                TELL US ABOUT
                <br />
                YOUR PROJECT.
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#5C646D]">
                Complete the form and send your enquiry directly to
                our team through WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid gap-6 sm:grid-cols-2">

                <div>
                  <label className="technical-font mb-3 block text-[9px] tracking-wider text-[#5C646D]">
                    YOUR NAME *
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Full name"
                    className="w-full border-b border-[#0F223D]/20 bg-transparent px-0 py-3 text-sm text-[#0F223D] outline-none transition-colors placeholder:text-[#5C646D]/50 focus:border-[#F2B705]"
                  />
                </div>

                <div>
                  <label className="technical-font mb-3 block text-[9px] tracking-wider text-[#5C646D]">
                    COMPANY
                  </label>

                  <input
                    type="text"
                    name="company"
                    placeholder="Company name"
                    className="w-full border-b border-[#0F223D]/20 bg-transparent px-0 py-3 text-sm text-[#0F223D] outline-none transition-colors placeholder:text-[#5C646D]/50 focus:border-[#F2B705]"
                  />
                </div>

              </div>

              <div className="grid gap-6 sm:grid-cols-2">

                <div>
                  <label className="technical-font mb-3 block text-[9px] tracking-wider text-[#5C646D]">
                    EMAIL ADDRESS *
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="w-full border-b border-[#0F223D]/20 bg-transparent px-0 py-3 text-sm text-[#0F223D] outline-none transition-colors placeholder:text-[#5C646D]/50 focus:border-[#F2B705]"
                  />
                </div>

                <div>
                  <label className="technical-font mb-3 block text-[9px] tracking-wider text-[#5C646D]">
                    PHONE NUMBER *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Your contact number"
                    className="w-full border-b border-[#0F223D]/20 bg-transparent px-0 py-3 text-sm text-[#0F223D] outline-none transition-colors placeholder:text-[#5C646D]/50 focus:border-[#F2B705]"
                  />
                </div>

              </div>

              <div>
                <label className="technical-font mb-3 block text-[9px] tracking-wider text-[#5C646D]">
                  SERVICE REQUIRED *
                </label>

                <select
                  name="service"
                  required
                  defaultValue=""
                  className="w-full border-b border-[#0F223D]/20 bg-transparent px-0 py-3 text-sm text-[#0F223D] outline-none focus:border-[#F2B705]"
                >
                  <option value="" disabled>
                    Select a service
                  </option>

                  <option>Water & Sewer Infrastructure</option>
                  <option>Building & Construction</option>
                  <option>Drilling Services</option>
                  <option>Drainage & Irrigation</option>
                  <option>Grouting & Installation</option>
                  <option>Plumbing & Maintenance</option>
                  <option>Other Enquiry</option>
                </select>
              </div>

              <div>
                <label className="technical-font mb-3 block text-[9px] tracking-wider text-[#5C646D]">
                  PROJECT DETAILS *
                </label>

                <textarea
                  name="message"
                  required
                  rows="4"
                  placeholder="Tell us about your project, location and requirements..."
                  className="w-full resize-y border-b border-[#0F223D]/20 bg-transparent px-0 py-3 text-sm text-[#0F223D] outline-none transition-colors placeholder:text-[#5C646D]/50 focus:border-[#F2B705]"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-between bg-[#0F223D] px-7 py-5 text-xs font-semibold tracking-wider text-white transition-colors duration-300 hover:bg-[#F2B705] hover:text-[#0F223D]"
              >
                SEND PROJECT ENQUIRY

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <p className="text-[10px] leading-5 text-[#5C646D]">
                Your enquiry will open WhatsApp with the details
                pre-filled for you to review and send.
              </p>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  )
}

export default Contact
