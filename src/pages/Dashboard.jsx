import { useState, useMemo } from 'react'
import {
  Flame,
  Activity,
  Droplets,
  ScanBarcode,
  UtensilsCrossed,
  FlaskConical,
  ShoppingCart,
  ArrowRight,
  Scale,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  TrendingUp
} from 'lucide-react'
import {
  loadProfile,
  computeNutritionStats,
  loadRecentScans,
  loadLastAnalysis,
  loadLastMealPlan,
  loadShoppingItems
} from '../utils/nutritionStore'

function CircularScore({ value, max = 100, size = 96, strokeWidth = 9, color = '#16A765', label = '' }) {
  const safeVal = Math.max(0, Math.min(max, Number(value) || 0))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (safeVal / max) * circumference

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-extrabold text-slate-900 font-display leading-none">
          {Math.round(safeVal)}
        </span>
        {label && <span className="text-[10px] font-semibold text-slate-500 mt-0.5">{label}</span>}
      </div>
    </div>
  )
}

export default function Dashboard({ onNavigate }) {
  const [profile] = useState(() => loadProfile())
  const stats = useMemo(() => computeNutritionStats(profile), [profile])
  const recentScans = useMemo(() => loadRecentScans(), [])
  const lastAnalysis = useMemo(() => loadLastAnalysis(), [])
  const lastMealPlan = useMemo(() => loadLastMealPlan(), [])
  const shoppingItems = useMemo(() => loadShoppingItems(), [])

  const completedShopping = shoppingItems.filter((i) => i.completed).length
  const shoppingPct = shoppingItems.length > 0 ? Math.round((completedShopping / shoppingItems.length) * 100) : 0

  const latestScan = recentScans[0] || null
  const avgScanScore =
    recentScans.length > 0
      ? Math.round(recentScans.reduce((sum, s) => sum + (Number(s.healthScore) || 0), 0) / recentScans.length)
      : null

  // SVG Donut chart segments for Macro Breakdown
  const macroSegments = useMemo(() => {
    if (!stats) return []
    const p = stats.macros.protein.percent
    const c = stats.macros.carbs.percent
    const f = Math.max(0, 100 - p - c)
    return [
      { name: 'Protein', pct: p, grams: stats.macros.protein.grams, color: '#16A765' },
      { name: 'Carbohydrates', pct: c, grams: stats.macros.carbs.grams, color: '#0EA5E9' },
      { name: 'Healthy Fats', pct: f, grams: stats.macros.fats.grams, color: '#FF8A24' }
    ]
  }, [stats])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Dashboard Header */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="badge-success">Live Nutrition Overview</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display tracking-tight">
            Your Nutrition <span className="text-gradient-primary">Dashboard</span>
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Real-time calorie targets, macronutrient distribution, scanned product health scores, and active meal planning progress.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('scanner')}
            className="btn-primary py-2.5 px-5 text-sm"
          >
            <ScanBarcode size={16} />
            Scan Food
          </button>
          <button
            type="button"
            onClick={() =>
              onNavigate('mealplan', stats ? { calories: stats.activeTargetCalories } : null)
            }
            className="btn-orange py-2.5 px-5 text-sm"
          >
            <Sparkles size={16} />
            AI Meal Plan
          </button>
        </div>
      </div>

      {/* Green-Highlighted Nutrition Statistics */}
      {stats && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-2xl bg-gradient-to-br from-[#16A765] to-[#118852] text-white p-6 shadow-green-glow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-100">
                Daily Calorie Target
              </span>
              <div className="p-2 rounded-xl bg-white/15">
                <Flame size={18} />
              </div>
            </div>
            <p className="text-3xl font-extrabold font-display">{stats.activeTargetCalories} kcal</p>
            <p className="text-xs text-emerald-100 mt-1.5">
              Goal: {stats.goals[profile.selectedGoal]?.title} ({stats.goals[profile.selectedGoal]?.diff})
            </p>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Maintenance (TDEE)
              </span>
              <div className="p-2 rounded-xl bg-[#ECFDF5] text-[#16A765]">
                <Activity size={18} />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-slate-900 font-display">{stats.tdee} kcal</p>
            <p className="text-xs text-slate-500 mt-1.5">BMR: {stats.bmr} kcal/day</p>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Body Mass Index
              </span>
              <div className="p-2 rounded-xl bg-[#FFF4EB] text-[#FF8A24]">
                <Scale size={18} />
              </div>
            </div>
            <div className="flex items-baseline gap-2.5">
              <p className="text-3xl font-extrabold text-slate-900 font-display">{stats.bmi}</p>
              <span className={stats.bmiBadgeClass}>{stats.bmiCategory}</span>
            </div>
            <p className="text-xs text-slate-500 mt-1.5">
              {profile.weight} kg • {profile.height} cm
            </p>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Hydration Target
              </span>
              <div className="p-2 rounded-xl bg-[#ECFDF5] text-[#16A765]">
                <Droplets size={18} />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-slate-900 font-display">{stats.waterLiters} L</p>
            <p className="text-xs text-slate-500 mt-1.5">Recommended daily water</p>
          </div>
        </div>
      )}

      {/* Macro Tracking & Progress Charts */}
      {stats && (
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Macronutrient Progress Bars */}
          <div className="lg:col-span-7 card space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold text-slate-900 font-display">
                  Calories & Macronutrient Tracking
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Computed from your Mifflin-St Jeor profile ({stats.activeTargetCalories} kcal/day)
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="text-xs font-bold text-[#16A765] hover:underline cursor-pointer"
              >
                Adjust Body Metrics →
              </button>
            </div>

            <div className="space-y-4">
              {macroSegments.map((macro) => (
                <div key={macro.name} className="bg-[#F7F9FB] p-4 rounded-2xl border border-slate-200/80 space-y-2.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-slate-800 flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full inline-block"
                        style={{ backgroundColor: macro.color }}
                      />
                      {macro.name}
                    </span>
                    <div className="font-mono text-xs font-bold text-slate-700">
                      <span className="text-base text-slate-900">{macro.grams}g</span> • {macro.pct}% of daily energy
                    </div>
                  </div>
                  <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${Math.min(100, macro.pct)}%`, backgroundColor: macro.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Macro Split Visual Donut Chart */}
          <div className="lg:col-span-5 card flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900 font-display">Macro Energy Split</h2>
              <p className="text-xs text-slate-500 mt-0.5">Balanced caloric ratio for your active goal</p>
            </div>

            <div className="my-6 flex flex-col sm:flex-row items-center justify-center gap-6">
              <div className="relative w-40 h-40">
                <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                  {(() => {
                    let cumulative = 0
                    return macroSegments.map((seg) => {
                      const dashArray = `${seg.pct} ${100 - seg.pct}`
                      const dashOffset = -cumulative
                      cumulative += seg.pct
                      return (
                        <circle
                          key={seg.name}
                          cx="18"
                          cy="18"
                          r="15.915"
                          fill="transparent"
                          stroke={seg.color}
                          strokeWidth="3.8"
                          strokeDasharray={dashArray}
                          strokeDashoffset={dashOffset}
                        />
                      )
                    })
                  })()}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-2xl font-extrabold text-slate-900 font-display">
                    {stats.activeTargetCalories}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    kcal / day
                  </span>
                </div>
              </div>

              <div className="space-y-3 w-full sm:w-auto">
                {macroSegments.map((seg) => (
                  <div key={seg.name} className="flex items-center justify-between gap-4 text-xs">
                    <span className="flex items-center gap-2 font-semibold text-slate-700">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
                      {seg.name}
                    </span>
                    <span className="font-bold text-slate-900">
                      {seg.grams}g ({seg.pct}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#ECFDF5] border border-[#16A765]/20 rounded-xl p-3.5 text-xs text-[#128C54] font-medium flex items-center gap-2">
              <TrendingUp size={16} className="flex-shrink-0" />
              <span>
                Target set to <strong>{stats.goals[profile.selectedGoal]?.title}</strong>. Ready to generate meals!
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Real Activity Cards: Health Scores, Analyzer, Meal Plan, Shopping List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Health Score Card from Real Barcode Scans */}
        <div className="card flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="badge-success mb-2">Open Food Facts</span>
              <h3 className="text-lg font-bold text-slate-900 font-display">Scanned Product Health</h3>
            </div>
            <ScanBarcode size={20} className="text-[#16A765]" />
          </div>

          {latestScan ? (
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-[#F7F9FB] p-4 rounded-2xl border border-slate-200/80">
                <CircularScore
                  value={latestScan.healthScore}
                  max={100}
                  size={84}
                  strokeWidth={8}
                  color={latestScan.healthScore >= 70 ? '#16A765' : '#FF8A24'}
                  label="/ 100"
                />
                <div className="min-w-0">
                  <p className="font-bold text-slate-900 text-sm truncate">{latestScan.name}</p>
                  <p className="text-xs text-slate-500 truncate">{latestScan.brand}</p>
                  <p className="text-xs font-semibold text-[#16A765] mt-1">
                    Avg across {recentScans.length} scan{recentScans.length > 1 ? 's' : ''}: {avgScanScore}/100
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-[#F7F9FB] p-2.5 rounded-xl border border-slate-200/60">
                  <p className="text-slate-500">Protein</p>
                  <p className="font-bold text-slate-900 mt-0.5">{latestScan.nutrition?.protein ?? 'N/A'}g</p>
                </div>
                <div className="bg-[#F7F9FB] p-2.5 rounded-xl border border-slate-200/60">
                  <p className="text-slate-500">Carbs</p>
                  <p className="font-bold text-slate-900 mt-0.5">{latestScan.nutrition?.carbs ?? 'N/A'}g</p>
                </div>
                <div className="bg-[#F7F9FB] p-2.5 rounded-xl border border-slate-200/60">
                  <p className="text-slate-500">Fat</p>
                  <p className="font-bold text-slate-900 mt-0.5">{latestScan.nutrition?.fat ?? 'N/A'}g</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-[#F7F9FB] border border-dashed border-slate-300 rounded-2xl p-6 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-700">No products scanned yet</p>
              <p className="text-xs text-slate-500">
                Scan a food barcode to track real product health scores and Nutri-Score ratings here.
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={() => onNavigate('scanner')}
            className="btn-secondary w-full py-2.5 text-xs"
          >
            Open Barcode Scanner <ArrowRight size={14} />
          </button>
        </div>

        {/* Latest AI Ingredient Analysis */}
        <div className="card flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="badge-warning mb-2">Gemini AI</span>
              <h3 className="text-lg font-bold text-slate-900 font-display">Ingredient Analysis</h3>
            </div>
            <FlaskConical size={20} className="text-[#FF8A24]" />
          </div>

          {lastAnalysis?.analysis ? (
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-[#F7F9FB] p-4 rounded-2xl border border-slate-200/80">
                <CircularScore
                  value={lastAnalysis.analysis.healthRating || 0}
                  max={10}
                  size={84}
                  strokeWidth={8}
                  color={(lastAnalysis.analysis.healthRating || 0) >= 7 ? '#16A765' : '#FF8A24'}
                  label="/ 10"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Latest Summary</p>
                  <p className="text-xs text-slate-700 line-clamp-3 mt-1 leading-relaxed">
                    {lastAnalysis.analysis.summary}
                  </p>
                </div>
              </div>

              {lastAnalysis.analysis.allergens?.length > 0 ? (
                <div className="bg-[#FFF4EB] border border-[#FF8A24]/30 rounded-xl p-3 flex items-center gap-2 text-xs text-[#EA7510] font-semibold">
                  <AlertTriangle size={15} className="flex-shrink-0" />
                  <span>{lastAnalysis.analysis.allergens.length} allergen(s) flagged in last scan</span>
                </div>
              ) : (
                <div className="bg-[#ECFDF5] border border-[#16A765]/25 rounded-xl p-3 flex items-center gap-2 text-xs text-[#128C54] font-semibold">
                  <CheckCircle2 size={15} className="flex-shrink-0" />
                  <span>No allergens flagged in latest analysis</span>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-[#F7F9FB] border border-dashed border-slate-300 rounded-2xl p-6 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-700">No ingredient analysis yet</p>
              <p className="text-xs text-slate-500">
                Paste any food label ingredients in the Analyzer to get a 1–10 health rating & healthier swaps.
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={() => onNavigate('analyzer')}
            className="btn-secondary w-full py-2.5 text-xs"
          >
            Analyze Ingredients <ArrowRight size={14} />
          </button>
        </div>

        {/* Active Meal Plan & Shopping List Progress */}
        <div className="card flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="badge-success mb-2">Weekly Planner</span>
              <h3 className="text-lg font-bold text-slate-900 font-display">Meal & Grocery Status</h3>
            </div>
            <UtensilsCrossed size={20} className="text-[#16A765]" />
          </div>

          <div className="space-y-4">
            {lastMealPlan?.mealPlan?.mealPlan?.length > 0 ? (
              <div className="bg-[#ECFDF5] border border-[#16A765]/20 p-4 rounded-2xl space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#128C54]">
                  Saved AI Meal Plan
                </p>
                <p className="text-base font-extrabold text-slate-900 font-display">
                  {lastMealPlan.mealPlan.mealPlan.length}-Day {lastMealPlan.config?.cuisine || 'Indian'} Plan
                </p>
                <p className="text-xs text-slate-600 capitalize">
                  {lastMealPlan.config?.dietary_preferences} • {lastMealPlan.config?.calories} kcal/day
                </p>
              </div>
            ) : (
              <div className="bg-[#F7F9FB] border border-dashed border-slate-300 rounded-2xl p-4 text-center">
                <p className="text-xs font-semibold text-slate-700">No active meal plan saved</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Generate one to view your daily schedule here.</p>
              </div>
            )}

            <div className="bg-[#F7F9FB] border border-slate-200/80 p-4 rounded-2xl space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700 flex items-center gap-1.5">
                  <ShoppingCart size={14} className="text-[#FF8A24]" />
                  Shopping List Progress
                </span>
                <span className="font-bold text-[#16A765]">
                  {completedShopping}/{shoppingItems.length} items
                </span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#16A765] rounded-full transition-all duration-500"
                  style={{ width: `${shoppingPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('mealplan')}
              className="btn-orange py-2.5 px-3 text-xs"
            >
              Meal Planner
            </button>
            <button
              type="button"
              onClick={() => onNavigate('shopping')}
              className="btn-secondary py-2.5 px-3 text-xs"
            >
              Shopping List
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
