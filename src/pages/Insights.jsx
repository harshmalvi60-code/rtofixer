import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  CreditCard, MapPin, Ghost, ShieldCheck, ArrowRight, AlertTriangle,
  Truck, Package, Phone, MessageCircle, BarChart3, Wallet, Eye, Zap
} from 'lucide-react'

export default function Insights() {
  return (
    <div>
      {/* Hero */}
      <section className="container-x pt-12 sm:pt-20 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <div className="eyebrow mb-4"><span className="w-6 h-px bg-flame" /> The RTO Playbook</div>
          <h1 className="display-h1 text-4xl sm:text-6xl lg:text-7xl">
            The economics of <span className="text-flame">why orders fail.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-ink/65 max-w-2xl leading-relaxed">
            Four hard truths every Indian D2C founder needs to understand about COD, geography, and customer intent — and what to do about each one.
          </p>
        </motion.div>

        {/* Section index */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {sections.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="group flex items-center gap-3 p-4 bg-white border border-ink/[0.08] rounded-xl hover:border-flame transition-colors"
            >
              <span className="font-mono text-xs text-flame">0{i + 1}</span>
              <span className="text-sm font-semibold text-ink/85 group-hover:text-flame transition-colors">{s.title}</span>
              <ArrowRight className="w-3.5 h-3.5 text-ink/40 ml-auto group-hover:text-flame group-hover:translate-x-0.5 transition-all" />
            </a>
          ))}
        </div>
      </section>

      {/* Section 01 — Why COD leads to RTO */}
      <Section
        id="cod"
        index="01"
        title="Why COD is structurally biased toward returns"
        kicker="The friction of payment"
      >
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5 text-ink/80 text-lg leading-relaxed">
            <p>
              COD removes the single most powerful commitment device in commerce: <span className="font-semibold text-ink">putting money down at checkout</span>. When a customer pays nothing to place an order, the cost of cancelling is also zero. Buyer's remorse, mood shifts, comparison shopping after the fact — all of these now resolve in a refusal at the door.
            </p>
            <p>
              For the brand, the math is brutal. You've already paid forward shipping, packed the unit, blocked inventory, and assigned an AWB. When the order RTOs, you pay reverse shipping <em>again</em>, write down packaging, and absorb damage in transit. A typical ₹1,499 order that RTOs costs the brand <span className="font-semibold text-flame">₹180–₹260</span> — and you didn't make a single rupee of revenue on it.
            </p>
            <p>
              COD also shifts decision-making to the wrong moment. Customers decide twice: once at checkout (when intent is high) and again at the door (when intent has cooled, or competing options have appeared). Prepaid customers only decide once.
            </p>
          </div>

          <aside className="lg:col-span-5 sticky top-24">
            <div className="card p-6 bg-ink text-white border-ink">
              <div className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">Cost of one RTO'd ₹1,499 order</div>
              {[
                { label: 'Forward shipping', val: '₹65' },
                { label: 'Reverse shipping', val: '₹85' },
                { label: 'Packaging written off', val: '₹22' },
                { label: 'Inventory damage (avg.)', val: '₹35' },
                { label: 'Processing & ops', val: '₹18' },
              ].map((r, i) => (
                <div key={i} className="flex items-center justify-between py-2.5 border-t border-white/10 first:border-t-0 text-sm">
                  <span className="text-white/70">{r.label}</span>
                  <span className="font-mono font-bold">{r.val}</span>
                </div>
              ))}
              <div className="mt-3 p-4 bg-flame text-ink rounded-xl">
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-80">Total loss per RTO</div>
                <div className="font-display font-black text-3xl mt-1">₹225</div>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {/* Section 02 — Tier 2/3 behavior */}
      <Section
        id="tiers"
        index="02"
        title="Why Tier 2 and Tier 3 behave differently"
        kicker="The geography of trust"
        dark
      >
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5 text-white/80 text-lg leading-relaxed">
            <p>
              Tier 1 cities are saturated with e-commerce — buyers there have placed hundreds of orders, know the language of checkout, and treat returns as exceptional. Tier 2 and Tier 3 buyers often place fewer orders per year, and the cultural posture toward online buying is more cautious: <span className="font-semibold text-white">the package is judged at the door, not at checkout.</span>
            </p>
            <p>
              Address quality also drops sharply. Landmarks substitute for street numbers. Pincodes spread across larger geographic areas. Couriers attempt delivery with partial information and often hand back the parcel after one or two failed attempts. Brands wrongly attribute this to customer refusal — but a meaningful share is courier-side failure that customers never even saw.
            </p>
            <p>
              Finally, last-mile networks in Tier 3 cities are thinner. Many couriers don't operate there directly and hand off to local sub-agents whose RTO discipline is weaker. The same brand's same SKU returns 2.3× more often in Tier 3 than in Tier 1, even with identical customer profiles.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <TierCard tier="Tier 1" rate="18%" cities="Mumbai, Delhi, Bangalore" insight="Saturated, mature buyer base. Low courier friction." color="#22C55E" />
            <TierCard tier="Tier 2" rate="28%" cities="Pune, Jaipur, Lucknow…" insight="Mixed maturity. Verification calls cut RTO by ~30%." color="#F59E0B" />
            <TierCard tier="Tier 3" rate="42%" cities="Smaller towns" insight="Address ambiguity, courier handoffs. Default to prepaid." color="#DC2626" />
          </div>
        </div>
      </Section>

      {/* Section 03 — Fake order patterns */}
      <Section
        id="fake"
        index="03"
        title="The shape of a fake order"
        kicker="Pattern recognition"
      >
        <p className="text-lg sm:text-xl text-ink/75 max-w-3xl mb-10">
          Most brands lose money on a small set of repeated patterns. Once you've seen one, you've seen a thousand. These are the signals our scoring engine watches for.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {patterns.map((p, i) => (
            <motion.div
              key={p.t}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="card p-6 hover:shadow-card-hover transition-shadow group"
            >
              <div className="w-11 h-11 rounded-xl bg-flame/10 text-flame flex items-center justify-center mb-4 group-hover:bg-flame group-hover:text-white transition-colors">
                <p.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{p.t}</h3>
              <p className="text-ink/65 text-sm leading-relaxed">{p.d}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Section 04 — How to reduce RTO */}
      <Section
        id="reduce"
        index="04"
        title="A 7-step playbook to reduce RTO"
        kicker="What to do tomorrow"
      >
        <div className="space-y-3">
          {playbook.map((step, i) => (
            <motion.div
              key={step.t}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="card p-6 sm:p-7 flex flex-col sm:flex-row gap-5 sm:items-center hover:shadow-card-hover transition-shadow"
            >
              <div className="flex items-center gap-4 sm:w-64 shrink-0">
                <div className="font-display font-black text-3xl text-flame leading-none">{String(i + 1).padStart(2, '0')}</div>
                <div className="w-10 h-10 rounded-xl bg-bone-100 flex items-center justify-center">
                  <step.icon className="w-5 h-5 text-ink" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-lg mb-1">{step.t}</h3>
                <p className="text-ink/65 text-sm leading-relaxed">{step.d}</p>
              </div>
              <div className="text-right text-xs font-mono text-ink/40 sm:w-32">
                Avg. impact: <span className="text-green-600 font-bold">{step.impact}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="container-x pb-20">
        <div className="card p-10 sm:p-14 text-center bg-gradient-to-br from-flame/[0.04] to-transparent">
          <h2 className="display-h2 text-3xl sm:text-5xl max-w-2xl mx-auto">
            Now go score your <span className="text-flame">next 100 orders.</span>
          </h2>
          <p className="mt-5 text-ink/65 max-w-lg mx-auto">
            The playbook is only useful when applied. Drop a CSV in the checker and find the orders that shouldn't ship today.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/checker" className="btn-primary !py-4 !px-8">
              Open the checker <Zap className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

const sections = [
  { id: 'cod', title: 'Why COD leads to RTO' },
  { id: 'tiers', title: 'Tier 2 / 3 behavior' },
  { id: 'fake', title: 'Fake order patterns' },
  { id: 'reduce', title: '7-step playbook' },
]

const patterns = [
  { icon: Ghost, t: 'Ghost addresses', d: '"Near temple" with no street number, no landmark cross-reference, no floor — courier returns within 24h.' },
  { icon: Phone, t: 'Throwaway phones', d: 'Numbers starting with 0/1, sequential digits, or all-same-digit patterns. Often unreachable on attempt.' },
  { icon: Eye, t: 'Repeat refusers', d: 'Same name + phone variant placing 3+ orders across small windows. RTO rate often >70%.' },
  { icon: AlertTriangle, t: 'High-value impulse COD', d: 'First-time customer, ₹3,000+ basket, COD selected, Tier 3 city. Classic intent mismatch.' },
  { icon: CreditCard, t: 'Payment switch refusals', d: 'Customers who reject prepaid prompt and force COD have a 1.8× higher refusal rate.' },
  { icon: MapPin, t: 'Risky pincode clusters', d: 'Specific pincodes with historic >40% RTO. Geo-fence and require prepaid for these.' },
]

const playbook = [
  { icon: Phone, t: 'Confirm intent before AWB', d: 'Add a 30-second WhatsApp/IVR confirmation step for COD orders above your threshold.', impact: '−18%' },
  { icon: Wallet, t: 'Convert risky COD to prepaid', d: 'Offer a 5–10% incentive at checkout for high-risk orders to switch to prepaid.', impact: '−22%' },
  { icon: ShieldCheck, t: 'Block historic refusers', d: 'Maintain a phone-number blacklist. Surface during checkout for known repeat-RTOs.', impact: '−9%' },
  { icon: MapPin, t: 'Geo-restrict by pincode', d: 'For pincodes with >40% historic RTO, require prepaid above ₹1,000.', impact: '−14%' },
  { icon: BarChart3, t: 'Score every order pre-pickup', d: 'Use intent + geography + order shape to score 0–100. Hold scores >70 for review.', impact: '−25%' },
  { icon: MessageCircle, t: 'Send delivery prep nudges', d: 'Day-before WhatsApp with delivery window and "be available" copy reduces door-refusal.', impact: '−7%' },
  { icon: Truck, t: 'Pick the right courier per zone', d: 'Different couriers have different RTO rates by zone. Route by historic performance.', impact: '−11%' },
]

function Section({ id, index, title, kicker, dark, children }) {
  return (
    <section
      id={id}
      className={`py-20 ${dark ? 'bg-ink text-white relative overflow-hidden' : ''}`}
    >
      {dark && <div className="absolute inset-0 grid-bg opacity-[0.04]" />}
      <div className="relative container-x">
        <div className="flex items-baseline gap-4 mb-3">
          <span className={`font-mono text-xs ${dark ? 'text-flame' : 'text-flame'}`}>· {index} ·</span>
          <span className={`text-xs font-semibold uppercase tracking-[0.18em] ${dark ? 'text-white/50' : 'text-ink/55'}`}>{kicker}</span>
        </div>
        <h2 className={`display-h2 text-3xl sm:text-4xl lg:text-5xl mb-10 max-w-3xl ${dark ? 'text-white' : 'text-ink'}`}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}

function TierCard({ tier, rate, cities, insight, color }) {
  return (
    <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 hover:bg-white/[0.07] transition-colors">
      <div className="flex items-center justify-between mb-2">
        <div className="font-display font-bold text-lg text-white">{tier}</div>
        <div className="font-display font-black text-2xl" style={{ color }}>{rate}</div>
      </div>
      <div className="text-xs text-white/50 mb-3 uppercase tracking-wider">{cities}</div>
      <div className="text-sm text-white/75 leading-relaxed">{insight}</div>
    </div>
  )
}
