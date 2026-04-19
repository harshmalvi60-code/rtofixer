import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Loader2 } from 'lucide-react'

const initial = {
  firstName: '',
  phone: '',
  address: '',
  pincode: '',
  city: '',
  state: '',
  country: 'India',
  orderValue: '',
  paymentType: 'COD',
  customerType: 'New',
}

const sample = {
  firstName: 'Rohan',
  phone: '9876543210',
  address: '14, MG Road, Near Hanuman Mandir',
  pincode: '226001',
  city: 'Lucknow',
  state: 'Uttar Pradesh',
  country: 'India',
  orderValue: '3499',
  paymentType: 'COD',
  customerType: 'New',
}

export default function RTOCheckerForm({ onSubmit, compact = false }) {
  const [data, setData] = useState(initial)
  const [loading, setLoading] = useState(false)

  const update = (k) => (e) => setData(d => ({ ...d, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate a tiny processing delay for realism
    setTimeout(() => {
      onSubmit({
        ...data,
        orderValue: Number(data.orderValue) || 0,
      })
      setLoading(false)
    }, 450)
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
        <Field label="First Name" required>
          <input className="input-field" value={data.firstName} onChange={update('firstName')} placeholder="Rohan" required />
        </Field>
        <Field label="Phone Number" required>
          <input className="input-field" value={data.phone} onChange={update('phone')} placeholder="9876543210" required />
        </Field>
        <Field label="Order Value (₹)" required>
          <input type="number" className="input-field" value={data.orderValue} onChange={update('orderValue')} placeholder="1499" required />
        </Field>
      </div>

      <Field label="Full Address" required>
        <input className="input-field" value={data.address} onChange={update('address')} placeholder="House no., street, landmark" required />
      </Field>

      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
        <Field label="Pincode" required>
          <input className="input-field" value={data.pincode} onChange={update('pincode')} placeholder="110001" required />
        </Field>
        <Field label="City" required>
          <input className="input-field" value={data.city} onChange={update('city')} placeholder="Mumbai" required />
        </Field>
        <Field label="State" required>
          <input className="input-field" value={data.state} onChange={update('state')} placeholder="Maharashtra" required />
        </Field>
        <Field label="Country">
          <input className="input-field" value={data.country} onChange={update('country')} />
        </Field>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Payment Type">
          <Segmented
            value={data.paymentType}
            onChange={(v) => setData(d => ({ ...d, paymentType: v }))}
            options={['COD', 'Prepaid']}
          />
        </Field>
        <Field label="Customer Type">
          <Segmented
            value={data.customerType}
            onChange={(v) => setData(d => ({ ...d, customerType: v }))}
            options={['New', 'Returning']}
          />
        </Field>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => setData(sample)}
          className="text-sm font-semibold text-ink/60 hover:text-flame transition-colors text-left"
        >
          ↪ Try with sample order
        </button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="btn-primary"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Scoring order…
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" /> Predict RTO risk
            </>
          )}
        </motion.button>
      </div>
    </form>
  )
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="label">
        {label} {required && <span className="text-flame">*</span>}
      </span>
      {children}
    </label>
  )
}

function Segmented({ value, onChange, options }) {
  return (
    <div className="inline-flex w-full p-1 bg-bone-100 border border-ink/10 rounded-xl">
      {options.map(opt => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={`flex-1 px-4 py-2.5 text-sm font-semibold rounded-lg transition-all ${
            value === opt
              ? 'bg-white text-ink shadow-sm'
              : 'text-ink/55 hover:text-ink'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}
