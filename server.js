import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const apiKey = (process.env.GOOGLE_API_KEY || '').trim();
if (!apiKey) {
  console.warn('⚠️ WARNING: GOOGLE_API_KEY is missing or empty in environment variables.');
}
const genAI = new GoogleGenerativeAI(apiKey);

// Helper function to handle 503 high demand spikes with fallback models and retry
async function generateContentWithFallback(prompt) {
  const models = ['gemini-2.5-flash', 'gemini-3.5-flash'];
  let lastError = null;

  for (const modelName of models) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (err) {
      lastError = err;
      console.warn(`[Gemini ${modelName} warning]:`, err.message);

      const isTemporary = err.message?.includes('503') || 
                          err.message?.includes('high demand') || 
                          err.message?.includes('429');

      if (isTemporary) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }
  }

  throw lastError || new Error('AI models are currently experiencing high demand. Please try again shortly.');
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

app.post('/api/barcode/lookup', async (req, res) => {
  try {
    const { barcode } = req.body;

    if (!barcode) {
      return res.status(400).json({ error: 'Barcode is required' });
    }

    const response = await axios.get(
      `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
    );

    if (response.data.status === 1) {
      const product = response.data.product;
      const nutritionData = {
        name: product.product_name || 'Unknown Product',
        barcode: barcode,
        brand: product.brands || 'Unknown Brand',
        nutrition: {
          calories: product.nutriments?.['energy-kcal'] || 'N/A',
          protein: product.nutriments?.proteins || 'N/A',
          carbs: product.nutriments?.carbohydrates || 'N/A',
          fat: product.nutriments?.fat || 'N/A',
          fiber: product.nutriments?.fiber || 'N/A',
          sodium: product.nutriments?.sodium || 'N/A'
        },
        ingredients: product.ingredients_text || 'Not available',
        allergens: product.allergens || 'Not listed',
        imageUrl: product.image_url || null,
        nutriscore: product.nutriscore_grade || 'Not rated',
        healthScore: calculateHealthScore(product)
      };

      return res.json({ success: true, data: nutritionData });
    } else {
      return res.status(404).json({
        success: false,
        error: 'Product not found in database'
      });
    }
  } catch (error) {
    console.error('Barcode lookup error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to lookup barcode'
    });
  }
});

app.post('/api/mealplan/generate', async (req, res) => {
  try {
    const {
      dietary_preferences,
      health_goals,
      cuisine = 'Indian',
      days = 7,
      calories = 2000
    } = req.body;

    if (!dietary_preferences || !health_goals) {
      return res.status(400).json({
        error: 'dietary_preferences and health_goals are required'
      });
    }

 const prompt = `
Generate a ${days}-day ${cuisine} meal plan.

Dietary Preference: ${dietary_preferences}
Health Goal: ${health_goals}
Daily Calories: ${calories}

Rules:
- Use foods commonly available in India.
- Include breakfast, lunch, dinner, and snacks.
- Match the selected cuisine and dietary preference.

Return ONLY valid JSON:

{
  "mealPlan": [
    {
      "day": 1,
      "meals": {
        "breakfast": "",
        "lunch": "",
        "dinner": "",
        "snacks": ""
      }
    }
  ],
  "nutritionTips": [],
  "shoppingList": []
}
`;

    const text = await generateContentWithFallback(prompt);

    let mealPlanData;

    try {
      const cleanedText = text
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();

      mealPlanData = JSON.parse(cleanedText);

      // Normalize if AI returned array or alternative key names
      if (Array.isArray(mealPlanData)) {
        mealPlanData = {
          mealPlan: mealPlanData,
          nutritionTips: [],
          shoppingList: []
        };
      } else if (mealPlanData && typeof mealPlanData === 'object') {
        if (!Array.isArray(mealPlanData.mealPlan)) {
          mealPlanData.mealPlan = mealPlanData.meals || mealPlanData.days || mealPlanData.plan || [];
        }
        if (!Array.isArray(mealPlanData.nutritionTips)) {
          mealPlanData.nutritionTips = [];
        }
        if (!Array.isArray(mealPlanData.shoppingList)) {
          mealPlanData.shoppingList = [];
        }
      }
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      console.log('Gemini Response:', text);

      mealPlanData = {
        mealPlan: [],
        nutritionTips: [],
        shoppingList: []
      };
    }

    res.json({
      success: true,
      data: mealPlanData,
      generatedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Meal Plan Error:', error);

    let errorMessage = error.message;
    if (errorMessage?.includes('503') || errorMessage?.includes('high demand')) {
      errorMessage = 'Gemini AI servers are temporarily experiencing high demand. Please try again in a few seconds.';
    }

    res.status(500).json({
      success: false,
      error: errorMessage
    });
  }
});

app.post('/api/ingredients/analyze', async (req, res) => {
  try {
    const { ingredients, allergies = [] } = req.body;

    if (!ingredients || ingredients.length === 0) {
      return res.status(400).json({ error: 'Ingredients array required' });
    }

    const prompt = `Analyze these ingredients: ${ingredients.join(', ')}
${allergies.length > 0 ? `User allergies: ${allergies.join(', ')}` : ''}

Return JSON: {healthRating: 1-10, summary: "...", allergens: [], alternatives: [{current, replacement}], warnings: []}`;

    const text = await generateContentWithFallback(prompt);

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const analysis = jsonMatch ? JSON.parse(jsonMatch[0]) : { error: 'Parse failed' };

    res.json({ success: true, data: analysis });
  } catch (error) {
    console.error('Analysis error:', error);

    let errorMessage = error.message;
    if (errorMessage?.includes('503') || errorMessage?.includes('high demand')) {
      errorMessage = 'Gemini AI servers are temporarily experiencing high demand. Please try again in a few seconds.';
    }

    res.status(500).json({
      success: false,
      error: errorMessage
    });
  }
});

function calculateHealthScore(product) {
  let score = 100;
  const cal = product.nutriments?.['energy-kcal'];
  if (cal && cal > 300) score -= 10;
  const sugar = product.nutriments?.sugars;
  if (sugar && sugar > 10) score -= 15;
  const sodium = product.nutriments?.sodium;
  if (sodium && sodium > 600) score -= 10;
  const satFat = product.nutriments?.['saturated-fat'];
  if (satFat && satFat > 5) score -= 10;
  const fiber = product.nutriments?.fiber;
  if (fiber && fiber > 3) score += 5;
  const protein = product.nutriments?.proteins;
  if (protein && protein > 5) score += 5;
  return Math.max(0, Math.min(100, score));
}

app.listen(PORT, () => {
  console.log(`🚀 Server on http://localhost:${PORT}`);
});