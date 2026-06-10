import { motion } from 'framer-motion'
import { FaPhone, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaDirections, FaExternalLinkAlt } from 'react-icons/fa'
import { MdAccessTime } from 'react-icons/md'

const WHATSAPP_NUM = '919884852999'
const WA_MSG = encodeURIComponent('Hello Youth Fitness, I would like to know more about membership plans.')
const WA_LINK = `https://wa.me/${WHATSAPP_NUM}?text=${WA_MSG}`
const GMAPS_LINK = 'https://maps.google.com/?q=No.127+D+Bricklin+Road,+Purasaiwalkam,+Chennai,+Tamil+Nadu'
const DIRECTIONS_LINK = 'https://maps.google.com/maps/dir//No.127+D+Bricklin+Road,+Purasaiwalkam,+Chennai'

const contactItems = [
  {
    icon: <FaPhone className="text-orange-500 text-lg" />,
    label: 'Phone',
    value: '9884852999',
    action: 'tel:9884852999',
    cta: 'Call Now',
  },
  {
    icon: <FaWhatsapp className="text-green-400 text-lg" />,
    label: 'WhatsApp',
    value: '+91 9884852999',
    action: WA_LINK,
    cta: 'WhatsApp Us',
    external: true,
  },
  {
    icon: <FaEnvelope className="text-orange-500 text-lg" />,
    label: 'Email',
    value: 'youthfitness2019@gmail.com',
    action: 'mailto:youthfitness2019@gmail.com',
    cta: 'Send Email',
  },
  {
    icon: <FaMapMarkerAlt className="text-orange-500 text-lg" />,
    label: 'Address',
    value: 'No.127 D Bricklin Road, Purasaiwalkam, Chennai – 600084',
    action: GMAPS_LINK,
    cta: 'Get Directions',
    external: true,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-20 md:py-28 bg-[#0A0A0A]">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-tag mb-4 inline-block">Get In Touch</span>
          <h2 className="font-display text-white leading-none" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            COME TRAIN WITH{' '}
            <span className="text-gradient">US</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto text-sm">
            Visit us at Purasaiwalkam, call, or WhatsApp anytime. We're here to answer all your fitness questions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Hours banner */}
            <div className="glass-card rounded-xl p-4 mb-6 flex items-center gap-3 border border-orange-500/20">
              <div className="w-10 h-10 rounded-full bg-orange-500/15 flex items-center justify-center flex-shrink-0">
                <MdAccessTime className="text-orange-500 text-xl" />
              </div>
              <div>
                <div className="text-white font-semibold font-accent text-sm">Gym Hours</div>
                <div className="text-gray-400 text-xs">Mon–Sat: 5:00 AM – 10:00 PM &nbsp;|&nbsp; Sun: 6:00 AM – 8:00 PM</div>
              </div>
            </div>

            {/* Contact cards */}
            <div className="space-y-3">
              {contactItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="glass-card rounded-xl p-4 flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-gray-500 text-xs font-accent uppercase tracking-wider">{item.label}</div>
                    <div className="text-white text-sm mt-0.5 truncate">{item.value}</div>
                  </div>
                  <a
                    href={item.action}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="px-3 py-1.5 rounded text-xs font-accent uppercase tracking-wider bg-orange-500/10 border border-orange-500/30 text-orange-400 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all whitespace-nowrap flex-shrink-0"
                  >
                    {item.cta}
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Big CTA buttons */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20b559] text-white font-semibold font-accent tracking-wider uppercase text-sm transition-all"
              >
                <FaWhatsapp className="text-lg" />
                WhatsApp Now
              </a>
              <a
                href="#membership"
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold font-accent tracking-wider uppercase text-sm transition-all"
              >
                Join Today
              </a>
            </div>
          </motion.div>

          {/* Right: Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="rounded-2xl overflow-hidden border border-orange-500/20 shadow-xl shadow-orange-500/5">
              {/* Map embed */}
              <div className="relative w-full" style={{ height: '380px' }}>
                <iframe
                  title="Youth Fitness Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.4!2d80.2557!3d13.0900!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265cb3f51d8db%3A0x4ee0a7c3a6a23dad!2sBricklin%20Rd%2C%20Purasaiwakkam%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Map footer */}
              <div className="bg-[#111] p-4 flex gap-3">
                <a
                  href={DIRECTIONS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-orange-500/40 text-orange-400 hover:bg-orange-500/10 font-accent text-xs uppercase tracking-wider transition-all"
                >
                  <FaDirections />
                  Get Directions
                </a>
                <a
                  href={GMAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/10 text-gray-400 hover:border-orange-500/30 hover:text-orange-400 font-accent text-xs uppercase tracking-wider transition-all"
                >
                  <FaExternalLinkAlt className="text-xs" />
                  Open in Maps
                </a>
              </div>
            </div>

            {/* Address card */}
            <div className="mt-4 glass-card rounded-xl p-4 flex gap-3">
              <FaMapMarkerAlt className="text-orange-500 text-lg flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-white font-accent font-semibold text-sm mb-0.5">Youth Fitness Unisex Gym</div>
                <div className="text-gray-400 text-xs leading-relaxed">
                  No.127 D Bricklin Road,<br />
                  Purasaiwalkam, Chennai,<br />
                  Tamil Nadu – 600084, India
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
