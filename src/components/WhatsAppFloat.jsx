import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'

const WHATSAPP_NUM = '919884852999'
const WA_MSG = encodeURIComponent('Hello Youth Fitness, I would like to know more about membership plans.')
const WA_LINK = `https://wa.me/${WHATSAPP_NUM}?text=${WA_MSG}`

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, delay: 1.5 }}
      className="whatsapp-float"
      style={{ filter: 'drop-shadow(0 4px 16px rgba(37,211,102,0.4))' }}
    >
      <div className="relative group">
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />

        {/* Button */}
        <div className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20b559] flex items-center justify-center text-white shadow-xl transition-all group-hover:scale-110">
          <FaWhatsapp size={28} />
        </div>

        {/* Tooltip */}
        <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-black/90 text-white text-xs font-accent whitespace-nowrap px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10">
          Chat with us!
        </div>
      </div>
    </motion.a>
  )
}
