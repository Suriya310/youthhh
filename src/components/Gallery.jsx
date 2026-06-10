import { motion } from 'framer-motion'
import { useState } from 'react'
import { FaTimes, FaExpand } from 'react-icons/fa'

const photos = [
  { src: '/gym2.jpeg', caption: 'Main Training Floor' },
  { src: '/gym1.jpeg', caption: 'Cardio & Boxing Zone' },
  { src: '/gym3.jpeg', caption: 'Smith Machine & Cable Zone' },
  { src: '/gym4.jpeg', caption: 'Weight Training Area' },
  { src: '/team.jpeg', caption: 'Our Expert Training Team' },
]

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section id="gallery" className="relative py-20 md:py-28 bg-[#0A0A0A]">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-tag mb-4 inline-block">Inside Youth Fitness</span>
          <h2 className="font-display text-white leading-none" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            THE GYM WHERE{' '}
            <span className="text-gradient">LEGENDS TRAIN</span>
          </h2>
          <p className="text-gray-400 mt-3 text-sm max-w-lg mx-auto">
            Modern equipment, premium orange-and-black aesthetics, and an atmosphere built for serious results.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative group overflow-hidden rounded-xl cursor-pointer ${i === 0 ? 'col-span-2 row-span-2 md:col-span-2' : ''}`}
              onClick={() => setLightbox(photo)}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${i === 0 ? 'h-64 md:h-80' : 'h-40 md:h-52'}`}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                <FaExpand className="text-white text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              {/* Caption overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-xs font-accent uppercase tracking-wider">{photo.caption}</p>
              </div>
              {/* Orange corner accent */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-orange-500/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-orange-400 transition-colors"
            onClick={() => setLightbox(null)}
          >
            <FaTimes size={24} />
          </button>
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="max-w-3xl max-h-[85vh] relative"
            onClick={e => e.stopPropagation()}
          >
            <img src={lightbox.src} alt={lightbox.caption} className="max-w-full max-h-[80vh] rounded-xl object-contain" />
            <p className="text-center text-orange-400 text-sm font-accent uppercase tracking-wider mt-3">{lightbox.caption}</p>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
