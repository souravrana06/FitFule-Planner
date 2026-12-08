import { useState, useEffect, useMemo } from 'react'
import axios from 'axios'
import {
  UtensilsCrossed,
  AlertCircle,
  Download,
  ShoppingCart,
  Sparkles,
  Flame,
  Calendar,
  Sunrise,
  Sun,
  Moon,
  Cookie,
  Lightbulb,
  CheckCircle2
} from 'lucide-react'
import { saveLastMealPlan } from '../utils/nutritionStore'

export default function MealPlanGenerator({ preset = null, onNavigate }) {
  const [formData, setFormData] = useState({
    dietary_preferences: 'balanced',
    health_goals: preset?.health_goals || 'lose weight',
    days: 7,
    calories: preset?.calories || 2000
  })
  const [mealPlan, setMealPlan] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [cuisine, setCuisine] = useState('Indian')
  const [loadingText, setLoadingText] = useState('')
  const [selectedDayFilter, setSelectedDayFilter] = useState('all')
  const [addedNotice, setAddedNotice] = useState('')

  useEffect(() => {
    if (preset) {
      setFormData((prev) => ({
        ...prev,
        calories: preset.calories ? Math.min(4000, Math.max(1200, Math.round(preset.calories / 100) * 100)) : prev.calories,
        health_goals: preset.health_goals || prev.health_goals
      }))
    }
  }, [preset])

  const dietaryOptions = [
    'balanced', 'vegetarian', 'vegan', 'keto',
    'gluten-free', 'dairy-free', 'paleo', 'low-carb'
  ]

  const healthGoalsOptions = [
    'lose weight', 'gain muscle', 'maintain health',
    'increase energy', 'improve digestion', 'better metabolism'
  ]

  // Macro distribution based on chosen target calories & dietary preference
  const macroTargets = useMemo(() => {
    const kcal = formData.calories || 2000
    let pRatio = 0.28
    let fRatio = 0.27
    let cRatio = 0.45

    if (formData.dietary_preferences === 'keto' || formData.dietary_preferences === 'low-carb') {
      pRatio = 0.30
      fRatio = 0.55
      cRatio = 0.15
    } else if (formData.health_goals === 'gain muscle') {
      pRatio = 0.32
      fRatio = 0.25
      cRatio = 0.43
    }

    return {
      protein: { grams: Math.round((kcal * pRatio) / 4), pct: Math.round(pRatio * 100) },
      carbs: { grams: Math.round((kcal * cRatio) / 4), pct: Math.round(cRatio * 100) },
      fats: { grams: Math.round((kcal * fRatio) / 9), pct: Math.round(fRatio * 100) }
    }
  }, [formData.calories, formData.dietary_preferences, formData.health_goals])

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setError(null)
    setAddedNotice('')
    setLoadingText('Analyzing your dietary goals & calorie targets...')

    const timeout1 = setTimeout(() => {
      setLoadingText('Crafting balanced day-by-day meals with Gemini AI...')
    }, 2000)

    const timeout2 = setTimeout(() => {
      setLoadingText('Organizing nutrition tips & smart shopping list...')
    }, 4000)

    try {
      const API_URL = import.meta.env.VITE_API_URL || ''
      const response = await axios.post(`${API_URL}/api/mealplan/generate`, {
        ...formData,
        cuisine
      })

      const planData = response.data.data
      setMealPlan(planData)
      setSelectedDayFilter('all')
      saveLastMealPlan(planData, { ...formData, cuisine })
    } catch (err) {
      console.error('Meal Plan Error:', err)
      setError(
        err.response?.data?.error ||
        err.message ||
        'Failed to generate meal plan'
      )
    } finally {
      clearTimeout(timeout1)
      clearTimeout(timeout2)
      setLoading(false)
      setLoadingText('')
    }
  }

  const addToShoppingList = () => {
    if (!mealPlan?.shoppingList || mealPlan.shoppingList.length === 0) {
      alert('No shopping list items available to add.')
      return
    }

    try {
      const existingItems = JSON.parse(localStorage.getItem('shoppingItems')) || []
      const existingNames = existingItems.map((item) => item.name?.toLowerCase())

      const newItems = mealPlan.shoppingList
        .map((item) => (typeof item === 'string' ? item : item?.name || JSON.stringify(item)))
        .filter((name) => name && !existingNames.includes(name.toLowerCase()))
        .map((name) => ({
          id: Date.now() + Math.random(),
          name,
          category: 'other',
          completed: false
        }))

      localStorage.setItem(
        'shoppingItems',
        JSON.stringify([...existingItems, ...newItems])
      )

      setAddedNotice(`${newItems.length} item(s) added to your Shopping List!`)
    } catch (err) {
      console.error('Error adding to shopping list:', err)
      alert('Failed to update shopping list')
    }
  }

  const downloadMealPlan = () => {
    if (!mealPlan) return

    let content = `FITFUEL PLANNER - PERSONALIZED MEAL PLAN\n`
    content += `Generated on: ${new Date().toLocaleString()}\n\n`

    if (Array.isArray(mealPlan.mealPlan)) {
      mealPlan.mealPlan.forEach((day) => {
        content += `━━━━━━━━━━━━━━━━━━━━━━\n`
        content += `DAY ${day.day || ''}\n`
        content += `━━━━━━━━━━━━━━━━━━━━━━\n\n`
        content += `Breakfast:\n${day.meals?.breakfast || 'N/A'}\n\n`
        content += `Lunch:\n${day.meals?.lunch || 'N/A'}\n\n`
        content += `Dinner:\n${day.meals?.dinner || 'N/A'}\n\n`
        content += `Snacks:\n${day.meals?.snacks || 'N/A'}\n\n`
      })
    }

    if (mealPlan.nutritionTips?.length) {
      content += `\nNUTRITION TIPS\n━━━━━━━━━━━━━━━━━━━━━━\n`
      mealPlan.nutritionTips.forEach((tip) => {
        content += `• ${typeof tip === 'string' ? tip : JSON.stringify(tip)}\n`
      })
    }

    if (mealPlan.shoppingList?.length) {
      content += `\nSHOPPING LIST\n━━━━━━━━━━━━━━━━━━━━━━\n`
      mealPlan.shoppingList.forEach((item) => {
        content += `[ ] ${typeof item === 'string' ? item : item.name || JSON.stringify(item)}\n`
      })
    }

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const element = document.createElement('a')
    element.href = url
    element.download = `FitFuel-MealPlan-${Date.now()}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
    URL.revokeObjectURL(url)
  }

  const mealSlots = [
    {
      key: 'breakfast',
      label: 'Breakfast',
      share: 0.25,
      icon: Sunrise,
      image: '/images/meal-breakfast.jpg',
      badge: 'bg-[#FFF4EB] text-[#EA7510] border-[#FF8A24]/25',
      fallback: 'Nutritious high-fiber breakfast'
    },
    {
      key: 'lunch',
      label: 'Lunch',
      share: 0.35,
      icon: Sun,
      image: '/images/meal-lunch.jpg',
      badge: 'bg-[#ECFDF5] text-[#128C54] border-[#16A765]/25',
      fallback: 'Balanced protein & whole-grain lunch'
    },
    {
      key: 'dinner',
      label: 'Dinner',
      share: 0.28,
      icon: Moon,
      image: '/images/meal-dinner.jpg',
      badge: 'bg-sky-50 text-sky-700 border-sky-200',
      fallback: 'Light nutrient-dense dinner'
    },
    {
      key: 'snacks',
      label: 'Snacks',
      share: 0.12,
      icon: Cookie,
      image: '/images/meal-snacks.jpg',
      badge: 'bg-[#ECFDF5] text-[#16A765] border-[#16A765]/25',
      fallback: 'Healthy nuts, seeds & seasonal fruit'
    }
  ]

  const visibleDays = useMemo(() => {
    if (!Array.isArray(mealPlan?.mealPlan)) return []
    if (selectedDayFilter === 'all') return mealPlan.mealPlan
    return mealPlan.mealPlan.filter((d) => String(d.day) === String(selectedDayFilter))
  }, [mealPlan, selectedDayFilter])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="badge-success">Google Gemini AI Meal Engine</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-display">
          AI <span className="text-gradient-primary">Meal Planner</span>
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          Create a structured multi-day meal plan with daily calorie & macronutrient tracking, food visuals, and an automatic grocery checklist.
        </p>
      </div>

      {/* Configuration & Live Preview Grid */}
      <div className="grid lg:grid-cols-12 gap-8">
        {/* Form Card (8 cols) */}
        <div className="lg:col-span-8 card">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#16A765] flex items-center justify-center">
              <UtensilsCrossed size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 font-display">Customize Your Plan</h2>
              <p className="text-xs text-slate-500">Tailored to your cuisine, goals, and calorie target</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Dietary Preference
                </label>
                <select
                  value={formData.dietary_preferences}
                  onChange={(e) => setFormData({ ...formData, dietary_preferences: e.target.value })}
                  className="input-field cursor-pointer text-sm font-medium"
                >
                  {dietaryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option.charAt(0).toUpperCase() + option.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Cuisine Style
                </label>
                <select
                  value={cuisine}
                  onChange={(e) => setCuisine(e.target.value)}
                  className="input-field cursor-pointer text-sm font-medium"
                >
                  <option value="Indian">Indian</option>
                  <option value="North Indian">North Indian</option>
                  <option value="South Indian">South Indian</option>
                  <option value="Punjabi">Punjabi</option>
                  <option value="Gujarati">Gujarati</option>
                  <option value="Jain">Jain</option>
                  <option value="High Protein Indian">High Protein Indian</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Health Goal
                </label>
                <select
                  value={formData.health_goals}
                  onChange={(e) => setFormData({ ...formData, health_goals: e.target.value })}
                  className="input-field cursor-pointer text-sm font-medium"
                >
                  {healthGoalsOptions.map((option) => (
                    <option key={option} value={option}>
                      {option.charAt(0).toUpperCase() + option.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 bg-[#F7F9FB] p-5 rounded-2xl border border-slate-200/80">
              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar size={14} className="text-[#16A765]" />
                    Plan Duration
                  </span>
                  <span className="text-[#16A765] font-extrabold text-sm">{formData.days} Days</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="10"
                  value={formData.days}
                  onChange={(e) => setFormData({ ...formData, days: parseInt(e.target.value) })}
                  className="w-full accent-[#16A765] cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                  <span>3 Days</span>
                  <span>7 Days (Week)</span>
                  <span>10 Days</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                    <Flame size={14} className="text-[#FF8A24]" />
                    Daily Calorie Target
                  </span>
                  <span className="text-[#FF8A24] font-extrabold text-sm">{formData.calories} kcal</span>
                </div>
                <input
                  type="range"
                  min="1200"
                  max="4000"
                  step="100"
                  value={formData.calories}
                  onChange={(e) => setFormData({ ...formData, calories: parseInt(e.target.value) })}
                  className="w-full accent-[#FF8A24] cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                  <span>1200 kcal</span>
                  <span>2500 kcal</span>
                  <span>4000 kcal</span>
                </div>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-orange w-full py-4 text-base">
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating AI Meal Plan...
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  Generate {formData.days}-Day Meal Plan
                </>
              )}
            </button>
          </form>
        </div>

        {/* Plan Preview & Daily Macro Card (4 cols) */}
        <div className="lg:col-span-4 rounded-3xl bg-gradient-to-br from-[#16A765] to-[#0E8A52] text-white p-6 sm:p-7 shadow-green-glow flex flex-col justify-between space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider mb-3">
              Live Plan Summary
            </span>
            <h2 className="text-2xl font-extrabold font-display">Daily Macro Target</h2>
            <p className="text-xs text-emerald-100 mt-1 capitalize">
              {formData.dietary_preferences} • {cuisine} • {formData.health_goals}
            </p>
          </div>

          <div className="bg-white/95 text-slate-900 rounded-2xl p-5 space-y-4 shadow-sm">
            <div className="flex justify-between items-baseline border-b border-slate-100 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Daily Energy</span>
              <span className="text-2xl font-extrabold text-[#16A765] font-display">
                {formData.calories} <span className="text-xs font-semibold text-slate-500">kcal</span>
              </span>
            </div>

            {[
              { label: 'Protein', data: macroTargets.protein, color: 'bg-[#16A765]' },
              { label: 'Carbs', data: macroTargets.carbs, color: 'bg-sky-500' },
              { label: 'Fats', data: macroTargets.fats, color: 'bg-[#FF8A24]' }
            ].map((m) => (
              <div key={m.label} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700">{m.label}</span>
                  <span className="text-slate-900 font-bold">
                    {m.data.grams}g ({m.data.pct}%)
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${m.color}`} style={{ width: `${m.data.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="bg-white/15 rounded-xl p-3">
              <p className="text-[11px] text-emerald-100 font-semibold">Duration</p>
              <p className="text-lg font-extrabold font-display">{formData.days} Days</p>
            </div>
            <div className="bg-white/15 rounded-xl p-3">
              <p className="text-[11px] text-emerald-100 font-semibold">Meals / Day</p>
              <p className="text-lg font-extrabold font-display">4 Slots</p>
            </div>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="card text-center py-14 flex flex-col items-center justify-center space-y-4">
          <div className="spinner" />
          <p className="text-slate-700 text-sm font-semibold">{loadingText}</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <AlertCircle className="text-rose-600 flex-shrink-0" size={20} />
            <p className="text-rose-700 text-sm font-semibold">{error}</p>
          </div>
        </div>
      )}

      {/* Generated Meal Plan Result */}
      {mealPlan && !loading && (
        <div className="space-y-8">
          {/* Action Header */}
          <div className="card flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <span className="badge-success mb-2">Ready to Follow</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
                Your Personalized {mealPlan.mealPlan?.length || formData.days}-Day Meal Plan
              </h2>
              <p className="text-xs text-slate-500 mt-1 capitalize">
                {cuisine} • {formData.dietary_preferences} • {formData.calories} kcal/day target
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={addToShoppingList}
                className="btn-primary py-2.5 px-5 text-sm"
              >
                <ShoppingCart size={16} />
                Add To Shopping List
              </button>
              <button
                type="button"
                onClick={downloadMealPlan}
                className="btn-orange py-2.5 px-5 text-sm"
              >
                <Download size={16} />
                Download Plan (.txt)
              </button>
            </div>
          </div>

          {addedNotice && (
            <div className="bg-[#ECFDF5] border border-[#16A765]/30 p-4 rounded-2xl flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#128C54]">
                <CheckCircle2 size={18} />
                {addedNotice}
              </div>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('shopping')}
                  className="text-xs font-bold text-[#16A765] hover:underline cursor-pointer"
                >
                  View Shopping List →
                </button>
              )}
            </div>
          )}

          {/* Day Filter Tabs */}
          {mealPlan.mealPlan && mealPlan.mealPlan.length > 0 && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedDayFilter('all')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    selectedDayFilter === 'all'
                      ? 'bg-[#16A765] text-white shadow-green-glow'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-[#16A765]/40'
                  }`}
                >
                  All {mealPlan.mealPlan.length} Days
                </button>
                {mealPlan.mealPlan.map((d) => (
                  <button
                    key={d.day}
                    type="button"
                    onClick={() => setSelectedDayFilter(d.day)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      String(selectedDayFilter) === String(d.day)
                        ? 'bg-[#16A765] text-white shadow-green-glow'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-[#16A765]/40'
                    }`}
                  >
                    Day {d.day}
                  </button>
                ))}
              </div>

              {/* Organized Day Cards with Individual Meal Photo Cards */}
              <div className="space-y-6">
                {visibleDays.map((day) => (
                  <div key={day.day} className="card space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#16A765] border border-[#16A765]/25 flex items-center justify-center font-extrabold font-display">
                          {day.day}
                        </span>
                        <div>
                          <h3 className="text-lg font-extrabold text-slate-900 font-display">
                            Day {day.day} Meal Schedule
                          </h3>
                          <p className="text-xs text-slate-500">
                            Target: {formData.calories} kcal • {macroTargets.protein.grams}g Protein •{' '}
                            {macroTargets.carbs.grams}g Carbs • {macroTargets.fats.grams}g Fat
                          </p>
                        </div>
                      </div>
                      <span className="badge-success">4 Balanced Meals</span>
                    </div>

                    {/* 4 Individual Meal Cards with Food Photography */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {mealSlots.map((slot) => {
                        const Icon = slot.icon
                        const mealKcal = Math.round(formData.calories * slot.share)
                        const mealText = day.meals?.[slot.key] || slot.fallback
                        return (
                          <div
                            key={slot.key}
                            className="bg-[#F7F9FB] rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col justify-between group hover:border-[#16A765]/35 hover:shadow-md transition-all"
                          >
                            <div>
                              <div className="relative h-36 overflow-hidden bg-slate-100">
                                <img
                                  src={slot.image}
                                  alt={slot.label}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <span
                                  className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border backdrop-blur-sm bg-white/90 ${slot.badge}`}
                                >
                                  <Icon size={11} />
                                  {slot.label}
                                </span>
                                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-lg bg-slate-900/75 text-white text-[10px] font-bold">
                                  ~{mealKcal} kcal
                                </span>
                              </div>
                              <div className="p-4">
                                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                                  {mealText}
                                </p>
                              </div>
                            </div>

                            <div className="px-4 pb-3.5">
                              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-[#16A765] rounded-full"
                                  style={{ width: `${Math.round(slot.share * 100 * 2.4)}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Nutrition Tips & Generated Shopping List */}
          <div className="grid lg:grid-cols-12 gap-6">
            {mealPlan.nutritionTips && mealPlan.nutritionTips.length > 0 && (
              <div className="lg:col-span-5 card bg-gradient-to-br from-[#ECFDF5] to-white border-[#16A765]/25 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 font-display flex items-center gap-2">
                  <Lightbulb size={19} className="text-[#FF8A24]" />
                  AI Nutrition Tips
                </h3>
                <ul className="space-y-2.5">
                  {mealPlan.nutritionTips.map((tip, idx) => (
                    <li
                      key={idx}
                      className="bg-white border border-[#16A765]/15 rounded-xl p-3 text-xs text-slate-700 leading-relaxed flex items-start gap-2.5"
                    >
                      <CheckCircle2 size={15} className="text-[#16A765] flex-shrink-0 mt-0.5" />
                      <span>{typeof tip === 'string' ? tip : JSON.stringify(tip)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {mealPlan.shoppingList && mealPlan.shoppingList.length > 0 && (
              <div
                className={`${
                  mealPlan.nutritionTips?.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
                } card space-y-4`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900 font-display flex items-center gap-2">
                    <ShoppingCart size={19} className="text-[#16A765]" />
                    Generated Grocery Shopping List
                  </h3>
                  <span className="badge-success">{mealPlan.shoppingList.length} Items</span>
                </div>

                <div className="grid sm:grid-cols-2 gap-2.5">
                  {mealPlan.shoppingList.map((item, idx) => (
                    <label
                      key={idx}
                      className="flex items-center gap-3 p-3 bg-[#F7F9FB] hover:bg-[#ECFDF5]/60 rounded-xl border border-slate-200/80 cursor-pointer transition select-none"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-slate-300 text-[#16A765] focus:ring-[#16A765] cursor-pointer accent-[#16A765]"
                      />
                      <span className="text-xs font-medium text-slate-700">
                        {typeof item === 'string' ? item : item.name || JSON.stringify(item)}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
