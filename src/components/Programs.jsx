import { motion } from 'framer-motion'
import { GiMuscleUp, GiWeightLiftingUp, GiRunningShoe } from 'react-icons/gi'
import { FaDumbbell, FaUserCheck, FaHeartbeat, FaAppleAlt } from 'react-icons/fa'
import { MdFitnessCenter, MdSportsHandball } from 'react-icons/md'

const WHATSAPP_NUM = '919884852999'
const WA_MSG = encodeURIComponent('Hello Youth Fitness, I would like to know more about membership plans.')
const WA_LINK = `https://wa.me/${WHATSAPP_NUM}?text=${WA_MSG}`

const programs = [
  {
    icon: <GiMuscleUp />,
    title: 'Bodybuilding',
    desc: 'Sculpt a competition-ready physique with our structured periodization programming. Led by a Mr. India champion.',
    highlight: true,
    tag: 'Most Popular',
  },
  {
    icon: <FaDumbbell />,
    title: 'Muscle Gain',
    desc: 'Hypertrophy-focused training with progressive overload principles to build lean muscle mass efficiently.',
    highlight: false,
  },
  {
    icon: <GiWeightLiftingUp />,
    title: 'Weight Loss',
    desc: 'Sustainable fat loss through intelligent training, caloric management, and metabolic conditioning.',
    highlight: false,
  },
  {
    icon: <MdFitnessCenter />,
    title: 'Strength Training',
    desc: 'Build raw strength on compound lifts — squat, deadlift, bench, overhead press — with expert form coaching.',
    highlight: false,
  },
  {
    icon: <FaUserCheck />,
    title: 'Personal Training',
    desc: '1-on-1 sessions with our experienced coaches. 100% personalized plan, undivided attention, faster results.',
    highlight: false,
  },
  {
    icon: <FaHeartbeat />,
    title: 'Cardio Fitness',
    desc: 'Improve cardiovascular endurance, burn calories, and boost energy with our diverse cardio programming.',
    highlight: false,
  },
  {
    icon: <MdSportsHandball />,
    title: 'Functional Training',
    desc: 'Build real-world strength, mobility, and athleticism with movement-based training protocols.',
    highlight: false,
  },
  {
    icon: <FaAppleAlt />,
    title: 'Nutrition Guidance',
    desc: 'Diet plans and macro coaching by a champion who knows exactly how nutrition drives performance and aesthetics.',
    highlight: false,
  },
]

export default function Programs() {
  return (
    <section id="programs" className="relative py-20 md:py-28 bg-[#0D0D0D]">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-tag mb-4 inline-block">Training Programs</span>
          <h2 className="font-display text-white leading-none" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            PROGRAMS BUILT{' '}
            <span className="text-gradient">FOR RESULTS</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-lg mx-auto text-sm">
            Eight specialized programs covering every fitness goal — from stage-ready bodybuilding to everyday wellness.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {programs.map((prog, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`relative group rounded-xl p-5 card-hover cursor-pointer ${
                prog.highlight
                  ? 'bg-gradient-to-br from-orange-600/20 to-orange-900/10 border border-orange-500/40'
                  : 'glass-card border border-white/5 hover:border-orange-500/30'
              }`}
            >
              {prog.tag && (
                <div className="absolute -top-2.5 left-4">
                  <span className="bg-orange-500 text-white text-[10px] font-accent uppercase tracking-wider px-2 py-0.5 rounded-sm">
                    {prog.tag}
                  </span>
                </div>
              )}

              <div className={`text-3xl mb-3 transition-transform duration-300 group-hover:scale-110 ${prog.highlight ? 'text-orange-400' : 'text-orange-500/70 group-hover:text-orange-400'}`}>
                {prog.icon}
              </div>

              <h3 className="font-accent text-white font-semibold text-base mb-2 tracking-wide">
                {prog.title}
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed group-hover:text-gray-400 transition-colors">
                {prog.desc}
              </p>

              <div className="mt-4">
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-xs font-accent uppercase tracking-wider transition-colors ${
                    prog.highlight ? 'text-orange-300 hover:text-orange-200' : 'text-orange-500/70 hover:text-orange-400'
                  }`}
                >
                  Enquire Now →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-orange-500 hover:bg-orange-600 text-white font-semibold font-accent tracking-wider uppercase text-sm transition-all hover:shadow-xl hover:shadow-orange-500/30"
          >
            Get a Customized Plan
          </a>
        </motion.div>
      </div>
    </section>
  )
}
