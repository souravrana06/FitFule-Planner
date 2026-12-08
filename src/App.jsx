import { useState } from 'react'
import { Leaf, Heart } from 'lucide-react'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import BarcodeScanner from './pages/BarcodeScanner'
import MealPlanGenerator from './pages/MealPlanGenerator'
import ProductAnalyzer from './pages/ProductAnalyzer'
import ShoppingList from './pages/ShoppingList'
import About from './pages/About'
import './App.css'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [mealPlanPreset, setMealPlanPreset] = useState(null)
  const [analyzerPreset, setAnalyzerPreset] = useState('')

  const handleNavigate = (page, payload = null) => {
    if (page === 'mealplan' && payload) {
      setMealPlanPreset(payload)
    }
    if (page === 'analyzer' && typeof payload === 'string') {
      setAnalyzerPreset(payload)
    }
    setCurrentPage(page)
  }

  const pages = {
    home: <LandingPage onNavigate={handleNavigate} />,
    dashboard: <Dashboard onNavigate={handleNavigate} />,
    scanner: <BarcodeScanner onNavigate={handleNavigate} />,
    mealplan: <MealPlanGenerator preset={mealPlanPreset} onNavigate={handleNavigate} />,
    analyzer: <ProductAnalyzer presetIngredients={analyzerPreset} />,
    shopping: <ShoppingList onNavigate={handleNavigate} />,
    about: <About onNavigate={handleNavigate} />
  }

  return (
    <div className="min-h-screen bg-[#F7F9FB] text-slate-900 selection:bg-[#16A765]/20 selection:text-[#128C54] flex flex-col">
      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => handleNavigate(page)}
      />

      <main className="flex-1 page-transition">
        {pages[currentPage] || pages.home}
      </main>

      <footer className="border-t border-slate-200 bg-white py-10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#ECFDF5] text-[#16A765] flex items-center justify-center border border-[#16A765]/20">
              <Leaf size={17} />
            </div>
            <span className="font-bold text-slate-900 font-display">
              Fit<span className="text-[#16A765]">Fuel</span> Planner
            </span>
          </div>

          <p className="text-sm text-slate-600 flex items-center gap-1.5 text-center">
            © 2026 FitFuel Planner. Crafted with <Heart size={14} className="text-[#FF8A24] fill-[#FF8A24]" /> for healthier everyday eating.
          </p>

          <p className="text-xs text-slate-500 font-medium">
            Powered by Open Food Facts API & Google Gemini AI
          </p>
        </div>
      </footer>
    </div>
  )
}
