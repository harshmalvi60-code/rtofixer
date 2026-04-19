import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileEdit, Upload, ArrowRight } from 'lucide-react'
import RTOCheckerForm from '../components/RTOCheckerForm'
import RiskResultCard from '../components/RiskResultCard'
import CSVUpload from '../components/CSVUpload'
import { scoreOrder } from '../utils/riskScoring'

export default function Checker() {
  const [mode, setMode] = useState('manual')
  const [result, setResult] = useState(null)
  const [order, setOrder] = useState(null)

  const handleSubmit = (data) => {
    setOrder(data)
    setResult(scoreOrder(data))
  }

  return (
    <div className="container-x py-10 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-3xl"
      >
        <div className="eyebrow mb-4"><span className="w-6 h-px bg-flame" /> RTO Checker</div>
        <h1 className="display-h1 text-4xl sm:text-5xl lg:text-6xl">
          Score orders <span className="text-flame">before they ship.</span>
        </h1>
        <p className="mt-5 text-ink/65 text-lg max-w-xl">
          Run one order or upload your full CSV. Every order gets a 0–100 risk score, recommended actions, and full breakdown.
        </p>
      </motion.div>

      {/* Mode toggle */}
      <div className="mt-10 inline-flex bg-white border border-ink/[0.08] rounded-full p-1.5 shadow-sm">
        <button
          onClick={() => setMode('manual')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
            mode === 'manual' ? 'bg-ink text-white' : 'text-ink/60 hover:text-ink'
          }`}
        >
          <FileEdit className="w-4 h-4" /> Manual entry
        </button>
        <button
          onClick={() => setMode('csv')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
            mode === 'csv' ? 'bg-ink text-white' : 'text-ink/60 hover:text-ink'
          }`}
        >
          <Upload className="w-4 h-4" /> CSV upload
        </button>
      </div>

      <div className="mt-8">
        <AnimatePresence mode="wait">
          {mode === 'manual' ? (
            <motion.div
              key="manual"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid lg:grid-cols-5 gap-6"
            >
              <div className="lg:col-span-3 card p-6 sm:p-8">
                <h2 className="font-display font-bold text-xl mb-1">Order details</h2>
                <p className="text-sm text-ink/60 mb-6">Fill the order info and we'll score the RTO risk in real time.</p>
                <RTOCheckerForm onSubmit={handleSubmit} />
              </div>

              <div className="lg:col-span-2">
                {result ? (
                  <RiskResultCard result={result} order={order} />
                ) : (
                  <EmptyState />
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="csv"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="card p-6 sm:p-8">
                <h2 className="font-display font-bold text-xl mb-1">Bulk score from CSV</h2>
                <p className="text-sm text-ink/60 mb-6">
                  Upload your order export. Required columns: <span className="font-mono text-ink/80">firstName, phone, address, pincode, city, state, country, orderValue, paymentType, customerType</span>.
                </p>
                <CSVUpload />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="card p-8 text-center h-full flex flex-col items-center justify-center min-h-[400px] border-dashed">
      <div className="w-14 h-14 rounded-2xl bg-bone-100 flex items-center justify-center mb-4">
        <ArrowRight className="w-6 h-6 text-ink/40" />
      </div>
      <h3 className="font-display font-bold text-lg text-ink">Awaiting order details</h3>
      <p className="text-sm text-ink/55 max-w-xs mt-2">
        Fill the form on the left to see the risk score, breakdown, and recommended actions appear here.
      </p>
    </div>
  )
}
