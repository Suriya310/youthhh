import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone, FaChevronDown } from 'react-icons/fa'
import { MdFitnessCenter } from 'react-icons/md'

const WHATSAPP_NUM = '919884852999'
const WA_MSG = encodeURIComponent('Hello Youth Fitness, I would like to know more about membership plans.')
const WA_LINK = `https://wa.me/${WHATSAPP_NUM}?text=${WA_MSG}`

const stats = [
  { value: '20+', label: 'Years Experience' },
  { value: '1000+', label: 'Members Trained' },
  { value: '1', label: 'Mr. India Champion' },
  { value: '8+', label: 'Programs Offered' },
]

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/gym2.jpeg"
          alt="Youth Fitness Gym"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        {/* Orange accent streak */}
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-orange-500 to-transparent opacity-60" />
      </div>

      {/* Animated background particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-orange-500"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + i * 10}%`,
              opacity: 0.3,
            }}
            animate={{ y: [-20, 20, -20], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6"
          >
            <span className="section-tag">
              <MdFitnessCenter className="inline mr-1 -mt-0.5" />
              2001 Mr. India Champion · Purasaiwalkam, Chennai
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display text-white mb-4 leading-none"
            style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
          >
            BUILD{' '}
            <span className="text-gradient">STRENGTH.</span>
            <br />
            BUILD{' '}
            <span className="text-stroke" style={{ WebkitTextStroke: '2px #FF6B00' }}>
              DISCIPLINE.
            </span>
            <br />
            BUILD YOUR{' '}
            <span className="text-gradient">LEGACY.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-gray-300 text-base md:text-lg font-light leading-relaxed mb-8 max-w-xl"
          >
            Train under the guidance of a <strong className="text-orange-400 font-semibold">2001 Mr. India Champion</strong> and achieve your fitness goals with expert coaching and world-class equipment.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            <a
              href="#membership"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-orange-500 hover:bg-orange-600 text-white font-semibold font-accent tracking-wider uppercase text-sm transition-all hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5"
            >
              <MdFitnessCenter />
              Join Now
            </a>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-[#25D366] hover:bg-[#20b559] text-white font-semibold font-accent tracking-wider uppercase text-sm transition-all hover:shadow-xl hover:shadow-green-500/30 hover:-translate-y-0.5"
            >
              <FaWhatsapp className="text-base" />
              WhatsApp Now
            </a>
            <a
              href="tel:9884852999"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded border border-white/30 hover:border-orange-500 text-white hover:text-orange-400 font-semibold font-accent tracking-wider uppercase text-sm transition-all hover:-translate-y-0.5"
            >
              <FaPhone className="text-xs" />
              Call Now
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-6 md:gap-10"
          >
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="font-display text-3xl md:text-4xl text-orange-400 leading-none">{stat.value}</div>
                <div className="text-gray-400 text-xs font-accent uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-orange-500/60"
      >
        <FaChevronDown size={20} />
      </motion.div>
    </section>
  )
}
