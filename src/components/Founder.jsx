import { motion } from 'framer-motion'
import { FaTrophy, FaMedal, FaStar, FaQuoteLeft } from 'react-icons/fa'
import { GiMuscleUp } from 'react-icons/gi'

const achievements = [
  { year: '1995', title: 'Started Competitive Bodybuilding', desc: 'Began his journey in competitive bodybuilding, dedicating every day to mastering the craft.' },
  { year: '1998', title: 'State Level Champion', desc: 'Dominated Tamil Nadu state bodybuilding competitions, establishing himself as a formidable competitor.' },
  { year: '2001', title: '🏆 Mr. India Champion', desc: 'Claimed the most prestigious title in Indian bodybuilding — Mr. India 2001 — cementing his legacy at the national stage.' },
  { year: '2019', title: 'Founded Youth Fitness', desc: 'Channelled two decades of expertise into Youth Fitness, bringing champion-level coaching to Purasaiwalkam.' },
  { year: 'Today', title: 'Head Coach & Mentor', desc: 'Continues to transform hundreds of lives through personal coaching, nutrition guidance, and unwavering motivation.' },
]

const credentials = [
  { icon: <FaTrophy />, label: '2001 Mr. India', sublabel: 'Bodybuilding Champion' },
  { icon: <FaMedal />, label: 'State Champion', sublabel: 'Tamil Nadu' },
  { icon: <GiMuscleUp />, label: '20+ Years', sublabel: 'Coaching Experience' },
  { icon: <FaStar />, label: '1000+', sublabel: 'Athletes Mentored' },
]

export default function Founder() {
  return (
    <section id="founder" className="relative py-20 md:py-28 bg-[#0A0A0A] overflow-hidden">
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Background diagonal accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange-500/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-tag mb-4 inline-block">Meet Our Founder</span>
          <h2 className="font-display text-white leading-none" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            THE CHAMPION BEHIND{' '}
            <span className="text-gradient">YOUR GAINS</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            A national title. Decades of expertise. Hundreds of lives transformed. This is who trains you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Left: Photos + quote */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Main competition photo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="col-span-2"
              >
                <div className="relative rounded-xl overflow-hidden group">
                  <img
                    src="/owner1.jpeg"
                    alt="Gym Founder - 2001 Mr. India Champion"
                    className="w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    style={{ height: '420px' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  {/* Champion badge overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="achievement-badge inline-block px-4 py-2 pr-8">
                      <div className="flex items-center gap-2">
                        <FaTrophy className="text-yellow-400 text-lg" />
                        <div>
                          <div className="text-white font-display text-xl leading-none">MR. INDIA 2001</div>
                          <div className="text-orange-200 text-xs font-accent uppercase tracking-wider">National Bodybuilding Champion</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Second photo */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="col-span-2"
              >
                <div className="relative rounded-xl overflow-hidden group">
                  <img
                    src="/owner2.jpeg"
                    alt="Gym Founder Competition Pose"
                    className="w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    style={{ height: '280px' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
                </div>
              </motion.div>
            </div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 glass-card rounded-xl p-5 border border-orange-500/20"
            >
              <FaQuoteLeft className="text-orange-500 text-xl mb-2" />
              <p className="text-gray-300 italic leading-relaxed text-sm">
                "Discipline is the bridge between your dream physique and the body you see in the mirror. I've lived that journey — and I'm here to guide yours."
              </p>
              <div className="mt-3 flex items-center gap-2">
                <div className="w-8 h-0.5 bg-orange-500" />
                <span className="text-orange-400 text-xs font-accent uppercase tracking-wider">Head Coach & Founder, Youth Fitness</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Bio + achievements */}
          <div>
            {/* Credentials badges */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-3 mb-8"
            >
              {credentials.map((c, i) => (
                <div key={i} className="glass-card rounded-lg p-3 flex items-center gap-3 border border-orange-500/15 card-hover">
                  <div className="w-9 h-9 rounded-full bg-orange-500/15 flex items-center justify-center text-orange-400 text-base flex-shrink-0">
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{c.label}</div>
                    <div className="text-gray-500 text-xs">{c.sublabel}</div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <h3 className="font-display text-white text-2xl mb-3">COACH & MENTOR</h3>
              <p className="text-gray-400 leading-relaxed text-sm mb-3">
                The founder of Youth Fitness is not just a gym owner — he is a living proof of what dedication to fitness looks like at its highest level. Crowned <strong className="text-orange-400">Mr. India in 2001</strong>, he competed against the finest physiques in the nation and stood at the top.
              </p>
              <p className="text-gray-400 leading-relaxed text-sm mb-3">
                With over two decades of coaching experience, he has crafted transformation programs for complete beginners, working professionals, weight loss seekers, and competitive bodybuilders alike. His philosophy is simple: <em className="text-gray-300">consistency, correct form, and proper nutrition beat shortcuts every time.</em>
              </p>
              <p className="text-gray-400 leading-relaxed text-sm">
                Today, through Youth Fitness in Purasaiwalkam, he brings that national-champion mindset to every member who walks through the door — regardless of their current fitness level.
              </p>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              <h4 className="font-accent text-orange-400 uppercase tracking-wider text-sm mb-4">Journey Timeline</h4>
              <div className="relative pl-6 border-l border-orange-500/30 space-y-5">
                {achievements.map((a, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="relative"
                  >
                    {/* Dot */}
                    <div className={`absolute -left-[29px] w-3.5 h-3.5 rounded-full border-2 ${a.year === '2001' ? 'bg-orange-500 border-orange-400 shadow-lg shadow-orange-500/50' : 'bg-dark-700 border-orange-500/50'}`} />
                    <div className="text-orange-500 text-xs font-accent font-semibold mb-0.5 uppercase tracking-wider">{a.year}</div>
                    <div className={`font-semibold text-sm mb-0.5 ${a.year === '2001' ? 'text-orange-300' : 'text-white'}`}>{a.title}</div>
                    <p className="text-gray-500 text-xs leading-relaxed">{a.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
