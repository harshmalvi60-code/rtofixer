import { motion } from 'framer-motion'
import { CheckCircle2, AlertTriangle, AlertOctagon, ShieldCheck, Phone, CreditCard, Clock, Truck, MessageCircle, ArrowRight } from 'lucide-react'

const LEVEL_THEME = {
  Low: {
    color: '#16A34A',
    soft: '#DCFCE7',
    icon: ShieldCheck,
    headline: 'Safe to ship',
    subline: 'This order looks clean. Standard fulfillment recommended.',
  },
  Medium: {
    color: '#D97706',
    soft: '#FEF3C7',
    icon: AlertTriangle,
    headline: 'Needs verification',
    subline: 'Run a quick confirmation step before dispatch.',
  },
  High: {
    color: '#DC2626',
    soft: '#FEE2E2',
    icon: AlertOctagon,
    headline: 'High risk — hold or convert',
    subline: 'Don\'t ship as-is. Convert to prepaid or call to confirm.',
  },
}

const ACTION_ICONS = {
  'Call before shipping': Phone,
  'Convert to prepaid': CreditCard,
  'Block or hold COD': Clock,
  'Send WhatsApp confirmation': MessageCircle,
  'Offer partial COD': CreditCard,
  'Add to verification queue': Clock,
  'Standard fulfillment': Truck,
  'Safe to ship': CheckCircle2,
  'Fast-track if SLA matters': Truck,
}

export default function RiskResultCard({ result, order }) {
  const theme = LEVEL_THEME[result.level]
  const Icon = theme.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="card overflow-hidden"
    >
      {/* Top hero band */}
      <div
        className="relative px-6 sm:px-8 py-7"
        style={{
          background: `linear-gradient(135deg, ${theme.soft} 0%, ${theme.soft}80 100%)`,
        }}
      >
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div className="flex items-start gap-4">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: theme.color, color: 'white' }}
            >
              <Icon className="w-6 h-6" strokeWidth={2.5} />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: theme.color }}>
                {result.level} Risk · {result.confidence}
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-ink leading-tight">
                {theme.headline}
              </h3>
              <p className="text-sm text-ink/70 mt-1.5 max-w-md">{theme.subline}</p>
            </div>
          </div>

          {/* Score donut */}
          <ScoreDonut score={result.score} color={theme.color} />
        </div>
      </div>

      {/* Body */}
      <div className="px-6 sm:px-8 py-7 grid lg:grid-cols-2 gap-8">
        {/* Recommended actions */}
        <div>
          <div className="eyebrow mb-4">Recommended actions</div>
          <div className="space-y-2.5">
            {result.actions.map((a, i) => {
              const Ico = ACTION_ICONS[a.title] || CheckCircle2
              return (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                  className="flex items-start gap-3 p-3.5 bg-bone-100 rounded-xl border border-ink/[0.06] hover:border-ink/20 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-white border border-ink/10 flex items-center justify-center shrink-0 group-hover:bg-flame group-hover:border-flame group-hover:text-white transition-colors">
                    <Ico className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-sm text-ink">{a.title}</div>
                    <div className="text-xs text-ink/60 mt-0.5">{a.detail}</div>
                  </div>
                  <PriorityChip priority={a.priority} />
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Score breakdown */}
        <div>
          <div className="eyebrow mb-4">Score breakdown</div>
          {result.breakdown.length === 0 ? (
            <div className="p-4 bg-bone-100 rounded-xl text-sm text-ink/60">No risk factors detected.</div>
          ) : (
            <div className="space-y-2">
              {result.breakdown.map((b, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-white border border-ink/[0.06] rounded-xl"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CategoryDot category={b.category} />
                    <span className="text-sm text-ink/85 truncate">{b.label}</span>
                  </div>
                  <span className="font-mono text-sm font-bold text-ink shrink-0">+{b.points}</span>
                </motion.div>
              ))}
              <div className="flex items-center justify-between px-4 py-3 mt-3 bg-ink text-white rounded-xl">
                <span className="text-sm font-semibold">Total risk score</span>
                <span className="font-mono font-bold">{result.score}/100</span>
              </div>
            </div>
          )}

          {order && (
            <div className="mt-5 p-4 bg-bone-100 rounded-xl text-xs text-ink/70">
              <span className="font-semibold text-ink">{order.firstName || 'Customer'}</span> · {order.city || '—'}, {order.state || '—'} ({result.tier?.toUpperCase()}) · ₹{Number(order.orderValue || 0).toLocaleString('en-IN')} · {order.paymentType}
            </div>
          )}
        </div>
      </div>

      <div className="px-6 sm:px-8 py-4 border-t border-ink/[0.06] bg-bone-100 flex items-center justify-between text-xs text-ink/55">
        <span>Powered by RTO Fixer scoring engine</span>
        <span className="flex items-center gap-1">
          Add to dashboard <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </motion.div>
  )
}

function ScoreDonut({ score, color }) {
  const radius = 38
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="relative">
      <svg width="100" height="100" viewBox="0 0 100 100" className="-rotate-90">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="white" strokeWidth="8" opacity="0.5" />
        <motion.circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-display font-black text-2xl text-ink leading-none">{score}</div>
        <div className="text-[9px] font-mono uppercase tracking-wider text-ink/50 mt-0.5">/ 100</div>
      </div>
    </div>
  )
}

function CategoryDot({ category }) {
  const colors = {
    intent: '#FF5A1F',
    order: '#0A0A0A',
    location: '#6366F1',
  }
  return (
    <span
      className="w-1.5 h-1.5 rounded-full shrink-0"
      style={{ backgroundColor: colors[category] || '#999' }}
    />
  )
}

function PriorityChip({ priority }) {
  const styles = {
    critical: 'bg-red-100 text-red-700',
    high: 'bg-orange-100 text-orange-700',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-green-100 text-green-700',
  }
  return (
    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full shrink-0 ${styles[priority] || styles.low}`}>
      {priority}
    </span>
  )
}
