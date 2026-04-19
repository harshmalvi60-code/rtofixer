import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, TrendingDown, MapPin, CreditCard, Users, ShieldCheck, Zap, BarChart3, Sparkles } from 'lucide-react'
import RTOCheckerForm from '../components/RTOCheckerForm'
import RiskResultCard from '../components/RiskResultCard'
import { useState } from 'react'
import { scoreOrder } from '../utils/riskScoring'

export default function Home() {
  const [result, setResult] = useState(null)
  const [order, setOrder] = useState(null)

  const handleSubmit = (data) => {
    setOrder(data)
    setResult(scoreOrder(data))
    setTimeout(() => {
      document.getElementById('hero-result')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-flame/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative container-x pt-12 sm:pt-20 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-ink/10 rounded-full shadow-sm">
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-flame opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-flame"></span>
              </span>
              <span className="text-xs font-semibold text-ink">Built for Indian D2C brands</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="display-h1 text-5xl sm:text-7xl lg:text-[88px] text-center max-w-5xl mx-auto"
          >
            Reduce COD Returns. <br />
            <span className="text-flame">Fix your RTO losses.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-7 text-lg sm:text-xl text-ink/65 text-center max-w-2xl mx-auto leading-relaxed"
          >
            Every undelivered COD order eats <span className="font-semibold text-ink">₹120–₹250 in forward + reverse logistics</span>. RTO Fixer predicts which orders will fail — before you ship them.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Link to="/checker" className="btn-primary text-base !py-4 !px-8">
              Check order risk <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/dashboard" className="btn-ghost text-base !py-4 !px-8">
              See dashboard demo
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-14 grid grid-cols-3 max-w-3xl mx-auto"
          >
            <Stat number="₹4,200 Cr" label="lost annually to RTO in India" />
            <Stat number="35%" label="of COD orders return to origin" border />
            <Stat number="22%" label="avg. RTO drop with intent scoring" />
          </motion.div>
        </div>

        {/* Inline checker */}
        <div id="hero-result" className="relative container-x pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="card p-6 sm:p-10 max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-flame/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-flame" />
              </div>
              <div>
                <div className="font-display font-bold text-xl text-ink">Try it now — free</div>
                <div className="text-sm text-ink/60">Score one order in 5 seconds. No signup.</div>
              </div>
            </div>
            <RTOCheckerForm onSubmit={handleSubmit} compact />
          </motion.div>

          {result && (
            <div className="max-w-4xl mx-auto mt-6">
              <RiskResultCard result={result} order={order} />
            </div>
          )}
        </div>
      </section>

      {/* Logos / trust strip */}
      <section className="border-y border-ink/[0.06] bg-white py-6 overflow-hidden">
        <div className="container-x mb-3">
          <div className="text-center text-xs font-semibold uppercase tracking-wider text-ink/40">
            Solving the same problem felt by
          </div>
        </div>
        <div className="flex overflow-hidden">
          <div className="flex marquee-track gap-12 whitespace-nowrap shrink-0">
            {Array.from({ length: 2 }).map((_, j) => (
              <div key={j} className="flex gap-12 items-center">
                {['Apparel D2C', 'Beauty & Skincare', 'Home & Décor', 'Fitness Brands', 'Snack Brands', 'Eyewear', 'Footwear', 'Accessories'].map((l, i) => (
                  <div key={i} className="font-display font-bold text-2xl text-ink/30 hover:text-ink/60 transition-colors">{l}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem section */}
      <section className="py-24">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-7">
              <div className="eyebrow mb-4"><span className="w-6 h-px bg-flame" /> The hidden tax on D2C</div>
              <h2 className="display-h2 text-4xl sm:text-5xl lg:text-6xl">
                Every failed delivery is <br />
                <span className="text-flame">two losses, not one.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 text-ink/65 text-lg">
              Most brands focus on growing top-line orders. Meanwhile, 30–40% of COD orders never make it to the customer. You pay forward shipping, reverse shipping, packaging, and inventory damage on every one.
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: CreditCard, t: 'Fake & impulse COD', d: 'Customers place orders with no real intent — and refuse on delivery.' },
              { icon: MapPin, t: 'Tier 2 / Tier 3 friction', d: 'Address ambiguity, low courier coverage, and weak last-mile execution.' },
              { icon: Users, t: 'New-customer churn', d: 'First-time buyers RTO 3× more often than repeat customers.' },
            ].map((b, i) => (
              <motion.div
                key={b.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-7 hover:shadow-card-hover transition-shadow group"
              >
                <div className="w-11 h-11 rounded-xl bg-ink text-flame flex items-center justify-center mb-5 group-hover:rotate-[-6deg] transition-transform">
                  <b.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-xl mb-2">{b.t}</h3>
                <p className="text-ink/65 text-sm leading-relaxed">{b.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-ink text-white relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-[0.04]" />
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-flame/15 rounded-full blur-3xl" />

        <div className="relative container-x">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="eyebrow text-white/60 mb-4 justify-center"><span className="w-6 h-px bg-flame" /> How it works</div>
            <h2 className="display-h2 text-4xl sm:text-5xl lg:text-6xl text-white">
              Three signals. <span className="text-flame">One verdict.</span>
            </h2>
            <p className="mt-5 text-white/65 text-lg">
              Our scoring engine combines customer intent, order shape, and location risk into a single 0–100 score — with action recommendations baked in.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              { n: '01', icon: Users, t: 'Customer Intent', d: 'COD vs prepaid, new vs returning, phone validity, behavioral patterns.', score: '+35 max' },
              { n: '02', icon: BarChart3, t: 'Order Signals', d: 'Order value, SKU type, basket composition, urgency markers.', score: '+10 max' },
              { n: '03', icon: MapPin, t: 'Location Risk', d: 'City tier, pincode history, zone-level RTO baseline rates.', score: '+45 max' },
            ].map((b, i) => (
              <motion.div
                key={b.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.04] border border-white/10 rounded-2xl p-7 hover:bg-white/[0.07] transition-colors"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="font-mono text-xs text-flame">{b.n}</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-white/40 bg-white/5 px-2 py-1 rounded-full">
                    {b.score}
                  </div>
                </div>
                <div className="w-11 h-11 rounded-xl bg-flame text-ink flex items-center justify-center mb-4">
                  <b.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-xl mb-2 text-white">{b.t}</h3>
                <p className="text-white/65 text-sm leading-relaxed">{b.d}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/insights" className="inline-flex items-center gap-2 text-flame font-semibold hover:gap-3 transition-all">
              Read the full methodology <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Outcome section */}
      <section className="py-24">
        <div className="container-x">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="eyebrow mb-4"><span className="w-6 h-px bg-flame" /> What you save</div>
              <h2 className="display-h2 text-4xl sm:text-5xl mb-6">
                Save ₹2 lakh+ per <br />10,000 orders shipped.
              </h2>
              <p className="text-ink/65 text-lg mb-8">
                A typical D2C brand shipping 10,000 COD orders/month with a 30% RTO rate loses around <span className="font-semibold text-ink">₹6.4L per month</span> on logistics alone. With 22% improvement, that's <span className="font-semibold text-flame">₹1.4L+ recovered every month</span>.
              </p>
              <div className="space-y-3">
                {[
                  'Predict before AWB generation',
                  'Trigger WhatsApp confirmation flows',
                  'Auto-convert risky COD to prepaid',
                  'Whitelist trusted repeat customers',
                ].map((t, i) => (
                  <motion.div
                    key={t}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-flame text-white flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-ink font-medium">{t}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="card p-8 relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink/55">Monthly P&L delta</div>
                  <TrendingDown className="w-5 h-5 text-green-600" />
                </div>

                {[
                  { label: 'Forward shipping saved', val: '₹38,400' },
                  { label: 'Reverse shipping avoided', val: '₹54,000' },
                  { label: 'Packaging recovered', val: '₹12,200' },
                  { label: 'Inventory loss reduced', val: '₹39,400' },
                ].map((r, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-t border-ink/[0.06] first:border-t-0">
                    <span className="text-sm text-ink/70">{r.label}</span>
                    <span className="font-mono font-bold text-ink">{r.val}</span>
                  </div>
                ))}

                <div className="mt-4 p-5 bg-flame text-white rounded-xl">
                  <div className="text-xs font-semibold uppercase tracking-wider opacity-80">Monthly savings</div>
                  <div className="font-display font-black text-4xl mt-1">₹1,44,000</div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 w-full h-full bg-ink rounded-2xl -z-0" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pb-12">
        <div className="card p-10 sm:p-16 text-center relative overflow-hidden noise-bg">
          <div className="absolute inset-0 bg-gradient-to-br from-flame/5 to-transparent" />
          <div className="relative">
            <div className="eyebrow mb-4 justify-center"><span className="w-6 h-px bg-flame" /> Ready to ship smarter</div>
            <h2 className="display-h2 text-4xl sm:text-5xl lg:text-6xl max-w-3xl mx-auto">
              Plug in your orders. <br />
              <span className="text-flame">Stop the bleed today.</span>
            </h2>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
              <Link to="/checker" className="btn-primary text-base !py-4 !px-8">
                Score an order <Zap className="w-4 h-4" />
              </Link>
              <Link to="/dashboard" className="btn-secondary text-base !py-4 !px-8">
                Open dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function Stat({ number, label, border }) {
  return (
    <div className={`text-center px-4 ${border ? 'border-x border-ink/10' : ''}`}>
      <div className="font-display font-black text-3xl sm:text-4xl text-ink leading-none">{number}</div>
      <div className="mt-2 text-xs sm:text-sm text-ink/60 leading-snug">{label}</div>
    </div>
  )
}
