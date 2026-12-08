import { useState } from 'react'
import {
  Menu,
  X,
  Leaf,
  Home,
  LayoutDashboard,
  ScanBarcode,
  UtensilsCrossed,
  FlaskConical,
  ShoppingCart,
  Info,
  Sparkles
} from 'lucide-react'

export default function Navbar({ currentPage, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'scanner', label: 'Food Scanner', icon: ScanBarcode },
    { id: 'mealplan', label: 'Meal Planner', icon: UtensilsCrossed },
    { id: 'analyzer', label: 'Analyzer', icon: FlaskConical },
    { id: 'shopping', label: 'Shopping List', icon: ShoppingCart },
    { id: 'about', label: 'About', icon: Info }
  ]

  const handleNavClick = (pageId) => {
    onNavigate(pageId)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_2px_16px_-4px_rgba(15,23,42,0.06)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-[72px]">
          {/* Brand Logo */}
          <button
            type="button"
            className="flex items-center gap-2.5 cursor-pointer group focus:outline-none"
            onClick={() => handleNavClick('home')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#16A765] to-[#0E8A52] text-white flex items-center justify-center shadow-green-glow group-hover:scale-105 transition-transform duration-200">
              <Leaf size={21} strokeWidth={2.4} />
            </div>
            <div className="text-left">
              <span className="text-xl font-extrabold tracking-tight text-slate-900 font-display block leading-none">
                Fit<span className="text-[#16A765]">Fuel</span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                Nutrition AI
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3.5 py-2 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-[#ECFDF5] text-[#16A765] shadow-sm ring-1 ring-[#16A765]/20'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-[#16A765]' : 'text-slate-400'} />
                  {item.label}
                </button>
              )
            })}
          </nav>

          {/* Desktop Quick CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleNavClick('mealplan')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-[#FF8A24] hover:bg-[#EA7510] shadow-orange-glow transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <Sparkles size={15} />
              Plan Meals
            </button>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-slate-100 pt-3 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center gap-3 cursor-pointer ${
                    isActive
                      ? 'bg-[#ECFDF5] text-[#16A765] border border-[#16A765]/25'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon size={17} className={isActive ? 'text-[#16A765]' : 'text-slate-400'} />
                  {item.label}
                </button>
              )
            })}
            <button
              type="button"
              onClick={() => handleNavClick('mealplan')}
              className="w-full mt-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white bg-[#FF8A24] hover:bg-[#EA7510] flex items-center justify-center gap-2"
            >
              <Sparkles size={16} />
              Generate AI Meal Plan
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
