import { Link } from 'react-router-dom'
import { Zap, ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-ink text-white overflow-hidden mt-24">
      <div className="absolute inset-0 grid-bg opacity-[0.04]" />

      <div className="relative container-x pt-20 pb-10">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 rounded-xl bg-flame flex items-center justify-center">
                <Zap className="w-4.5 h-4.5 text-ink" strokeWidth={2.5} fill="currentColor" />
              </div>
              <div className="font-display font-extrabold text-lg">RTO Fixer</div>
            </div>
            <h2 className="display-h2 text-3xl md:text-4xl mb-6 max-w-md">
              Stop bleeding money on
              <span className="text-flame"> failed deliveries.</span>
            </h2>
            <Link to="/checker" className="inline-flex items-center gap-2 text-flame font-semibold hover:gap-3 transition-all">
              Try the checker <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-4">Product</div>
              <ul className="space-y-3 text-sm">
                <li><Link to="/checker" className="hover:text-flame transition-colors">RTO Checker</Link></li>
                <li><Link to="/dashboard" className="hover:text-flame transition-colors">Dashboard</Link></li>
                <li><Link to="/insights" className="hover:text-flame transition-colors">Insights</Link></li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-4">Company</div>
              <ul className="space-y-3 text-sm">
                <li><Link to="/about" className="hover:text-flame transition-colors">About</Link></li>
                <li><a href="#" className="hover:text-flame transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-flame transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-4">Resources</div>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-flame transition-colors">Docs</a></li>
                <li><a href="#" className="hover:text-flame transition-colors">API</a></li>
                <li><a href="#" className="hover:text-flame transition-colors">Support</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-white/50">
          <div>© {new Date().getFullYear()} RTO Fixer. Built for Indian D2C brands.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
