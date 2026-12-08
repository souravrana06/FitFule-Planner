import {
  Target,
  ScanBarcode,
  UtensilsCrossed,
  Cpu,
  Database,
  ShieldCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react'

export default function About({ onNavigate }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="badge-success">About FitFuel Planner</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-display">
          Smart Science for <span className="text-gradient-primary">Everyday Eating</span>
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          Your personal AI-powered nutrition companion, combining verified food databases with Gemini AI to make healthy choices effortless.
        </p>
      </div>

      {/* Mission Card */}
      <div className="bg-gradient-to-br from-[#16A765] to-[#0E8A52] text-white rounded-3xl p-7 sm:p-10 shadow-green-glow space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider">
          <Target size={14} />
          Our Mission
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
          Bridging Complex Nutrition Data & Real-Life Meals
        </h2>
        <p className="text-emerald-50 text-sm sm:text-base leading-relaxed max-w-3xl">
          FitFuel Planner empowers you to understand what goes into your food, spot allergens before buying, calculate accurate daily energy targets, and turn those goals into practical, delicious meal schedules.
        </p>
      </div>

      {/* Feature Pillars */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card space-y-4">
          <div className="w-11 h-11 rounded-xl bg-[#ECFDF5] text-[#16A765] flex items-center justify-center">
            <ScanBarcode size={22} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 font-display">Smart Food Scanning</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Scan or enter any food barcode to pull structured nutritional reports from Open Food Facts.
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 font-medium">
            {[
              'Complete macronutrient & calorie breakdown',
              'Dynamic 0–100 health score & Nutri-Score rating',
              'Automated safety & allergen detection',
              'Healthier ingredient swap suggestions'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#16A765] flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="card space-y-4">
          <div className="w-11 h-11 rounded-xl bg-[#FFF4EB] text-[#FF8A24] flex items-center justify-center">
            <UtensilsCrossed size={22} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 font-display">AI Meal Planning</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Generate personalized multi-day diet plans powered by Google Gemini AI.
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 font-medium">
            {[
              'Supports balanced, vegetarian, vegan, keto & low-carb diets',
              'Custom daily calorie & macronutrient targets',
              'Auto-compiled grocery shopping checklists',
              'Indian & regional cuisine meal schedules'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#FF8A24] flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="card space-y-6">
        <h2 className="text-xl font-bold text-slate-900 font-display flex items-center gap-2">
          <Cpu size={20} className="text-[#16A765]" />
          Technology Stack
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Frontend Engine</h3>
            <div className="flex flex-wrap gap-2">
              {['React 18', 'Vite', 'Tailwind CSS', 'html5-qrcode', 'Lucide Icons'].map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3.5 py-1.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-slate-800 font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Backend & AI Services</h3>
            <div className="flex flex-wrap gap-2">
              {['Node.js', 'Express.js', 'Google Gemini AI', 'Open Food Facts API'].map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3.5 py-1.5 rounded-xl bg-[#ECFDF5] border border-[#16A765]/20 text-[#128C54] font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Data & Privacy */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card space-y-4">
          <h2 className="text-lg font-bold text-slate-900 font-display flex items-center gap-2">
            <Database size={19} className="text-[#16A765]" />
            Data & AI Integrity
          </h2>
          <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <div className="bg-[#F7F9FB] p-3.5 rounded-xl border border-slate-200/80">
              <h4 className="font-bold text-slate-900 mb-0.5">Open Food Facts</h4>
              <p>Collaborative open database providing verified product nutrition facts and ingredient lists worldwide.</p>
            </div>
            <div className="bg-[#F7F9FB] p-3.5 rounded-xl border border-slate-200/80">
              <h4 className="font-bold text-slate-900 mb-0.5">Google Gemini AI</h4>
              <p>Powers personalized meal generation and granular ingredient safety evaluation.</p>
            </div>
          </div>
        </div>

        <div className="card space-y-4">
          <h2 className="text-lg font-bold text-slate-900 font-display flex items-center gap-2">
            <ShieldCheck size={19} className="text-[#16A765]" />
            Privacy Principles
          </h2>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-600 font-medium">
            <li className="flex gap-2.5 items-start">
              <CheckCircle2 size={17} className="text-[#16A765] flex-shrink-0 mt-0.5" />
              <span>Your meal plans, body metrics, and shopping lists stay locally in your browser session.</span>
            </li>
            <li className="flex gap-2.5 items-start">
              <CheckCircle2 size={17} className="text-[#16A765] flex-shrink-0 mt-0.5" />
              <span>No personal biometric profiles are uploaded or sold to third parties.</span>
            </li>
            <li className="flex gap-2.5 items-start">
              <CheckCircle2 size={17} className="text-[#16A765] flex-shrink-0 mt-0.5" />
              <span>All API requests run cleanly through secure HTTPS endpoints.</span>
            </li>
          </ul>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('mealplan')}
              className="btn-orange w-full py-3 text-xs mt-2"
            >
              <Sparkles size={15} />
              Start Planning Healthy Meals
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
