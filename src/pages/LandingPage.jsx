import {
  ScanBarcode,
  UtensilsCrossed,
  ShoppingCart,
  FlaskConical,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Activity,
  LayoutDashboard
} from 'lucide-react'
import CalorieCalculator from '../components/CalorieCalculator'

export default function LandingPage({ onNavigate }) {
  const features = [
    {
      page: 'scanner',
      icon: ScanBarcode,
      accent: 'green',
      title: 'Barcode Scanner',
      description: 'Scan any packaged food barcode for instant nutrition breakdown, Nutri-Score, and health ratings.'
    },
    {
      page: 'mealplan',
      icon: UtensilsCrossed,
      accent: 'orange',
      title: 'AI Meal Planner',
      description: 'Generate personalized multi-day Indian & global meal plans powered by Google Gemini AI.'
    },
    {
      page: 'analyzer',
      icon: FlaskConical,
      accent: 'green',
      title: 'Ingredient Analyzer',
      description: 'Detect hidden allergens, evaluate additive safety, and discover healthier ingredient swaps.'
    },
    {
      page: 'shopping',
      icon: ShoppingCart,
      accent: 'orange',
      title: 'Smart Shopping List',
      description: 'Automatically compile organized, category-grouped grocery checklists from your meal plans.'
    }
  ]

  const steps = [
    {
      num: '01',
      title: 'Scan Food Products',
      desc: 'Use your live camera or enter a barcode to pull verified nutritional facts from Open Food Facts.'
    },
    {
      num: '02',
      title: 'AI Health Analysis',
      desc: 'Gemini AI evaluates ingredients, flags allergens, and computes transparent health scores.'
    },
    {
      num: '03',
      title: 'Follow Custom Plans',
      desc: 'Get tailored meal schedules, daily macro targets, and ready-to-shop grocery lists.'
    }
  ]

  return (
    <div className="bg-white">
      {/* Split White & Green Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left White Column */}
            <div className="lg:col-span-6 space-y-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#16A765]/25 text-xs font-semibold text-[#128C54]">
                <span className="w-2 h-2 rounded-full bg-[#16A765] animate-pulse" />
                AI-Powered Nutrition & Meal Intelligence
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] font-display">
                Fresh, Smart <br />
                <span className="text-gradient-primary">Nutrition Planning</span>{' '}
                Made Effortless
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                Scan barcodes in seconds, analyze ingredient safety with Gemini AI, and build balanced weekly meal plans tailored to your body and calorie goals.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('mealplan')}
                  className="btn-orange sm:px-7 py-4 text-base group"
                >
                  <Sparkles size={18} />
                  Generate Meal Plan
                  <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('scanner')}
                  className="btn-primary sm:px-7 py-4 text-base"
                >
                  <ScanBarcode size={18} />
                  Scan Food Barcode
                </button>
              </div>

              {/* Quick Trust Highlights */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100 max-w-lg">
                <div>
                  <p className="text-lg font-extrabold text-slate-900 font-display flex items-center gap-1.5">
                    <ShieldCheck size={17} className="text-[#16A765]" />
                    Real API
                  </p>
                  <p className="text-xs text-slate-500">Open Food Facts</p>
                </div>
                <div>
                  <p className="text-lg font-extrabold text-slate-900 font-display flex items-center gap-1.5">
                    <Sparkles size={17} className="text-[#FF8A24]" />
                    Gemini AI
                  </p>
                  <p className="text-xs text-slate-500">Smart Meal Engine</p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('dashboard')}
                    className="text-left group cursor-pointer"
                  >
                    <p className="text-lg font-extrabold text-[#16A765] font-display flex items-center gap-1.5 group-hover:underline">
                      <LayoutDashboard size={17} />
                      Dashboard
                    </p>
                    <p className="text-xs text-slate-500">Track Your Macros</p>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Green Split Panel with Healthy Food Image */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl bg-gradient-to-br from-[#16A765] via-[#13975A] to-[#0D7E4A] p-6 sm:p-8 shadow-green-glow overflow-hidden">
                <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/10 pointer-events-none" />
                <div className="absolute -bottom-20 -left-16 w-56 h-56 rounded-full bg-[#FF8A24]/20 blur-2xl pointer-events-none" />

                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden bg-white shadow-2xl ring-4 ring-white/25">
                    <img
                      src="/images/hero-bowl.jpg"
                      alt="Fresh healthy balanced nutrition bowl"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Floating Nutrition Summary Strip */}
                  <div className="w-full max-w-md mt-5 grid grid-cols-3 gap-3">
                    <div className="bg-white/95 backdrop-blur rounded-xl p-3 text-center shadow-sm">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Health Score</p>
                      <p className="text-lg font-extrabold text-[#16A765] font-display">94/100</p>
                    </div>
                    <div className="bg-white/95 backdrop-blur rounded-xl p-3 text-center shadow-sm">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Macros</p>
                      <p className="text-sm font-extrabold text-slate-900 font-display mt-0.5">Balanced</p>
                    </div>
                    <div className="bg-white/95 backdrop-blur rounded-xl p-3 text-center shadow-sm">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">AI Ready</p>
                      <p className="text-sm font-extrabold text-[#FF8A24] font-display mt-0.5">7-Day Plan</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why FitFuel? Features Section (Light Grey Surface) */}
      <section className="bg-[#F7F9FB] py-20 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="badge-success">Complete Nutrition Toolkit</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-display">
              Everything You Need to Eat Better
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Four intelligent tools working seamlessly together to guide every grocery trip and daily meal.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon
              const isOrange = feature.accent === 'orange'
              return (
                <button
                  key={feature.page}
                  type="button"
                  onClick={() => onNavigate(feature.page)}
                  className="card text-left flex flex-col justify-between group hover:-translate-y-1.5 cursor-pointer"
                >
                  <div>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 ${
                        isOrange
                          ? 'bg-[#FFF4EB] text-[#FF8A24] border border-[#FF8A24]/25'
                          : 'bg-[#ECFDF5] text-[#16A765] border border-[#16A765]/25'
                      }`}
                    >
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 font-display group-hover:text-[#16A765] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-[#16A765]">
                    <span>Explore Tool</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section (White Surface) */}
      <section className="bg-white py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="badge-warning">Simple 3-Step Workflow</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-display">
              How FitFuel Works
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              From barcode scan to personalized weekly meal plan in under a minute.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <div
                key={step.num}
                className="card relative overflow-hidden p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#16A765] to-[#128C54] text-white font-extrabold font-display text-lg flex items-center justify-center shadow-green-glow">
                      {step.num}
                    </span>
                    <CheckCircle2 size={20} className={idx === 1 ? 'text-[#FF8A24]' : 'text-[#16A765]'} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2.5 font-display">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calorie & TDEE Calculator Section (Light Grey Surface) */}
      <section className="bg-[#F7F9FB] py-20">
        <CalorieCalculator onNavigate={onNavigate} />
      </section>
    </div>
  )
}
