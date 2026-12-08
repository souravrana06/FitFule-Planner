// Shared nutrition calculations & localStorage persistence helpers
// Keeps real session data in sync across Calculator, Dashboard, Scanner, Analyzer, and Meal Planner.

export const ACTIVITY_MULTIPLIERS = {
  sedentary: { factor: 1.2, label: 'Sedentary', desc: 'Little to no exercise, desk job' },
  light: { factor: 1.375, label: 'Lightly Active', desc: 'Light exercise 1-3 days/week' },
  moderate: { factor: 1.55, label: 'Moderately Active', desc: 'Moderate workout 3-5 days/week' },
  active: { factor: 1.725, label: 'Very Active', desc: 'Hard exercise 6-7 days/week' },
  extra: { factor: 1.9, label: 'Extremely Active', desc: 'Athlete or high physical job' }
};

export const DEFAULT_PROFILE = {
  gender: 'male',
  age: 25,
  weight: 70,
  height: 175,
  activity: 'moderate',
  selectedGoal: 'maintenance'
};

export function loadProfile() {
  try {
    const raw = localStorage.getItem('fitfuel_calorie_profile');
    if (!raw) return DEFAULT_PROFILE;
    return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile) {
  try {
    localStorage.setItem('fitfuel_calorie_profile', JSON.stringify(profile));
  } catch {
    // ignore storage errors
  }
}

export function computeNutritionStats(profile) {
  const w = parseFloat(profile.weight) || 0;
  const h = parseFloat(profile.height) || 0;
  const a = parseFloat(profile.age) || 0;

  if (w <= 0 || h <= 0 || a <= 0) {
    return null;
  }

  // Mifflin-St Jeor Equation
  let bmr = 10 * w + 6.25 * h - 5 * a;
  bmr += profile.gender === 'male' ? 5 : -161;

  const multiplier = ACTIVITY_MULTIPLIERS[profile.activity]?.factor || 1.2;
  const tdee = Math.round(bmr * multiplier);
  const roundedBmr = Math.round(bmr);

  const heightInMeters = h / 100;
  const bmi = parseFloat((w / (heightInMeters * heightInMeters)).toFixed(1));
  let bmiCategory = 'Normal';
  let bmiBadgeClass = 'badge-success';

  if (bmi < 18.5) {
    bmiCategory = 'Underweight';
    bmiBadgeClass = 'badge-warning';
  } else if (bmi >= 25 && bmi < 29.9) {
    bmiCategory = 'Overweight';
    bmiBadgeClass = 'badge-warning';
  } else if (bmi >= 30) {
    bmiCategory = 'Obese';
    bmiBadgeClass = 'badge-danger';
  }

  const goals = {
    weightLoss: {
      title: 'Weight Loss',
      mealGoal: 'lose weight',
      calories: Math.max(1200, tdee - 500),
      diff: '-500 kcal',
      rate: '~0.5 kg / week loss',
      accent: 'orange'
    },
    mildLoss: {
      title: 'Mild Loss',
      mealGoal: 'lose weight',
      calories: Math.max(1200, tdee - 250),
      diff: '-250 kcal',
      rate: '~0.25 kg / week loss',
      accent: 'orange'
    },
    maintenance: {
      title: 'Maintain Weight',
      mealGoal: 'maintain health',
      calories: tdee,
      diff: '0 kcal',
      rate: 'Keep current weight',
      accent: 'green'
    },
    leanGain: {
      title: 'Lean Muscle Gain',
      mealGoal: 'gain muscle',
      calories: tdee + 250,
      diff: '+250 kcal',
      rate: '~0.25 kg / week gain',
      accent: 'green'
    },
    weightGain: {
      title: 'Weight Gain',
      mealGoal: 'gain muscle',
      calories: tdee + 500,
      diff: '+500 kcal',
      rate: '~0.5 kg / week gain',
      accent: 'green'
    }
  };

  const activeTargetCalories = goals[profile.selectedGoal]?.calories || tdee;

  const proteinGrams = Math.round(w * 2.0);
  const proteinCalories = proteinGrams * 4;

  const fatCalories = Math.round(activeTargetCalories * 0.25);
  const fatGrams = Math.round(fatCalories / 9);

  const carbCalories = Math.max(0, activeTargetCalories - proteinCalories - fatCalories);
  const carbGrams = Math.round(carbCalories / 4);

  const waterLiters = ((w * 35) / 1000).toFixed(1);

  return {
    bmr: roundedBmr,
    tdee,
    bmi,
    bmiCategory,
    bmiBadgeClass,
    goals,
    activeTargetCalories,
    macros: {
      protein: {
        grams: proteinGrams,
        calories: proteinCalories,
        percent: Math.round((proteinCalories / activeTargetCalories) * 100)
      },
      carbs: {
        grams: carbGrams,
        calories: carbCalories,
        percent: Math.round((carbCalories / activeTargetCalories) * 100)
      },
      fats: {
        grams: fatGrams,
        calories: fatCalories,
        percent: Math.round((fatCalories / activeTargetCalories) * 100)
      }
    },
    waterLiters
  };
}

export function saveRecentScan(product) {
  if (!product) return;
  try {
    const existing = loadRecentScans();
    const filtered = existing.filter((p) => p.barcode !== product.barcode);
    const updated = [{ ...product, scannedAt: new Date().toISOString() }, ...filtered].slice(0, 6);
    localStorage.setItem('fitfuel_recent_scans', JSON.stringify(updated));
  } catch {
    // ignore
  }
}

export function loadRecentScans() {
  try {
    const raw = localStorage.getItem('fitfuel_recent_scans');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveLastAnalysis(analysis, ingredientsText = '') {
  if (!analysis) return;
  try {
    localStorage.setItem(
      'fitfuel_last_analysis',
      JSON.stringify({ analysis, ingredientsText, analyzedAt: new Date().toISOString() })
    );
  } catch {
    // ignore
  }
}

export function loadLastAnalysis() {
  try {
    const raw = localStorage.getItem('fitfuel_last_analysis');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveLastMealPlan(mealPlan, config) {
  if (!mealPlan) return;
  try {
    localStorage.setItem(
      'fitfuel_last_mealplan',
      JSON.stringify({ mealPlan, config, savedAt: new Date().toISOString() })
    );
  } catch {
    // ignore
  }
}

export function loadLastMealPlan() {
  try {
    const raw = localStorage.getItem('fitfuel_last_mealplan');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function loadShoppingItems() {
  try {
    const raw = localStorage.getItem('shoppingItems');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
