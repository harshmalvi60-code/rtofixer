import { NavLink, Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Menu, X, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { to: '/', label: 'Home' },
  { to: '/checker', label: 'RTO Checker' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/insights', label: 'Insights' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-bone/85 backdrop-blur-xl border-b border-ink/[0.06]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container-x flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 rounded-xl bg-ink flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-flame/30 to-transparent" />
            <Zap className="relative w-4.5 h-4.5 text-flame" strokeWidth={2.5} fill="currentColor" />
          </div>
          <div className="leading-none">
            <div className="font-display font-extrabold text-lg tracking-tight">RTO Fixer</div>
            <div className="text-[10px] font-mono text-ink/50 tracking-wider uppercase mt-0.5">v1.0 · India</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 bg-white/60 border border-ink/[0.06] rounded-full p-1">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `px-4 py-1.5 text-sm font-semibold rounded-full transition-all ${
                  isActive
                    ? 'bg-ink text-white'
                    : 'text-ink/70 hover:text-ink hover:bg-bone-100'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link to="/checker" className="btn-primary !py-2.5 !px-5 text-sm">
            Check an order
          </Link>
        </div>

        <button
          className="lg:hidden w-10 h-10 rounded-full border border-ink/15 flex items-center justify-center"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-ink/[0.06] bg-bone/95 backdrop-blur-xl"
          >
            <div className="container-x py-4 flex flex-col gap-1">
              {links.map(l => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl font-semibold ${
                      isActive ? 'bg-ink text-white' : 'text-ink hover:bg-bone-100'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link to="/checker" className="btn-primary mt-2 w-full">
                Check an order
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
