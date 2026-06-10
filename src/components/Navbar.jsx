import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaWhatsapp, FaPhone } from 'react-icons/fa'

const WHATSAPP_NUM = '919884852999'
const WA_MSG = encodeURIComponent('Hello Youth Fitness, I would like to know more about membership plans.')
const WA_LINK = `https://wa.me/${WHATSAPP_NUM}?text=${WA_MSG}`

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Founder', href: '#founder' },
  { label: 'Programs', href: '#programs' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Membership', href: '#membership' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/95 backdrop-blur-md border-b border-orange-500/20 shadow-lg shadow-orange-500/5'
          : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-orange-500 group-hover:border-orange-400 transition-colors">
            <img src="/logo.jpeg" alt="Youth Fitness Logo" className="w-full h-full object-cover" />
          </div>
          <div className="hidden sm:block">
            <div className="font-display text-xl text-white tracking-widest leading-none">YOUTH FITNESS</div>
            <div className="text-orange-500 text-[9px] font-accent tracking-[0.25em] uppercase">UNISEX GYM · CHENNAI</div>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="hover-underline font-accent text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors tracking-wider uppercase"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:9884852999"
            className="flex items-center gap-2 px-3 py-2 text-sm font-accent text-gray-300 hover:text-orange-400 transition-colors tracking-wider"
          >
            <FaPhone className="text-orange-500 text-xs" />
            9884852999
          </a>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded bg-[#25D366] hover:bg-[#20b559] text-white text-sm font-semibold transition-all hover:shadow-lg hover:shadow-green-500/20"
          >
            <FaWhatsapp className="text-base" />
            WhatsApp
          </a>
          <a
            href="#membership"
            className="px-4 py-2 rounded text-sm font-semibold bg-orange-500 hover:bg-orange-600 text-white transition-all hover:shadow-lg hover:shadow-orange-500/30 font-accent tracking-wider uppercase"
          >
            Join Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden w-10 h-10 flex items-center justify-center text-white hover:text-orange-400 transition-colors"
        >
          {open ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-black/98 border-t border-orange-500/20"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {navLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-accent text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors tracking-wider uppercase py-2 border-b border-white/5"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex gap-2 pt-2">
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded bg-[#25D366] text-white text-sm font-semibold"
                >
                  <FaWhatsapp /> WhatsApp
                </a>
                <a href="#membership"
                  className="flex-1 flex items-center justify-center py-2.5 rounded bg-orange-500 text-white text-sm font-semibold font-accent uppercase tracking-wider"
                  onClick={() => setOpen(false)}
                >
                  Join Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
