import { useState, useMemo, useEffect } from 'react'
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
  Sparkles,
  User
} from 'lucide-react'
import {
  ACTIVITY_MULTIPLIERS,
  loadProfile,
  saveProfile,
  computeNutritionStats
} from '../utils/nutritionStore'

export default function CalorieCalculator({ onNavigate }) {
  const initial = loadProfile()
  const [gender, setGender] = useState(initial.gender)
  const [age, setAge] = useState(initial.age)
  const [weight, setWeight] = useState(initial.weight)
  const [height, setHeight] = useState(initial.height)
  const [activity, setActivity] = useState(initial.activity)
  const [selectedGoal, setSelectedGoal] = useState(initial.selectedGoal)

  useEffect(() => {
    saveProfile({ gender, age, weight, height, activity, selectedGoal })
  }, [gender, age, weight, height, activity, selectedGoal])

  const stats = useMemo(() => {
    return computeNutritionStats({ gender, age, weight, height, activity, selectedGoal })
  }, [gender, age, weight, height, activity, selectedGoal])

  const goalIcons = {
    weightLoss: TrendingDown,
    mildLoss: TrendingDown,
    maintenance: Minus,
    leanGain: Dumbbell,
    weightGain: TrendingUp
  }

  return (
    <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-10 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#16A765]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#FF8A24]/5 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="text-center space-y-3 mb-10 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#16A765]/20 text-xs font-semibold text-[#128C54]">
            <Calculator size={14} />
            Scientific Calorie & TDEE Engine
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-display">
            Daily <span className="text-gradient-primary">Calorie & Macro</span> Calculator
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto text-sm leading-relaxed">
            Enter your age, gender, weight, and activity level to calculate your exact BMR, Maintenance Calories (TDEE), and personalized macronutrient breakdown.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 relative z-10">
          {/* Body Metrics Inputs (5 cols) */}
          <div className="lg:col-span-5 space-y-5 bg-[#F7F9FB] p-6 rounded-2xl border border-slate-200/80">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 font-display">
              <div className="w-8 h-8 rounded-lg bg-[#ECFDF5] text-[#16A765] flex items-center justify-center">
                <Scale size={17} />
              </div>
              Body Metrics
            </h3>

            {/* Gender Toggle */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Gender
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`py-2.5 px-4 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 cursor-pointer border ${
                    gender === 'male'
                      ? 'bg-[#16A765] text-white border-[#16A765] shadow-green-glow'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[#16A765]/40'
                  }`}
                >
                  <User size={15} />
                  Male
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`py-2.5 px-4 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 cursor-pointer border ${
                    gender === 'female'
                      ? 'bg-[#FF8A24] text-white border-[#FF8A24] shadow-orange-glow'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[#FF8A24]/40'
                  }`}
                >
                  <User size={15} />
                  Female
                </button>
              </div>
            </div>

            {/* Age & Weight */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Age (Years)
                </label>
                <input
                  type="number"
                  min="10"
                  max="100"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="input-field bg-white text-center font-bold text-slate-900"
                  placeholder="25"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Weight (KG)
                </label>
                <input
                  type="number"
                  min="20"
                  max="250"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="input-field bg-white text-center font-bold text-slate-900"
                  placeholder="70"
                />
              </div>
            </div>

            {/* Height */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Height (CM)
                </label>
                <span className="text-xs text-[#16A765] font-semibold font-mono">
                  {height > 0 ? `${Math.floor(height / 30.48)}' ${Math.round((height % 30.48) / 2.54)}"` : ''}
                </span>
              </div>
              <input
                type="number"
                min="100"
                max="250"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="input-field bg-white text-center font-bold text-slate-900"
                placeholder="175"
              />
            </div>

            {/* Activity Level */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Daily Activity Level
              </label>
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="input-field bg-white cursor-pointer text-sm font-medium"
              >
                {Object.entries(ACTIVITY_MULTIPLIERS).map(([key, val]) => (
                  <option key={key} value={key}>
                    {val.label} — {val.desc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results (7 cols) */}
          {stats ? (
            <div className="lg:col-span-7 space-y-6">
              {/* Top Metric Cards */}
              <div className="grid sm:grid-cols-3 gap-3.5">
                <div className="bg-gradient-to-br from-[#16A765] to-[#128C54] p-4 rounded-2xl text-white text-center shadow-green-glow">
                  <div className="flex items-center justify-center gap-1.5 text-emerald-100 text-xs font-bold uppercase tracking-wider mb-1">
                    <Flame size={15} />
                    Maintenance (TDEE)
                  </div>
                  <p className="text-3xl font-extrabold font-display">{stats.tdee}</p>
                  <p className="text-[11px] text-emerald-100 mt-0.5">kcal / day</p>
                </div>

                <div className="bg-[#F7F9FB] p-4 rounded-2xl border border-slate-200 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-[#16A765] text-xs font-bold uppercase tracking-wider mb-1">
                    <Activity size={15} />
                    BMR (Basal Rate)
                  </div>
                  <p className="text-3xl font-extrabold text-slate-900 font-display">{stats.bmr}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">rest burning / day</p>
                </div>

                <div className="bg-[#F7F9FB] p-4 rounded-2xl border border-slate-200 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-[#FF8A24] text-xs font-bold uppercase tracking-wider mb-1">
                    <Scale size={15} />
                    Body Mass (BMI)
                  </div>
                  <p className="text-3xl font-extrabold text-slate-900 font-display">{stats.bmi}</p>
                  <span className={`inline-block mt-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full ${stats.bmiBadgeClass}`}>
                    {stats.bmiCategory}
                  </span>
                </div>
              </div>

              {/* Goal Selection */}
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-[#FF8A24]" />
                  Select Your Target Goal
                </p>

                <div className="grid sm:grid-cols-3 gap-2.5">
                  {Object.entries(stats.goals).map(([key, goal]) => {
                    const Icon = goalIcons[key] || Minus
                    const isSelected = selectedGoal === key
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedGoal(key)}
                        className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#ECFDF5] border-[#16A765] shadow-sm ring-1 ring-[#16A765]/30'
                            : 'bg-[#F7F9FB] border-slate-200 hover:bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className={`text-xs font-bold ${isSelected ? 'text-[#128C54]' : 'text-slate-700'}`}>
                            {goal.title}
                          </span>
                          <Icon size={14} className={goal.accent === 'orange' ? 'text-[#FF8A24]' : 'text-[#16A765]'} />
                        </div>
                        <div className="text-lg font-extrabold text-slate-900 font-display">
                          {goal.calories} <span className="text-[11px] font-normal text-slate-500">kcal</span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{goal.rate}</div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Daily Macro Breakdown */}
              <div className="bg-[#F7F9FB] p-4 sm:p-5 rounded-2xl border border-slate-200/80 space-y-3.5">
                <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 pb-2.5">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Recommended Macros ({stats.goals[selectedGoal]?.title})
                  </span>
                  <span className="text-xs font-bold text-[#16A765] bg-[#ECFDF5] px-2.5 py-1 rounded-full">
                    {stats.activeTargetCalories} kcal / day
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <p className="text-[11px] font-bold text-[#16A765] uppercase">Protein</p>
                    <p className="text-lg font-extrabold text-slate-900 font-display mt-0.5">{stats.macros.protein.grams}g</p>
                    <p className="text-[10px] text-slate-500">{stats.macros.protein.percent}% of calories</p>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <p className="text-[11px] font-bold text-[#FF8A24] uppercase">Healthy Fats</p>
                    <p className="text-lg font-extrabold text-slate-900 font-display mt-0.5">{stats.macros.fats.grams}g</p>
                    <p className="text-[10px] text-slate-500">{stats.macros.fats.percent}% of calories</p>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <p className="text-[11px] font-bold text-emerald-700 uppercase">Clean Carbs</p>
                    <p className="text-lg font-extrabold text-slate-900 font-display mt-0.5">{stats.macros.carbs.grams}g</p>
                    <p className="text-[10px] text-slate-500">{stats.macros.carbs.percent}% of calories</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-1">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <Droplets size={15} className="text-[#16A765]" />
                    Hydration Goal: <strong className="text-slate-900">{stats.waterLiters} Liters</strong> / day
                  </span>
                  <span className="text-[11px] text-slate-400">Mifflin-St Jeor equation</span>
                </div>
              </div>

              {/* Action CTA */}
              {onNavigate && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('mealplan', {
                      calories: stats.activeTargetCalories,
                      health_goals: stats.goals[selectedGoal]?.mealGoal || 'maintain health'
                    })
                  }
                  className="btn-orange w-full py-3.5 text-sm group"
                >
                  <span>Generate AI Meal Plan with {stats.activeTargetCalories} kcal Target</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              )}
            </div>
          ) : (
            <div className="lg:col-span-7 flex flex-col items-center justify-center text-center p-8 border border-dashed border-slate-300 rounded-2xl text-slate-500">
              <Scale size={40} className="mb-2 text-slate-400" />
              <p className="text-sm font-medium">Please enter valid age, weight, and height to calculate your daily targets.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
