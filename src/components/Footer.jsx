import { FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt, FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa'
import { MdFitnessCenter } from 'react-icons/md'

const WHATSAPP_NUM = '919884852999'
const WA_MSG = encodeURIComponent('Hello Youth Fitness, I would like to know more about membership plans.')
const WA_LINK = `https://wa.me/${WHATSAPP_NUM}?text=${WA_MSG}`

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Meet the Founder', href: '#founder' },
  { label: 'Programs', href: '#programs' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Membership Plans', href: '#membership' },
  { label: 'Contact Us', href: '#contact' },
]

const programs = [
  'Bodybuilding', 'Muscle Gain', 'Weight Loss',
  'Strength Training', 'Personal Training', 'Cardio Fitness',
]

export default function Footer() {
  return (
    <footer className="relative bg-[#080808] border-t border-orange-500/10">
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
        {/* Brand column */}
        <div className="lg:col-span-1">
          <a href="#home" className="flex items-center gap-3 mb-4 group">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-orange-500/60 group-hover:border-orange-400 transition-colors">
              <img src="/logo.jpeg" alt="Youth Fitness Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-display text-white text-lg tracking-widest leading-none">YOUTH FITNESS</div>
              <div className="text-orange-500 text-[9px] font-accent tracking-[0.2em] uppercase">UNISEX GYM</div>
            </div>
          </a>
          <p className="text-gray-500 text-xs leading-relaxed mb-4">
            Purasaiwalkam's premier fitness centre, led by a 2001 Mr. India Champion. Transforming lives in Chennai since 2019.
          </p>

          {/* Social */}
          <div className="flex gap-3">
            {[
              { icon: <FaInstagram />, href: '#', label: 'Instagram' },
              { icon: <FaFacebook />, href: '#', label: 'Facebook' },
              { icon: <FaYoutube />, href: '#', label: 'YouTube' },
              { icon: <FaWhatsapp />, href: WA_LINK, label: 'WhatsApp' },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-orange-500/20 border border-white/10 hover:border-orange-500/40 flex items-center justify-center text-gray-400 hover:text-orange-400 transition-all text-sm"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-accent text-white font-semibold uppercase tracking-wider text-xs mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {quickLinks.map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-gray-500 hover:text-orange-400 transition-colors text-xs font-accent uppercase tracking-wider flex items-center gap-1"
                >
                  <span className="text-orange-500/50">›</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h4 className="font-accent text-white font-semibold uppercase tracking-wider text-xs mb-4">
            <MdFitnessCenter className="inline mr-1" />
            Programs
          </h4>
          <ul className="space-y-2">
            {programs.map(p => (
              <li key={p}>
                <a
                  href="#programs"
                  className="text-gray-500 hover:text-orange-400 transition-colors text-xs font-accent uppercase tracking-wider flex items-center gap-1"
                >
                  <span className="text-orange-500/50">›</span>
                  {p}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-accent text-white font-semibold uppercase tracking-wider text-xs mb-4">Contact Us</h4>
          <div className="space-y-3">
            <a
              href="tel:9884852999"
              className="flex items-start gap-2 group"
            >
              <FaPhone className="text-orange-500 text-xs mt-0.5 flex-shrink-0" />
              <span className="text-gray-400 group-hover:text-orange-400 transition-colors text-xs">9884852999</span>
            </a>
            <a
              href="mailto:youthfitness2019@gmail.com"
              className="flex items-start gap-2 group"
            >
              <FaEnvelope className="text-orange-500 text-xs mt-0.5 flex-shrink-0" />
              <span className="text-gray-400 group-hover:text-orange-400 transition-colors text-xs break-all">youthfitness2019@gmail.com</span>
            </a>
            <a
              href="https://maps.google.com/?q=Bricklin+Road+Purasaiwalkam+Chennai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 group"
            >
              <FaMapMarkerAlt className="text-orange-500 text-xs mt-0.5 flex-shrink-0" />
              <span className="text-gray-400 group-hover:text-orange-400 transition-colors text-xs leading-relaxed">
                No.127 D Bricklin Road,<br />
                Purasaiwalkam, Chennai
              </span>
            </a>
          </div>

          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366] hover:text-white font-accent text-xs uppercase tracking-wider transition-all"
          >
            <FaWhatsapp className="text-base" />
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-4 px-4 md:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-600 text-xs font-accent">
            © {new Date().getFullYear()} Youth Fitness Unisex Gym · Purasaiwalkam, Chennai
          </p>
          <p className="text-gray-700 text-xs">
            <span className="text-orange-500/50">Built with </span>
            <span className="text-orange-500/40">♥</span>
            <span className="text-gray-700"> for Champions</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
