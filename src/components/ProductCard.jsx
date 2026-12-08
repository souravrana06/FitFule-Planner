import { AlertTriangle, Leaf, FlaskConical, Sparkles, Package } from 'lucide-react'

export default function ProductCard({ product, onAnalyzeIngredients }) {
  const score = Math.round(Number(product.healthScore) || 0)

  const getHealthScoreStyle = (val) => {
    if (val >= 75) return { stroke: '#16A765', text: 'text-[#16A765]', label: 'Healthy Choice', badge: 'badge-success' }
    if (val >= 50) return { stroke: '#FF8A24', text: 'text-[#FF8A24]', label: 'Moderate Choice', badge: 'badge-warning' }
    return { stroke: '#E11D48', text: 'text-rose-600', label: 'Consume Sparingly', badge: 'badge-danger' }
  }

  const scoreStyle = getHealthScoreStyle(score)
  const radius = 34
  const circumference = 2 * Math.PI * radius
  const strokeOffset = circumference - (Math.max(0, Math.min(100, score)) / 100) * circumference

  const nutriGrades = ['a', 'b', 'c', 'd', 'e']
  const currentGrade = product.nutriscore?.toLowerCase()

  const getGradeBadgeColor = (grade, active) => {
    const map = {
      a: active ? 'bg-[#16A765] text-white scale-110 shadow-sm' : 'bg-[#ECFDF5] text-[#16A765]',
      b: active ? 'bg-emerald-500 text-white scale-110 shadow-sm' : 'bg-emerald-50 text-emerald-600',
      c: active ? 'bg-amber-400 text-slate-900 scale-110 shadow-sm' : 'bg-amber-50 text-amber-600',
      d: active ? 'bg-[#FF8A24] text-white scale-110 shadow-sm' : 'bg-[#FFF4EB] text-[#FF8A24]',
      e: active ? 'bg-rose-500 text-white scale-110 shadow-sm' : 'bg-rose-50 text-rose-600'
    }
    return map[grade] || 'bg-slate-100 text-slate-500'
  }

  const renderMacroBar = (label, value, barColor, badgeText) => {
    const val = typeof value === 'number' ? value : parseFloat(value) || 0
    const pct = Math.min(100, Math.max(0, val))
    return (
      <div className="bg-[#F7F9FB] p-4 rounded-2xl border border-slate-200/80 space-y-2.5">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-600 font-semibold">{label}</span>
          <span className={`font-extrabold text-sm ${badgeText}`}>{val.toFixed(1)}g</span>
        </div>
        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    )
  }

  const hasValidIngredients =
    product.ingredients && product.ingredients !== 'Not available'

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-8 relative overflow-hidden">
      <div className="grid md:grid-cols-12 gap-8 items-start">
        {/* Product Image & Identity (4 cols) */}
        <div className="md:col-span-4 space-y-4">
          {product.imageUrl ? (
            <div className="bg-[#F7F9FB] rounded-2xl border border-slate-200 p-4 flex items-center justify-center h-64 overflow-hidden">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="max-h-full max-w-full object-contain rounded-xl"
              />
            </div>
          ) : (
            <div className="w-full h-64 flex flex-col items-center justify-center bg-[#F7F9FB] rounded-2xl border border-dashed border-slate-300 text-slate-400 text-sm gap-2">
              <Package size={32} />
              <span>No Product Image</span>
            </div>
          )}

          <div className="space-y-1.5">
            <span className={scoreStyle.badge}>{scoreStyle.label}</span>
            <h2 className="text-2xl font-extrabold text-slate-900 font-display leading-tight pt-1">
              {product.name}
            </h2>
            <p className="text-sm text-slate-600">
              Brand: <span className="text-slate-900 font-semibold">{product.brand}</span>
            </p>
            <p className="text-xs text-slate-400 font-mono">Barcode: {product.barcode}</p>
          </div>

          {hasValidIngredients && onAnalyzeIngredients && (
            <button
              type="button"
              onClick={() => onAnalyzeIngredients(product.ingredients)}
              className="btn-orange w-full py-3 text-xs"
            >
              <FlaskConical size={15} />
              Deep Analyze Ingredients with AI
            </button>
          )}
        </div>

        {/* Nutrition & Scores (8 cols) */}
        <div className="md:col-span-8 space-y-6">
          {/* Score Cards Row */}
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Circular Health Score */}
            <div className="bg-[#F7F9FB] p-5 rounded-2xl border border-slate-200 flex items-center gap-5">
              <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
                <svg width="80" height="80" className="-rotate-90">
                  <circle cx="40" cy="40" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="7" />
                  <circle
                    cx="40"
                    cy="40"
                    r={radius}
                    fill="none"
                    stroke={scoreStyle.stroke}
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeOffset}
                  />
                </svg>
                <span className={`absolute text-lg font-extrabold font-display ${scoreStyle.text}`}>
                  {score}
                </span>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1">
                  <Leaf size={13} className="text-[#16A765]" />
                  Health Score
                </p>
                <p className={`text-2xl font-extrabold font-display mt-0.5 ${scoreStyle.text}`}>
                  {score} <span className="text-sm font-medium text-slate-400">/ 100</span>
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{scoreStyle.label}</p>
              </div>
            </div>

            {/* Nutri-Score Visual Scale */}
            <div className="bg-[#F7F9FB] p-5 rounded-2xl border border-slate-200 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Nutri-Score Rating</p>
                <span className="text-xs font-bold text-slate-900 uppercase">
                  {nutriGrades.includes(currentGrade) ? `Grade ${currentGrade.toUpperCase()}` : 'Not Rated'}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {nutriGrades.map((g) => (
                  <div
                    key={g}
                    className={`py-2 rounded-xl text-center font-extrabold text-sm uppercase transition-all ${getGradeBadgeColor(
                      g,
                      currentGrade === g
                    )}`}
                  >
                    {g}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Macro-nutrients */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 font-display">
              Macronutrients (per 100g)
            </h3>
            <div className="grid sm:grid-cols-3 gap-3">
              {renderMacroBar('Protein', product.nutrition.protein, 'bg-[#16A765]', 'text-[#16A765]')}
              {renderMacroBar('Carbohydrates', product.nutrition.carbs, 'bg-sky-500', 'text-sky-600')}
              {renderMacroBar('Fat', product.nutrition.fat, 'bg-[#FF8A24]', 'text-[#FF8A24]')}
            </div>
          </div>

          {/* Additional Nutrition Details */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 font-display">
              Nutrition Highlights
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#ECFDF5] p-3.5 rounded-2xl border border-[#16A765]/20">
                <p className="text-xs text-[#128C54] font-semibold">Calories</p>
                <p className="text-lg font-extrabold text-slate-900 mt-0.5 font-display">
                  {typeof product.nutrition.calories === 'number'
                    ? product.nutrition.calories.toFixed(0)
                    : product.nutrition.calories}{' '}
                  <span className="text-xs font-medium text-slate-500">kcal</span>
                </p>
              </div>
              <div className="bg-[#F7F9FB] p-3.5 rounded-2xl border border-slate-200">
                <p className="text-xs text-slate-500 font-semibold">Dietary Fiber</p>
                <p className="text-lg font-extrabold text-slate-900 mt-0.5 font-display">
                  {typeof product.nutrition.fiber === 'number'
                    ? product.nutrition.fiber.toFixed(1)
                    : product.nutrition.fiber}{' '}
                  <span className="text-xs font-medium text-slate-500">g</span>
                </p>
              </div>
              <div className="bg-[#F7F9FB] p-3.5 rounded-2xl border border-slate-200">
                <p className="text-xs text-slate-500 font-semibold">Sodium</p>
                <p className="text-lg font-extrabold text-slate-900 mt-0.5 font-display">
                  {typeof product.nutrition.sodium === 'number'
                    ? product.nutrition.sodium.toFixed(0)
                    : product.nutrition.sodium}{' '}
                  <span className="text-xs font-medium text-slate-500">mg</span>
                </p>
              </div>
            </div>
          </div>

          {/* Ingredients */}
          {product.ingredients && (
            <div className="bg-[#F7F9FB] p-4 rounded-2xl border border-slate-200">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Sparkles size={13} className="text-[#16A765]" />
                Ingredients List
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">{product.ingredients}</p>
            </div>
          )}

          {/* Allergen Warning */}
          {product.allergens && product.allergens !== 'Not listed' && (
            <div className="bg-[#FFF4EB] border border-[#FF8A24]/35 p-4 rounded-2xl flex gap-3">
              <AlertTriangle className="text-[#FF8A24] flex-shrink-0 mt-0.5" size={19} />
              <div>
                <p className="text-xs font-extrabold text-[#EA7510] uppercase tracking-wider font-display">
                  Potential Allergens Detected
                </p>
                <p className="text-slate-700 text-xs mt-1 leading-relaxed font-medium">
                  {product.allergens}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
