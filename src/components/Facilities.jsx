import { motion } from 'framer-motion'
import { FaDumbbell, FaRunning, FaUserTie, FaCheckCircle } from 'react-icons/fa'
import { MdFitnessCenter, MdCleaningServices } from 'react-icons/md'
import { GiWeightLiftingUp } from 'react-icons/gi'
import { BsFullscreen } from 'react-icons/bs'

const facilities = [
  { icon: <FaDumbbell />, title: 'Modern Equipment', desc: 'Top-brand machines and free weights covering every muscle group and movement pattern.' },
  { icon: <GiWeightLiftingUp />, title: 'Free Weights Zone', desc: 'Comprehensive selection of dumbbells, barbells, plates, and racks for classic strength training.' },
  { icon: <FaRunning />, title: 'Cardio Machines', desc: 'Treadmills, cycles, and full cardio equipment to optimize fat burn and endurance.' },
  { icon: <FaUserTie />, title: 'Expert Coaching', desc: 'Certified trainers led by a 2001 Mr. India Champion on the floor every session.' },
  { icon: <BsFullscreen />, title: 'Spacious Floor', desc: 'Open training floor designed for full-range-of-motion workouts without crowding.' },
  { icon: <MdCleaningServices />, title: 'Clean Environment', desc: 'Hygiene standards that reflect the premium nature of the training environment.' },
]

export default function Facilities() {
  return (
    <section id="facilities" className="relative py-20 md:py-28 bg-[#0A0A0A]">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="grid grid-cols-2 gap-3">
              <img src="/gym3.jpeg" alt="Gym facilities" className="rounded-lg w-full h-52 object-cover col-span-2" />
              <img src="/gym4.jpeg" alt="Weight training area" className="rounded-lg w-full h-36 object-cover" />
              <img src="/gym1.jpeg" alt="Training zone" className="rounded-lg w-full h-36 object-cover" />
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <span className="section-tag mb-4 inline-block">World-Class Facilities</span>
            <h2 className="font-display text-white leading-none mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
              BUILT FOR{' '}
              <span className="text-gradient">CHAMPIONS</span>
            </h2>
            <p className="text-gray-400 mb-8 text-sm leading-relaxed">
              Every piece of equipment, every square foot of floor space, every detail of our facility has been chosen and arranged to maximize your training experience.
            </p>

            <div className="grid gap-4">
              {facilities.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 flex-shrink-0 text-base">
                    {f.icon}
                  </div>
                  <div>
                    <div className="font-accent text-white font-semibold text-sm mb-0.5">{f.title}</div>
                    <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
