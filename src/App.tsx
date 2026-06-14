import { Route, Routes, Link, useLocation } from 'react-router-dom'
import { PieChart, Globe, ScrollText, Info } from 'lucide-react'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Analysis from './pages/Analysis'
import About from './pages/About'

const NAV = [
  { to: '/', label: 'Dashboard', icon: PieChart },
  { to: '/projects', label: 'Projects', icon: Globe },
  { to: '/analysis', label: 'Analysis', icon: ScrollText },
  { to: '/about', label: 'About', icon: Info },
]

export default function App() {
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen bg-zinc-950 text-stone-200 font-sans">

      {/* Header */}
      <header className="border-b border-stone-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <span className="text-lg font-bold tracking-tight text-red-400">WB-India</span>
              <span className="hidden sm:inline text-xs text-stone-500 font-mono">Critical Review</span>
            </Link>
            <nav className="flex gap-1">
              {NAV.map(item => {
                const active = pathname === item.to
                const Icon = item.icon
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                      active
                        ? 'bg-red-900/20 text-red-400'
                        : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-800 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center text-xs text-stone-600">
          <p>
            Data from World Bank APIs. Analysis from a Marxist perspective.
            Built by CashlessConsumer.
          </p>
        </div>
      </footer>

    </div>
  )
}
