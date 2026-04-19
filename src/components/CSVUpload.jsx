import { useState, useRef } from 'react'
import Papa from 'papaparse'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, FileSpreadsheet, X, Download, AlertCircle } from 'lucide-react'
import { scoreOrder } from '../utils/riskScoring'

const SAMPLE_CSV = `firstName,phone,address,pincode,city,state,country,orderValue,paymentType,customerType
Rohan,9876543210,14 MG Road,226001,Lucknow,Uttar Pradesh,India,3499,COD,New
Priya,9988776655,B-203 Sunshine Apts,400001,Mumbai,Maharashtra,India,1299,Prepaid,Returning
Aman,12345,Some street,800001,Patna,Bihar,India,4500,COD,New
Sneha,9123456789,55 Park Lane,560001,Bangalore,Karnataka,India,899,COD,Returning
Vikas,9000111222,Plot 23 Sector 9,302001,Jaipur,Rajasthan,India,2799,COD,New
Neha,9876512345,Flat 12 Green Park,110001,Delhi,Delhi,India,5499,Prepaid,Returning
Karan,9111222333,House 88 New Colony,244001,Moradabad,Uttar Pradesh,India,1899,COD,New
Anita,9888777666,17 Lakeview,411001,Pune,Maharashtra,India,2199,COD,Returning`

export default function CSVUpload({ onResults }) {
  const [rows, setRows] = useState([])
  const [error, setError] = useState('')
  const [filename, setFilename] = useState('')
  const inputRef = useRef(null)

  const handleFile = (file) => {
    if (!file) return
    setError('')
    setFilename(file.name)

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (h) => h.trim(),
      complete: (results) => {
        if (!results.data?.length) {
          setError('No rows found in CSV.')
          return
        }
        const scored = results.data.map((r, i) => {
          const order = {
            firstName: r.firstName || r['First Name'] || '',
            phone: r.phone || r['Phone Number'] || '',
            address: r.address || r['Full Address'] || '',
            pincode: r.pincode || r['Pincode'] || '',
            city: r.city || r['City'] || '',
            state: r.state || r['State'] || '',
            country: r.country || r['Country'] || 'India',
            orderValue: Number(r.orderValue || r['Order Value'] || 0),
            paymentType: r.paymentType || r['Payment Type'] || 'COD',
            customerType: r.customerType || r['Customer Type'] || 'New',
          }
          const result = scoreOrder(order)
          return { id: i + 1, order, result }
        })
        setRows(scored)
        onResults?.(scored)
      },
      error: (e) => setError(e.message),
    })
  }

  const downloadSample = () => {
    const blob = new Blob([SAMPLE_CSV], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'rto-fixer-sample.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const reset = () => {
    setRows([])
    setFilename('')
    setError('')
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div>
      {!rows.length ? (
        <div
          className="border-2 border-dashed border-ink/15 hover:border-flame transition-colors rounded-2xl p-8 sm:p-12 text-center bg-bone-100/50"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            handleFile(e.dataTransfer.files?.[0])
          }}
        >
          <div className="w-14 h-14 rounded-2xl bg-white border border-ink/10 mx-auto mb-4 flex items-center justify-center">
            <Upload className="w-6 h-6 text-ink/60" />
          </div>
          <h3 className="font-display font-bold text-xl text-ink mb-2">Upload your order CSV</h3>
          <p className="text-sm text-ink/60 max-w-sm mx-auto mb-5">
            Drop a CSV here or browse. We'll score every row and highlight high-risk orders.
          </p>
          <input
            ref={inputRef}
            type="file"
            accept=".csv"
            className="hidden"
            id="csv-upload"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <label htmlFor="csv-upload" className="btn-primary cursor-pointer">
              <FileSpreadsheet className="w-4 h-4" /> Choose CSV file
            </label>
            <button onClick={downloadSample} className="btn-ghost">
              <Download className="w-4 h-4" /> Download sample
            </button>
          </div>
          {error && (
            <div className="mt-5 inline-flex items-center gap-2 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
              <AlertCircle className="w-4 h-4" /> {error}
            </div>
          )}
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-flame/10 flex items-center justify-center">
                <FileSpreadsheet className="w-5 h-5 text-flame" />
              </div>
              <div>
                <div className="font-semibold text-ink">{filename}</div>
                <div className="text-xs text-ink/60">{rows.length} orders scored</div>
              </div>
            </div>
            <button onClick={reset} className="text-sm font-semibold text-ink/60 hover:text-ink flex items-center gap-1.5">
              <X className="w-4 h-4" /> Clear
            </button>
          </div>

          <SummaryStrip rows={rows} />

          <div className="card overflow-hidden mt-5">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-bone-100 text-left text-xs uppercase tracking-wider text-ink/60">
                    <th className="px-4 py-3 font-semibold">#</th>
                    <th className="px-4 py-3 font-semibold">Customer</th>
                    <th className="px-4 py-3 font-semibold">City</th>
                    <th className="px-4 py-3 font-semibold">Value</th>
                    <th className="px-4 py-3 font-semibold">Payment</th>
                    <th className="px-4 py-3 font-semibold">Score</th>
                    <th className="px-4 py-3 font-semibold">Risk</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {rows.map((row, i) => (
                      <motion.tr
                        key={row.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03 }}
                        className="border-t border-ink/[0.05] hover:bg-bone-100/60"
                      >
                        <td className="px-4 py-3.5 font-mono text-xs text-ink/50">{row.id}</td>
                        <td className="px-4 py-3.5 font-semibold text-ink">{row.order.firstName || '—'}</td>
                        <td className="px-4 py-3.5 text-ink/75">{row.order.city || '—'}</td>
                        <td className="px-4 py-3.5 font-mono text-ink/75">₹{Number(row.order.orderValue).toLocaleString('en-IN')}</td>
                        <td className="px-4 py-3.5">
                          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                            row.order.paymentType === 'COD'
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}>
                            {row.order.paymentType}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 font-mono font-bold">{row.result.score}</td>
                        <td className="px-4 py-3.5">
                          <RiskPill level={row.result.level} />
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function SummaryStrip({ rows }) {
  const high = rows.filter(r => r.result.level === 'High').length
  const med = rows.filter(r => r.result.level === 'Medium').length
  const low = rows.filter(r => r.result.level === 'Low').length
  const cod = rows.filter(r => r.order.paymentType === 'COD').length

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <Stat label="High Risk" value={high} accent="#DC2626" />
      <Stat label="Medium Risk" value={med} accent="#D97706" />
      <Stat label="Low Risk" value={low} accent="#16A34A" />
      <Stat label="COD orders" value={cod} accent="#FF5A1F" />
    </div>
  )
}

function Stat({ label, value, accent }) {
  return (
    <div className="bg-white border border-ink/[0.06] rounded-xl px-4 py-3">
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent }} />
        <div className="text-xs font-semibold uppercase tracking-wider text-ink/55">{label}</div>
      </div>
      <div className="font-display font-extrabold text-2xl text-ink mt-1">{value}</div>
    </div>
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
