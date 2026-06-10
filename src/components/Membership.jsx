import { motion } from 'framer-motion'
import { FaCheck, FaWhatsapp, FaCrown } from 'react-icons/fa'

const WHATSAPP_NUM = '919884852999'
const makeWALink = (plan) => {
  const msg = encodeURIComponent(`Hello Youth Fitness, I'm interested in the ${plan} membership plan. Please share details.`)
  return `https://wa.me/${WHATSAPP_NUM}?text=${msg}`
}

const plans = [
  {
    name: 'Monthly',
    price: '₹999',
    period: '/month',
    description: 'Perfect for getting started',
    features: [
      'Full Gym Access',
      'All Equipment Access',
      'Locker Room',
      'Basic Fitness Assessment',
      'Group Workout Sessions',
    ],
    highlight: false,
    badge: null,
  },
  {
    name: 'Quarterly',
    price: '₹2,499',
    period: '/3 months',
    description: 'Save more, train better',
    features: [
      'Everything in Monthly',
      '1 Personal Training Session',
      'Diet Plan Consultation',
      'Progress Tracking',
      'Priority Equipment Access',
    ],
    highlight: true,
    badge: 'Best Value',
  },
  {
    name: 'Half-Yearly',
    price: '₹4,499',
    period: '/6 months',
    description: 'Serious results, serious savings',
    features: [
      'Everything in Quarterly',
      '3 Personal Training Sessions',
      'Custom Nutrition Plan',
      'Body Composition Analysis',
      'WhatsApp Support',
    ],
    highlight: false,
    badge: null,
  },
  {
    name: 'Annual',
    price: '₹7,999',
    period: '/year',
    description: 'Maximum commitment, maximum results',
    features: [
      'Everything in Half-Yearly',
      '6 Personal Training Sessions',
      'Monthly Check-Ins with Head Coach',
      'Unlimited Diet Consultations',
      'VIP Member Status',
      'Refer a Friend Bonus',
    ],
    highlight: false,
    badge: 'Champion Plan',
    crownBadge: true,
  },
]

export default function Membership() {
  return (
    <section id="membership" className="relative py-20 md:py-28 bg-[#0D0D0D]">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-tag mb-4 inline-block">Membership Plans</span>
          <h2 className="font-display text-white leading-none" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            INVEST IN YOUR{' '}
            <span className="text-gradient">TRANSFORMATION</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto text-sm">
            Flexible membership plans for every commitment level. All plans include access to champion-level coaching.
          </p>
          <p className="text-orange-400/70 text-xs mt-2 font-accent">
            * Prices shown are indicative. Contact us for current offers and discounts.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-6 flex flex-col card-hover ${
                plan.highlight
                  ? 'bg-gradient-to-br from-orange-600/25 to-orange-900/15 border-2 border-orange-500 shadow-xl shadow-orange-500/20'
                  : 'glass-card border border-white/8 hover:border-orange-500/30'
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className={`absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 rounded-full text-xs font-accent font-semibold tracking-wider uppercase ${
                  plan.highlight ? 'bg-orange-500 text-white' : 'bg-[#1a1a1a] border border-orange-500/40 text-orange-400'
                }`}>
                  {plan.crownBadge && <FaCrown className="text-yellow-400 text-xs" />}
                  {plan.badge}
                </div>
              )}

              <div className="mb-4">
                <h3 className={`font-display text-2xl mb-1 ${plan.highlight ? 'text-orange-300' : 'text-white'}`}>
                  {plan.name.toUpperCase()}
                </h3>
                <p className="text-gray-500 text-xs">{plan.description}</p>
              </div>

              <div className="mb-5">
                <span className={`font-display text-4xl ${plan.highlight ? 'text-orange-400' : 'text-white'}`}>
                  {plan.price}
                </span>
                <span className="text-gray-500 text-sm ml-1">{plan.period}</span>
              </div>

              <ul className="space-y-2.5 mb-6 flex-1">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm">
                    <FaCheck className="text-orange-500 text-xs mt-0.5 flex-shrink-0" />
                    <span className="text-gray-400">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={makeWALink(plan.name)}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 py-3 rounded-lg font-accent font-semibold uppercase tracking-wider text-sm transition-all ${
                  plan.highlight
                    ? 'bg-orange-500 hover:bg-orange-600 text-white hover:shadow-lg hover:shadow-orange-500/30'
                    : 'border border-orange-500/50 text-orange-400 hover:bg-orange-500/10 hover:border-orange-500'
                }`}
              >
                <FaWhatsapp />
                {plan.highlight ? 'Join Now' : 'Enquire'}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-gray-600 text-xs mt-8"
        >
          All memberships include gym access during operating hours. For corporate plans and student discounts, contact us directly.
        </motion.p>
      </div>
    </section>
  )
}
