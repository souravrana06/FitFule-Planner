import { useState, useEffect } from 'react'
import axios from 'axios'
import {
  AlertCircle,
  AlertTriangle,
  FlaskConical,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  Leaf
} from 'lucide-react'
import { saveLastAnalysis } from '../utils/nutritionStore'

export default function ProductAnalyzer({ presetIngredients = '' }) {
  const [ingredients, setIngredients] = useState(presetIngredients || '')
  const [allergies, setAllergies] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (presetIngredients) {
      setIngredients(presetIngredients)
    }
  }, [presetIngredients])

  const handleAnalyze = async (e) => {
    e.preventDefault()

    if (!ingredients.trim()) {
      setError('Please enter at least one ingredient')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const ingredientsList = ingredients
        .split(',')
        .map((i) => i.trim())
        .filter((i) => i)
      const allergiesList = allergies
        .split(',')
        .map((a) => a.trim())
        .filter((a) => a)

      const API_URL = import.meta.env.VITE_API_URL || ''
      const response = await axios.post(`${API_URL}/api/ingredients/analyze`, {
        ingredients: ingredientsList,
        allergies: allergiesList
      })

      const resultData = response.data.data
      setAnalysis(resultData)
      saveLastAnalysis(resultData, ingredients)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to analyze ingredients')
    } finally {
      setLoading(false)
    }
  }

  const rating = Number(analysis?.healthRating) || 0
  const ratingPct = Math.max(0, Math.min(100, rating * 10))
  const radius = 44
  const circumference = 2 * Math.PI * radius
  const strokeOffset = circumference - (ratingPct / 100) * circumference

  const getScoreTheme = (val) => {
    if (val >= 7) return { color: '#16A765', text: 'text-[#16A765]', label: 'Clean & Healthy', badge: 'badge-success' }
    if (val >= 4) return { color: '#FF8A24', text: 'text-[#FF8A24]', label: 'Moderate Caution', badge: 'badge-warning' }
    return { color: '#E11D48', text: 'text-rose-600', label: 'Highly Processed', badge: 'badge-danger' }
  }

  const theme = getScoreTheme(rating)
  const allergenCount = analysis?.allergens?.length || 0
  const warningCount = analysis?.warnings?.length || 0
  const cleanRatio = Math.max(15, Math.min(100, ratingPct - warningCount * 8))

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="badge-success">Gemini AI Nutrition Analysis</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-display">
          Ingredient <span className="text-gradient-primary">Nutrition Analyzer</span>
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          Paste any product’s ingredient list to get a circular health score, allergen detection, safety warnings, and healthier ingredient swaps.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Input Form (4 cols) */}
        <div className="lg:col-span-4 card space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#16A765] flex items-center justify-center">
              <FlaskConical size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 font-display">Analyze Ingredients</h2>
              <p className="text-xs text-slate-500">Comma-separated food label text</p>
            </div>
          </div>

          <form onSubmit={handleAnalyze} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Ingredients List
              </label>
              <textarea
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                placeholder="e.g., whole wheat flour, sugar, palm oil, whey protein, soy lecithin, natural flavors"
                className="input-field h-36 text-sm resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Personal Allergies (Optional)
              </label>
              <input
                type="text"
                value={allergies}
                onChange={(e) => setAllergies(e.target.value)}
                placeholder="e.g., peanuts, dairy, gluten, soy"
                className="input-field text-sm"
              />
            </div>

            <button type="submit" disabled={loading} className="btn-orange w-full py-3.5 text-sm">
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing with AI...
                </>
              ) : (
                <>
                  <Sparkles size={17} />
                  Analyze Ingredients
                </>
              )}
            </button>
          </form>

          <button
            type="button"
            onClick={() =>
              setIngredients('whole oats, almonds, honey, palm oil, refined sugar, soy lecithin')
            }
            className="w-full text-xs font-semibold text-[#16A765] bg-[#ECFDF5] hover:bg-[#DCFCE7] border border-[#16A765]/20 py-2.5 px-3 rounded-xl transition cursor-pointer"
          >
            Try Sample Granola Ingredients
          </button>
        </div>

        {/* Right Analysis Results (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {loading && (
            <div className="card text-center py-16 flex flex-col items-center justify-center space-y-4">
              <div className="spinner" />
              <p className="text-slate-600 text-sm font-medium">
                Gemini AI is evaluating ingredients, additives, and allergens...
              </p>
            </div>
          )}

          {error && (
            <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl">
              <div className="flex gap-3 items-center">
                <AlertCircle className="text-rose-600 flex-shrink-0" size={20} />
                <p className="text-rose-700 text-sm font-semibold">{error}</p>
              </div>
            </div>
          )}

          {analysis && !loading && (
            <div className="space-y-6">
              {/* Circular Health Score + Summary */}
              <div className="grid sm:grid-cols-12 gap-5">
                <div className="sm:col-span-4 card flex flex-col items-center justify-center text-center p-6">
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-3">
                    Circular Health Score
                  </span>
                  <div className="relative w-28 h-28 flex items-center justify-center">
                    <svg width="112" height="112" className="-rotate-90">
                      <circle cx="56" cy="56" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="10" />
                      <circle
                        cx="56"
                        cy="56"
                        r={radius}
                        fill="none"
                        stroke={theme.color}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeOffset}
                        className="transition-all duration-700"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className={`text-3xl font-extrabold font-display leading-none ${theme.text}`}>
                        {analysis.healthRating}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">out of 10</span>
                    </div>
                  </div>
                  <span className={`${theme.badge} mt-3`}>{theme.label}</span>
                </div>

                <div className="sm:col-span-8 card flex flex-col justify-between space-y-5">
                  <div>
                    <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                      AI Nutritional Breakdown & Summary
                    </span>
                    <p className="text-slate-700 text-sm leading-relaxed mt-2">{analysis.summary}</p>
                  </div>

                  {/* Green & Orange Progress Charts */}
                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-700">Overall Nutritional Score</span>
                        <span className="text-[#16A765]">{ratingPct}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#16A765] rounded-full transition-all duration-700"
                          style={{ width: `${ratingPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-700">Clean Ingredient Index</span>
                        <span className="text-[#FF8A24]">{cleanRatio}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#FF8A24] rounded-full transition-all duration-700"
                          style={{ width: `${cleanRatio}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Allergen Detection & Warning Cards */}
              {(allergenCount > 0 || warningCount > 0) && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {allergenCount > 0 && (
                    <div className="bg-[#FFF4EB] border border-[#FF8A24]/35 p-5 rounded-2xl space-y-3">
                      <h3 className="text-sm font-extrabold text-[#EA7510] font-display uppercase tracking-wider flex items-center gap-2">
                        <AlertTriangle size={17} />
                        Allergen Detection
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {analysis.allergens.map((allergen, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-3 py-1.5 rounded-lg bg-white border border-[#FF8A24]/30 text-[#EA7510] font-bold"
                          >
                            {typeof allergen === 'string' ? allergen : JSON.stringify(allergen)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {warningCount > 0 && (
                    <div className="bg-rose-50 border border-rose-200 p-5 rounded-2xl space-y-3">
                      <h3 className="text-sm font-extrabold text-rose-700 font-display uppercase tracking-wider flex items-center gap-2">
                        <ShieldAlert size={17} />
                        Health Warnings
                      </h3>
                      <ul className="space-y-1.5 text-xs text-rose-700 font-medium">
                        {analysis.warnings.map((warn, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1 w-1.5 h-1.5 rounded-full bg-rose-500 flex-shrink-0" />
                            <span>{typeof warn === 'string' ? warn : JSON.stringify(warn)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {allergenCount === 0 && warningCount === 0 && (
                <div className="bg-[#ECFDF5] border border-[#16A765]/25 p-4 rounded-2xl flex items-center gap-3">
                  <CheckCircle2 className="text-[#16A765] flex-shrink-0" size={20} />
                  <p className="text-xs sm:text-sm font-semibold text-[#128C54]">
                    No major allergens or critical additive warnings detected for your profile.
                  </p>
                </div>
              )}

              {/* Healthier Alternatives */}
              {analysis.alternatives && analysis.alternatives.length > 0 && (
                <div className="card space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-900 font-display flex items-center gap-2">
                      <Leaf size={18} className="text-[#16A765]" />
                      Healthier Ingredient Alternatives
                    </h3>
                    <span className="badge-success">{analysis.alternatives.length} Swaps</span>
                  </div>

                  <div className="grid gap-3">
                    {analysis.alternatives.map((alt, idx) => (
                      <div
                        key={idx}
                        className="bg-[#F7F9FB] border border-slate-200 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <p className="text-[10px] text-[#FF8A24] uppercase tracking-wider font-bold">
                            Limit / Replace
                          </p>
                          <p className="text-sm font-bold text-slate-800">{alt.current}</p>
                        </div>

                        <div className="hidden sm:flex w-8 h-8 rounded-full bg-white border border-slate-200 items-center justify-center text-[#16A765]">
                          <ArrowRight size={15} />
                        </div>

                        <div className="space-y-1 sm:text-right">
                          <p className="text-[10px] text-[#16A765] uppercase tracking-wider font-bold">
                            Healthier Swap
                          </p>
                          <p className="text-sm font-bold text-[#128C54]">{alt.replacement}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {!loading && !error && !analysis && (
            <div className="card text-center py-20 border-dashed border-2 border-slate-200 bg-white flex flex-col items-center justify-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#ECFDF5] text-[#16A765] flex items-center justify-center">
                <FlaskConical size={26} />
              </div>
              <p className="text-slate-800 font-bold text-base font-display">Ready for Nutrition Analysis</p>
              <p className="text-xs text-slate-500 max-w-sm">
                Enter or paste an ingredient list on the left panel to view circular health scores, allergen alerts, and healthier alternatives.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
