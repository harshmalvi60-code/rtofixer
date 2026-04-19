import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Checker from './pages/Checker'
import Dashboard from './pages/Dashboard'
import Insights from './pages/Insights'
import About from './pages/About'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-bone">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/checker" element={<Checker />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

function NotFound() {
  return (
    <div className="container-x py-32 text-center">
      <div className="font-mono text-sm text-flame mb-4">404 · Page not found</div>
      <h1 className="display-h1 text-5xl sm:text-7xl mb-6">
        That route <span className="text-flame">doesn't exist.</span>
      </h1>
      <p className="text-ink/60 max-w-md mx-auto mb-8">
        The page you're looking for isn't here. Head back home and try again.
      </p>
      <a href="/" className="btn-primary">← Back to home</a>
    </div>
  )
}
