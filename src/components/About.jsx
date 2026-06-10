import { motion } from 'framer-motion'
import { FaTrophy, FaUsers, FaDumbbell, FaHeart } from 'react-icons/fa'
import { MdVerified } from 'react-icons/md'

const pillars = [
  {
    icon: <FaTrophy className="text-orange-400 text-2xl" />,
    title: 'Champion Coaching',
    desc: 'Learn from a national bodybuilding champion with 20+ years of hands-on training and competition experience.',
  },
  {
    icon: <FaUsers className="text-orange-400 text-2xl" />,
    title: 'Friendly Atmosphere',
    desc: 'Whether you\'re a beginner stepping in for the first time or a seasoned athlete, you\'ll feel at home here.',
  },
  {
    icon: <FaDumbbell className="text-orange-400 text-2xl" />,
    title: 'Personalized Attention',
    desc: 'No one-size-fits-all workouts. Every member gets a custom plan built around their unique goals and body.',
  },
  {
    icon: <FaHeart className="text-orange-400 text-2xl" />,
    title: 'Transformation-Focused',
    desc: 'We measure success in results — visible physique changes, strength milestones, and lifestyle transformations.',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12 } }),
}

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 bg-[#0D0D0D]">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left: Images collage */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <img
                src="/gym1.jpeg"
                alt="Youth Fitness Gym"
                className="w-full aspect-[4/3] object-cover rounded-lg"
              />
              <div className="absolute inset-0 rounded-lg ring-1 ring-orange-500/20" />
              {/* Floating badge */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-5 -right-4 glass-card rounded-lg px-4 py-3 border border-orange-500/30"
              >
                <div className="flex items-center gap-2">
                  <MdVerified className="text-orange-500 text-xl" />
                  <div>
                    <div className="text-white font-semibold text-sm font-accent">Est. 2019</div>
                    <div className="text-orange-400 text-xs">Purasaiwalkam, Chennai</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Small second image */}
            <div className="absolute -bottom-8 -left-4 w-36 h-28 rounded-lg overflow-hidden border-2 border-orange-500/40 hidden md:block">
              <img src="/gym3.jpeg" alt="Gym equipment" className="w-full h-full object-cover" />
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-tag mb-4 inline-block">About Youth Fitness</span>

            <h2 className="font-display text-white mb-4 leading-none" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              PURASAIWALKAM'S{' '}
              <span className="text-gradient">PREMIER</span>
              {' '}FITNESS CENTRE
            </h2>

            <p className="text-gray-400 mb-4 leading-relaxed">
              Youth Fitness Unisex Gym has been transforming lives at No.127 D Bricklin Road, Purasaiwalkam since its founding. What started as a vision from a champion has grown into Chennai's most trusted transformation hub.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              We combine world-class equipment, expert coaching from a 2001 Mr. India Champion, and a welcoming community to give every member — beginner or advanced — the environment they need to truly excel.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {pillars.map((p, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="glass-card rounded-lg p-4 card-hover"
                >
                  <div className="mb-2">{p.icon}</div>
                  <div className="font-accent text-white font-semibold text-sm mb-1">{p.title}</div>
                  <p className="text-gray-500 text-xs leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
