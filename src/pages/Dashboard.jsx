import { motion } from 'framer-motion'
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend
} from 'recharts'
import { TrendingDown, TrendingUp, IndianRupee, Package, AlertOctagon, ShieldCheck, ArrowRight, Filter } from 'lucide-react'

const monthlyData = [
  { month: 'Jan', orders: 7800, rto: 2730, saved: 84000 },
  { month: 'Feb', orders: 8400, rto: 2772, saved: 96000 },
  { month: 'Mar', orders: 9100, rto: 2730, saved: 109000 },
  { month: 'Apr', orders: 10200, rto: 2856, saved: 124000 },
  { month: 'May', orders: 11500, rto: 2990, saved: 138000 },
  { month: 'Jun', orders: 12800, rto: 3072, saved: 152000 },
  { month: 'Jul', orders: 13500, rto: 2970, saved: 162000 },
  { month: 'Aug', orders: 14200, rto: 2698, saved: 178000 },
]

const tierData = [
  { tier: 'Tier 1', rtoRate: 18, color: '#22C55E' },
  { tier: 'Tier 2', rtoRate: 28, color: '#F59E0B' },
  { tier: 'Tier 3', rtoRate: 42, color: '#DC2626' },
]

const paymentSplit = [
  { name: 'COD orders', value: 6420, color: '#FF5A1F' },
  { name: 'Prepaid orders', value: 7780, color: '#0A0A0A' },
]

const topCities = [
  { city: 'Lucknow', risk: 62, orders: 412 },
  { city: 'Patna', risk: 58, orders: 298 },
  { city: 'Moradabad', risk: 54, orders: 187 },
  { city: 'Jaipur', risk: 48, orders: 524 },
  { city: 'Indore', risk: 41, orders: 333 },
  { city: 'Pune', risk: 36, orders: 612 },
]

const recentOrders = [
  { id: 'ORD-9821', city: 'Lucknow', value: 3499, type: 'COD', score: 85, level: 'High' },
  { id: 'ORD-9820', city: 'Mumbai', value: 1299, type: 'Prepaid', score: 12, level: 'Low' },
  { id: 'ORD-9819', city: 'Patna', value: 4500, type: 'COD', score: 92, level: 'High' },
  { id: 'ORD-9818', city: 'Bangalore', value: 899, type: 'COD', score: 28, level: 'Low' },
  { id: 'ORD-9817', city: 'Jaipur', value: 2799, type: 'COD', score: 65, level: 'Medium' },
  { id: 'ORD-9816', city: 'Delhi', value: 5499, type: 'Prepaid', score: 8, level: 'Low' },
  { id: 'ORD-9815', city: 'Pune', value: 2199, type: 'COD', score: 48, level: 'Medium' },
]

