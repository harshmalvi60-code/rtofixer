import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Target, HeartHandshake, Lightbulb, ArrowRight, Zap } from 'lucide-react'

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="container-x pt-12 sm:pt-20 pb-16 relative">
        <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-flame/15 rounded-full blur-3xl pointer-events-none -z-10" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl"
        >
          <div className="eyebrow mb-4"><span className="w-6 h-px bg-flame" /> About RTO Fixer</div>
          <h1 className="display-h1 text-5xl sm:text-7xl lg:text-[88px]">
            Built so brands <br />
            <span className="text-flame">stop losing money</span> <br />
            on bad orders.
          </h1>
          <p className="mt-8 text-lg sm:text-xl text-ink/65 max-w-2xl leading-relaxed">
            RTO Fixer helps Indian D2C brands reduce losses and make smarter fulfillment decisions — by predicting which orders will fail before they ever leave the warehouse.
          </p>
        </motion.div>
      </section>

      {/* Story */}
      <section className="container-x pb-20">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <div className="eyebrow mb-4"><span className="w-6 h-px bg-flame" /> The story</div>
              <h2 className="display-h2 text-3xl sm:text-4xl">
                A fix for a problem <br />everyone tolerates.
              </h2>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-ink/80 text-lg leading-relaxed">
            <p>
              The Indian D2C boom produced thousands of brands and a hidden epidemic alongside it: <span className="font-semibold text-ink">an industry-wide RTO rate of 30%+ on COD orders</span>. Founders accepted it as a cost of doing business. Logistics teams treated it as weather. Nobody owned the problem.
            </p>
            <p>
              We started RTO Fixer because the problem isn't unsolvable — it's just been unmeasured. Every failed delivery has a fingerprint: a customer signal, a geography signal, an order shape. Score those three things and you can predict failure with surprising accuracy. <span className="font-semibold text-ink">A 22% reduction in RTO is not exotic. It's recoverable money sitting in your funnel.</span>
            </p>
            <p>
              We built RTO Fixer to be the tool we wished existed: simple enough to start using in five minutes, structured enough to plug into a warehouse pipeline, opinionated enough to actually recommend an action. No dashboards-for-the-sake-of-dashboards. No vague "AI insights." Just a score, a reason, and a next step.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-ink text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-[0.04]" />
        <div className="relative container-x">
          <div className="eyebrow text-white/55 mb-4"><span className="w-6 h-px bg-flame" /> What we believe</div>
          <h2 className="display-h2 text-3xl sm:text-5xl mb-12 max-w-2xl text-white">
            Three principles guide <span className="text-flame">how we build.</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                icon: Target,
                t: 'Decisions, not dashboards',
                d: 'Every screen should end in a clear next action. If a metric doesn\'t change a decision, we cut it.',
              },
              {
                icon: HeartHandshake,
                t: 'Brand-first, not platform-first',
                d: 'We don\'t take cuts of fulfillment. We aren\'t a marketplace. Our only job is to save you money.',
              },
              {
                icon: Lightbulb,
                t: 'Transparent over magical',
                d: 'You see exactly why an order scored what it did. No black box. No "trust the model." Just rules you can audit.',
              },
            ].map((p, i) => (
              <motion.div
                key={p.t}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.04] border border-white/10 rounded-2xl p-7 hover:bg-white/[0.07] transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-flame text-ink flex items-center justify-center mb-5">
                  <p.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-xl mb-2 text-white">{p.t}</h3>
                <p className="text-white/65 text-sm leading-relaxed">{p.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="container-x py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { k: '12,000+', v: 'Orders scored on the platform' },
            { k: '₹1.4 Cr', v: 'Estimated losses prevented' },
            { k: '180+', v: 'Pincodes flagged as high-risk' },
            { k: '22%', v: 'Average RTO reduction' },
          ].map((s, i) => (
            <motion.div
              key={s.k}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card p-7"
            >
              <div className="font-display font-black text-4xl sm:text-5xl text-ink leading-none">{s.k}</div>
              <div className="mt-3 text-sm text-ink/60">{s.v}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pb-20">
        <div className="card p-10 sm:p-14 text-center relative overflow-hidden noise-bg">
          <div className="absolute inset-0 bg-gradient-to-br from-flame/[0.06] to-transparent" />
          <div className="relative">
            <div className="eyebrow mb-4 justify-center"><span className="w-6 h-px bg-flame" /> Get started</div>
            <h2 className="display-h2 text-3xl sm:text-5xl max-w-2xl mx-auto">
              Five minutes to your <br />
              <span className="text-flame">first scored order.</span>
            </h2>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/checker" className="btn-primary !py-4 !px-8">
                Open the checker <Zap className="w-4 h-4" />
              </Link>
              <Link to="/insights" className="btn-ghost !py-4 !px-8">
                Read the playbook <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
