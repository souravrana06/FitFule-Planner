import { useState, useMemo } from 'react'
import { 
  Calculator, 
  Flame, 
  TrendingDown, 
  TrendingUp, 
  Minus, 
  Droplets, 
  Activity, 
  Dumbbell, 
  Scale, 
  ArrowRight,
  Sparkles
} from 'lucide-react'

export default function CalorieCalculator({ onNavigate }) {
  const [gender, setGender] = useState('male')
  const [age, setAge] = useState(25)
  const [weight, setWeight] = useState(70)
  const [height, setHeight] = useState(175)
  const [activity, setActivity] = useState('moderate')
  const [selectedGoal, setSelectedGoal] = useState('maintenance')

  // Activity multipliers for TDEE (Mifflin-St Jeor formula)
  const activityMultipliers = {
    sedentary: { factor: 1.2, label: 'Sedentary', desc: 'Little to no exercise, desk job' },
    light: { factor: 1.375, label: 'Lightly Active', desc: 'Light exercise 1-3 days/week' },
    moderate: { factor: 1.55, label: 'Moderately Active', desc: 'Moderate workout 3-5 days/week' },
    active: { factor: 1.725, label: 'Very Active', desc: 'Hard exercise 6-7 days/week' },
    extra: { factor: 1.9, label: 'Extremely Active', desc: 'Athlete or high physical job' }
  }

  // Calculations
  const stats = useMemo(() => {
    const w = parseFloat(weight) || 0
    const h = parseFloat(height) || 0
    const a = parseFloat(age) || 0

    if (w <= 0 || h <= 0 || a <= 0) {
      return null
    }

    // Mifflin-St Jeor Equation for BMR
    let bmr = 10 * w + 6.25 * h - 5 * a
    if (gender === 'male') {
      bmr += 5
    } else {
      bmr -= 161
    }

    const multiplier = activityMultipliers[activity]?.factor || 1.2
    const tdee = Math.round(bmr * multiplier)
    const roundedBmr = Math.round(bmr)

    // BMI Calculation
    const heightInMeters = h / 100
    const bmi = parseFloat((w / (heightInMeters * heightInMeters)).toFixed(1))
    let bmiCategory = 'Normal'
    let bmiBadgeClass = 'badge-success'

    if (bmi < 18.5) {
      bmiCategory = 'Underweight'
      bmiBadgeClass = 'badge-warning'
    } else if (bmi >= 25 && bmi < 29.9) {
      bmiCategory = 'Overweight'
      bmiBadgeClass = 'badge-warning'
    } else if (bmi >= 30) {
      bmiCategory = 'Obese'
      bmiBadgeClass = 'badge-danger'
    }

    // Calorie Targets for different goals
    const goals = {
      weightLoss: {
        title: 'Weight Loss',
        calories: Math.max(1200, tdee - 500),
        diff: '-500 kcal',
        rate: '~0.5 kg / week loss',
        icon: TrendingDown,
        color: 'text-rose-400',
        borderColor: 'border-rose-500/30'
      },
      mildLoss: {
        title: 'Mild Loss',
        calories: Math.max(1200, tdee - 250),
        diff: '-250 kcal',
        rate: '~0.25 kg / week loss',
        icon: TrendingDown,
        color: 'text-amber-400',
        borderColor: 'border-amber-500/30'
      },
      maintenance: {
        title: 'Maintain Weight',
        calories: tdee,
        diff: '0 kcal',
        rate: 'Keep current weight',
        icon: Minus,
        color: 'text-emerald-400',
        borderColor: 'border-emerald-500/30'
      },
      leanGain: {
        title: 'Lean Muscle Gain',
        calories: tdee + 250,
        diff: '+250 kcal',
        rate: '~0.25 kg / week gain',
        icon: Dumbbell,
        color: 'text-indigo-400',
        borderColor: 'border-indigo-500/30'
      },
      weightGain: {
        title: 'Weight Gain',
        calories: tdee + 500,
        diff: '+500 kcal',
        rate: '~0.5 kg / week gain',
        icon: TrendingUp,
        color: 'text-purple-400',
        borderColor: 'border-purple-500/30'
      }
    }

    // Selected Target Calories
    const activeTargetCalories = goals[selectedGoal]?.calories || tdee

    // Macronutrient distribution based on target calories
    // Protein: ~2g per kg bodyweight
    const proteinGrams = Math.round(w * 2.0)
    const proteinCalories = proteinGrams * 4

    // Fat: ~25% of total calories
    const fatCalories = Math.round(activeTargetCalories * 0.25)
    const fatGrams = Math.round(fatCalories / 9)

    // Carbs: Remaining calories
    const carbCalories = Math.max(0, activeTargetCalories - proteinCalories - fatCalories)
    const carbGrams = Math.round(carbCalories / 4)

    // Recommended Water Intake (~35ml per kg body weight)
    const waterLiters = ((w * 35) / 1000).toFixed(1)

    return {
      bmr: roundedBmr,
      tdee,
      bmi,
      bmiCategory,
      bmiBadgeClass,
      goals,
      activeTargetCalories,
      macros: {
        protein: { grams: proteinGrams, percent: Math.round((proteinCalories / activeTargetCalories) * 100) },
        fats: { grams: fatGrams, percent: Math.round((fatCalories / activeTargetCalories) * 100) },
        carbs: { grams: carbGrams, percent: Math.round((carbCalories / activeTargetCalories) * 100) }
      },
      waterLiters
    }
  }, [gender, age, weight, height, activity, selectedGoal])

  return (
    <section className="px-4 max-w-5xl mx-auto my-12">
      <div className="card relative overflow-hidden border border-emerald-500/20 bg-gradient-to-br from-[#0c1220]/90 via-[#0a0f1d]/90 to-[#0d1527]/90 shadow-2xl p-6 sm:p-10">
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="text-center space-y-3 mb-10 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
            <Calculator size={14} />
            Smart Scientific Calorie & TDEE Engine
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-display">
            Daily <span className="text-gradient-primary">Calorie Calculator</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
            Enter your age, gender, weight, and activity level to instantly calculate your exact BMR, Maintenance Calories (TDEE), and personalized goal breakdown.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 relative z-10">
          {/* Inputs Section (5 Cols) */}
          <div className="lg:col-span-5 space-y-5 bg-[#080c16]/70 p-6 rounded-2xl border border-white/5">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2 font-display">
              <Scale size={18} className="text-emerald-400" />
              Body Metrics
            </h3>

            {/* Gender Toggle */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Gender</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`py-2.5 px-4 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 cursor-pointer border ${
                    gender === 'male'
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30'
                      : 'bg-slate-900/60 text-slate-400 border-white/5 hover:bg-slate-800'
                  }`}
                >
                  👨 Male
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`py-2.5 px-4 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 cursor-pointer border ${
                    gender === 'female'
                      ? 'bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-600/30'
                      : 'bg-slate-900/60 text-slate-400 border-white/5 hover:bg-slate-800'
                  }`}
                >
                  👩 Female
                </button>
              </div>
            </div>

            {/* Age & Weight in one row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Age (Years)
                </label>
                <input
                  type="number"
                  min="10"
                  max="100"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="input-field text-center font-bold text-slate-100"
                  placeholder="25"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Weight (KG)
                </label>
                <input
                  type="number"
                  min="20"
                  max="250"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="input-field text-center font-bold text-slate-100"
                  placeholder="70"
                />
              </div>
            </div>

            {/* Height */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Height (CM)
                </label>
                <span className="text-xs text-slate-400 font-mono">
                  {Math.floor(height / 30.48)}' {Math.round((height % 30.48) / 2.54)}"
                </span>
              </div>
              <input
                type="number"
                min="100"
                max="250"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="input-field text-center font-bold text-slate-100"
                placeholder="175"
              />
            </div>

            {/* Activity Level */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Daily Activity Level
              </label>
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="input-field cursor-pointer"
              >
                {Object.entries(activityMultipliers).map(([key, val]) => (
                  <option key={key} value={key} className="bg-slate-950 text-slate-200">
                    {val.label} - {val.desc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Section (7 Cols) */}
          {stats ? (
            <div className="lg:col-span-7 space-y-6">
              {/* Highlight Cards: TDEE & BMR */}
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="bg-gradient-to-br from-emerald-500/15 to-emerald-500/5 p-4 rounded-xl border border-emerald-500/30 text-center relative overflow-hidden">
                  <div className="flex items-center justify-center gap-1.5 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
                    <Flame size={15} />
                    Maintenance (TDEE)
                  </div>
                  <p className="text-2xl font-black text-white font-mono">{stats.tdee}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">kcal / day</p>
                </div>

                <div className="bg-[#080c16]/80 p-4 rounded-xl border border-white/5 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
                    <Activity size={15} />
                    BMR (Basal Rate)
                  </div>
                  <p className="text-2xl font-black text-slate-200 font-mono">{stats.bmr}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">rest burning</p>
                </div>

                <div className="bg-[#080c16]/80 p-4 rounded-xl border border-white/5 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
                    <Scale size={15} />
                    Body Mass (BMI)
                  </div>
                  <p className="text-2xl font-black text-slate-200 font-mono">{stats.bmi}</p>
                  <span className={`inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${stats.bmiBadgeClass}`}>
                    {stats.bmiCategory}
                  </span>
                </div>
              </div>

              {/* Goal Breakdown Selection */}
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-emerald-400" />
                  Select Your Target Goal to view macros:
                </p>

                <div className="grid sm:grid-cols-3 gap-2.5">
                  {Object.entries(stats.goals).map(([key, goal]) => {
                    const Icon = goal.icon
                    const isSelected = selectedGoal === key
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedGoal(key)}
                        className={`p-3 rounded-xl border text-left transition cursor-pointer relative overflow-hidden ${
                          isSelected
                            ? 'bg-slate-900 border-indigo-500 shadow-md shadow-indigo-500/10'
                            : 'bg-[#080c16]/50 border-white/5 hover:bg-slate-900/60'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-bold text-slate-300">{goal.title}</span>
                          <Icon size={14} className={goal.color} />
                        </div>
                        <div className="text-lg font-black text-white font-mono">
                          {goal.calories} <span className="text-[10px] font-normal text-slate-400">kcal</span>
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{goal.rate}</div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Macro & Hydration Breakdown */}
              <div className="bg-[#080c16]/90 p-4 rounded-xl border border-white/5 space-y-3">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Daily Recommended Macros ({stats.goals[selectedGoal]?.title}):
                  </span>
                  <span className="text-xs font-bold text-emerald-400 font-mono">
                    {stats.activeTargetCalories} kcal total
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-[#0b101e] p-2.5 rounded-lg border border-indigo-500/20">
                    <p className="text-[11px] font-bold text-indigo-400 uppercase">🥩 Protein</p>
                    <p className="text-base font-black text-white font-mono mt-0.5">{stats.macros.protein.grams}g</p>
                    <p className="text-[10px] text-slate-400">{stats.macros.protein.percent}% of cals</p>
                  </div>

                  <div className="bg-[#0b101e] p-2.5 rounded-lg border border-amber-500/20">
                    <p className="text-[11px] font-bold text-amber-400 uppercase">🥑 Healthy Fats</p>
                    <p className="text-base font-black text-white font-mono mt-0.5">{stats.macros.fats.grams}g</p>
                    <p className="text-[10px] text-slate-400">{stats.macros.fats.percent}% of cals</p>
                  </div>

                  <div className="bg-[#0b101e] p-2.5 rounded-lg border border-emerald-500/20">
                    <p className="text-[11px] font-bold text-emerald-400 uppercase">🌾 Clean Carbs</p>
                    <p className="text-base font-black text-white font-mono mt-0.5">{stats.macros.carbs.grams}g</p>
                    <p className="text-[10px] text-slate-400">{stats.macros.carbs.percent}% of cals</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                  <span className="flex items-center gap-1.5 text-cyan-300 font-medium">
                    <Droplets size={14} className="text-cyan-400" />
                    Hydration Goal: <strong className="text-white font-mono">{stats.waterLiters} Liters</strong> / day
                  </span>
                  <span className="text-[11px] text-slate-500">Based on Mifflin-St Jeor formula</span>
                </div>
              </div>

              {/* Action Button: Navigate to Meal Plan */}
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('mealplan')}
                  className="btn-primary w-full py-3.5 text-sm flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>🍽️ Generate Meal Plan with This Target ({stats.activeTargetCalories} kcal)</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              )}
            </div>
          ) : (
            <div className="lg:col-span-7 flex flex-col items-center justify-center text-center p-8 border border-dashed border-slate-800 rounded-2xl text-slate-500">
              <Scale size={40} className="mb-2 text-slate-600" />
              <p>Please enter valid age, weight, and height to see full calorie details.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