export default function Dashboard() {
  return (
    <div className="container-x py-10 sm:py-14">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="eyebrow mb-3"><span className="w-6 h-px bg-flame" /> Dashboard · Last 30 days</div>
          <h1 className="display-h1 text-4xl sm:text-5xl">
            RTO performance <br className="sm:hidden" />
            <span className="text-flame">at a glance.</span>
          </h1>
        </motion.div>
        <div className="flex items-center gap-2">
          <button className="btn-ghost !py-2.5 !px-4 text-sm">
            <Filter className="w-4 h-4" /> Filters
          </button>
          <button className="btn-secondary !py-2.5 !px-4 text-sm">
            Export report
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPI
          icon={Package}
          label="Total orders shipped"
          value="14,200"
          delta="+8.4%"
          deltaUp
        />
        <KPI
          icon={AlertOctagon}
          label="High-risk orders"
          value="2,698"
          sub="19% of total"
          delta="-3.2%"
          deltaUp={false}
          accent
        />
        <KPI
          icon={IndianRupee}
          label="Loss saved (est.)"
          value="₹1.78L"
          delta="+12.4%"
          deltaUp
        />
        <KPI
          icon={ShieldCheck}
          label="RTO rate"
          value="22.1%"
          sub="vs 28.4% last mo."
          delta="-6.3pts"
          deltaUp={false}
        />
      </div>

      {/* Main charts row */}
      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        {/* Saved chart */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="font-display font-bold text-lg">Estimated loss saved</div>
              <div className="text-sm text-ink/55">Cumulative ₹ saved by intercepting risky orders</div>
            </div>
            <div className="text-right">
              <div className="font-display font-black text-2xl text-flame">₹10.43L</div>
              <div className="text-xs text-ink/50">YTD</div>
            </div>
          </div>
          <div className="h-72 mt-4 -ml-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="savedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF5A1F" stopOpacity={0.4}/>
                    <stop offset="100%" stopColor="#FF5A1F" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#0A0A0A0A" vertical={false}/>
                <XAxis dataKey="month" stroke="#0A0A0A60" fontSize={12} axisLine={false} tickLine={false} />
                <YAxis stroke="#0A0A0A60" fontSize={12} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
                <Tooltip
                  contentStyle={{ background: '#0A0A0A', border: 'none', borderRadius: 12, color: 'white' }}
                  formatter={(v) => [`₹${Number(v).toLocaleString('en-IN')}`, 'Saved']}
                />
                <Area type="monotone" dataKey="saved" stroke="#FF5A1F" strokeWidth={3} fill="url(#savedGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment split */}
        <div className="card p-6">
          <div className="font-display font-bold text-lg">COD vs Prepaid</div>
          <div className="text-sm text-ink/55 mb-4">This month's split</div>

          <div className="h-52 -mx-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={paymentSplit} dataKey="value" innerRadius={55} outerRadius={85} paddingAngle={3} stroke="none">
                  {paymentSplit.map((e, i) => (
                    <Cell key={i} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: '#0A0A0A', border: 'none', borderRadius: 12, color: 'white' }}
                  formatter={(v) => [`${Number(v).toLocaleString('en-IN')} orders`, '']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 space-y-2.5">
            {paymentSplit.map((p) => {
              const total = paymentSplit.reduce((a, b) => a + b.value, 0)
              const pct = ((p.value / total) * 100).toFixed(0)
              return (
                <div key={p.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
                    <span className="text-sm text-ink/75">{p.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-mono text-ink/60">{p.value.toLocaleString('en-IN')}</span>
                    <span className="text-sm font-bold w-8 text-right">{pct}%</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Lower row */}
      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        {/* Tier breakdown */}
        <div className="card p-6">
          <div className="font-display font-bold text-lg mb-1">RTO rate by city tier</div>
          <div className="text-sm text-ink/55 mb-5">Tier 3 is 2.3× riskier than Tier 1</div>

          <div className="space-y-4">
            {tierData.map((t) => (
              <div key={t.tier}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-semibold text-ink">{t.tier}</span>
                  <span className="font-mono text-sm font-bold text-ink">{t.rtoRate}%</span>
                </div>
                <div className="h-2.5 bg-bone-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${t.rtoRate * 2}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full"
                    style={{ background: t.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-bone-100 rounded-xl text-sm text-ink/70">
            <span className="font-semibold text-ink">Insight:</span> Adding mandatory prepaid for Tier 3 cities above ₹2,500 would cut RTO by an estimated 14%.
          </div>
        </div>

        {/* Top risky cities */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-display font-bold text-lg">Highest-risk cities</div>
              <div className="text-sm text-ink/55">By avg. risk score this month</div>
            </div>
          </div>
          <div className="h-64 -ml-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topCities} layout="vertical">
                <CartesianGrid stroke="#0A0A0A0A" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} stroke="#0A0A0A60" fontSize={12} axisLine={false} tickLine={false} />
                <YAxis dataKey="city" type="category" stroke="#0A0A0A60" fontSize={12} axisLine={false} tickLine={false} width={80} />
                <Tooltip
                  contentStyle={{ background: '#0A0A0A', border: 'none', borderRadius: 12, color: 'white' }}
                  formatter={(v, n, p) => [`Risk score: ${v}`, p?.payload?.city]}
                  cursor={{ fill: '#0A0A0A08' }}
                />
                <Bar dataKey="risk" radius={[0, 8, 8, 0]}>
                  {topCities.map((c, i) => (
                    <Cell key={i} fill={c.risk >= 60 ? '#DC2626' : c.risk >= 40 ? '#D97706' : '#22C55E'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent orders table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-5 flex items-center justify-between border-b border-ink/[0.06]">
          <div>
            <div className="font-display font-bold text-lg">Recent scored orders</div>
            <div className="text-sm text-ink/55">Live from your fulfillment pipeline</div>
          </div>
          <button className="text-sm font-semibold text-flame inline-flex items-center gap-1 hover:gap-2 transition-all">
            View all <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-bone-100 text-left text-xs uppercase tracking-wider text-ink/55">
                <th className="px-6 py-3 font-semibold">Order ID</th>
                <th className="px-6 py-3 font-semibold">City</th>
                <th className="px-6 py-3 font-semibold">Value</th>
                <th className="px-6 py-3 font-semibold">Payment</th>
                <th className="px-6 py-3 font-semibold">Score</th>
                <th className="px-6 py-3 font-semibold">Risk</th>
                <th className="px-6 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o, i) => (
                <motion.tr
                  key={o.id}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="border-t border-ink/[0.05] hover:bg-bone-100/60"
                >
                  <td className="px-6 py-3.5 font-mono text-xs">{o.id}</td>
                  <td className="px-6 py-3.5">{o.city}</td>
                  <td className="px-6 py-3.5 font-mono">₹{o.value.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-3.5">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${o.type === 'COD' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                      {o.type}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 font-mono font-bold">{o.score}</td>
                  <td className="px-6 py-3.5">
                    <RiskPill level={o.level} />
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <button className="text-xs font-semibold text-ink/60 hover:text-flame">
                      {o.level === 'High' ? 'Hold' : o.level === 'Medium' ? 'Verify' : 'Ship'} →
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function KPI({ icon: Icon, label, value, sub, delta, deltaUp, accent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`card p-5 hover:shadow-card-hover transition-shadow ${accent ? 'bg-ink text-white' : ''}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${accent ? 'bg-flame text-white' : 'bg-bone-100 text-ink'}`}>
          <Icon className="w-4.5 h-4.5" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold ${
          accent ? 'text-white/80' : (deltaUp ? 'text-green-600' : 'text-green-600')
        }`}>
          {deltaUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {delta}
        </div>
      </div>
      <div className={`text-xs font-semibold uppercase tracking-wider ${accent ? 'text-white/55' : 'text-ink/55'}`}>{label}</div>
      <div className={`font-display font-black text-3xl mt-1 ${accent ? 'text-white' : 'text-ink'}`}>{value}</div>
      {sub && <div className={`text-xs mt-1 ${accent ? 'text-white/55' : 'text-ink/55'}`}>{sub}</div>}
    </motion.div>
  )
}

function RiskPill({ level }) {
  const styles = {
    Low: 'bg-green-100 text-green-700',
    Medium: 'bg-yellow-100 text-yellow-800',
    High: 'bg-red-100 text-red-700',
  }
  return (
    <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${styles[level]}`}>
      {level}
    </span>
  )
}
