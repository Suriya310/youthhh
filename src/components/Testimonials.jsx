import { motion } from 'framer-motion'
import { FaStar, FaQuoteRight } from 'react-icons/fa'

const testimonials = [
  {
    name: 'Arjun S.',
    result: 'Lost 18 kg in 5 months',
    text: 'I had tried multiple gyms before Youth Fitness. Nothing worked until the coach personally designed my fat loss plan. The attention I got here is unmatched. 18 kg gone in 5 months and I feel incredible.',
    rating: 5,
    tag: 'Weight Loss',
  },
  {
    name: 'Kavitha R.',
    result: 'Muscle Gain – 8 kg in 4 months',
    text: 'As a woman, I was nervous about a gym focused on bodybuilding. The team was so welcoming. My strength doubled and I finally have the physique I always wanted. Worth every rupee.',
    rating: 5,
    tag: 'Muscle Gain',
  },
  {
    name: 'Dinesh M.',
    result: 'Competitive Bodybuilding Debut',
    text: 'Training under a Mr. India champion is a completely different experience. His eye for detail, form corrections, and posing guidance helped me step on stage for the first time with confidence.',
    rating: 5,
    tag: 'Bodybuilding',
  },
  {
    name: 'Priya T.',
    result: 'Postpartum Fitness Recovery',
    text: 'After my delivery, I thought getting back in shape was impossible. Coach designed a program specifically for me. In 6 months I\'m stronger and more energetic than before pregnancy.',
    rating: 5,
    tag: 'Weight Loss',
  },
  {
    name: 'Suresh K.',
    result: 'Strength PR – Deadlift 180 kg',
    text: 'The personalized strength programming here is elite. My deadlift went from 100 kg to 180 kg in 8 months. The coaches understand periodization and program the way elite coaches do.',
    rating: 5,
    tag: 'Strength',
  },
  {
    name: 'Meena P.',
    result: '15 kg weight loss, 1 year',
    text: 'Friendly atmosphere, no judgment, proper guidance. The nutrition advice alongside training made all the difference. Finally a gym that treats every member as a priority, not just a membership fee.',
    rating: 5,
    tag: 'Weight Loss',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <FaStar key={i} className="text-yellow-400 text-xs" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 md:py-28 bg-[#0D0D0D]">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-tag mb-4 inline-block">Real Transformations</span>
          <h2 className="font-display text-white leading-none" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            RESULTS THAT{' '}
            <span className="text-gradient">SPEAK LOUD</span>
          </h2>
          <p className="text-gray-400 mt-3 text-sm max-w-lg mx-auto">
            Real members. Real transformations. Real proof that champion coaching works.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card rounded-xl p-5 card-hover relative"
            >
              <FaQuoteRight className="absolute top-4 right-4 text-orange-500/10 text-3xl" />

              <div className="mb-3 flex items-center justify-between">
                <Stars count={t.rating} />
                <span className="text-orange-500/70 text-[10px] font-accent uppercase tracking-wider border border-orange-500/20 px-2 py-0.5 rounded-sm">
                  {t.tag}
                </span>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>

              <div className="border-t border-white/5 pt-3 flex items-center justify-between">
                <div>
                  <div className="text-white font-semibold text-sm font-accent">{t.name}</div>
                  <div className="text-orange-400 text-xs mt-0.5">{t.result}</div>
                </div>
                <div className="w-8 h-8 rounded-full bg-orange-500/15 flex items-center justify-center text-orange-500 font-bold text-sm">
                  {t.name[0]}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Transformation CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 rounded-2xl bg-gradient-to-r from-orange-900/30 via-orange-700/20 to-orange-900/30 border border-orange-500/20 p-8 text-center"
        >
          <h3 className="font-display text-white text-3xl md:text-4xl mb-2">YOUR TRANSFORMATION STARTS TODAY</h3>
          <p className="text-gray-400 text-sm mb-6">Join the hundreds who've already changed their body and life at Youth Fitness.</p>
          <a
            href={`https://wa.me/919884852999?text=${encodeURIComponent('Hello Youth Fitness, I would like to start my fitness transformation. Please guide me.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded bg-orange-500 hover:bg-orange-600 text-white font-semibold font-accent tracking-wider uppercase text-sm transition-all hover:shadow-xl hover:shadow-orange-500/30"
          >
            Start My Transformation
          </a>
        </motion.div>
      </div>
    </section>
  )
}
