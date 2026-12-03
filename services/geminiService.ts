import {
  WeeklyPlan,
  UserPreferences,
  Meal,
  ChatMessage,
  PriceSentinelItem,
  DayPlan,
} from "../types";

interface LocalMealTemplate extends Omit<Meal, "id"> {
  tags: string[];
  allergens: string[];
  instructions: string[];
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const DAY_NAMES: Record<string, string[]> = {
  English: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  German: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"],
  Spanish: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"],
  French: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"],
  Italian: ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"],
  Portuguese: ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"],
  Dutch: ["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag", "Zondag"],
  Japanese: ["月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日", "日曜日"],
  Chinese: ["星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日"],
};

const MEAL_DATABASE: LocalMealTemplate[] = [
  // ================= BREAKFASTS =================
  {
    name: "Creamy Banana & Peanut Oats",
    type: "breakfast",
    description: "Warm rolled oats topped with sliced banana, cinnamon, and a spoon of peanut butter for slow-release energy.",
    cookingTimeMinutes: 7,
    difficulty: "Easy",
    macros: { protein: 16, carbs: 64, fats: 14, calories: 446 },
    tags: ["Vegetarian", "Vegan", "Dairy-Free"],
    allergens: ["peanuts", "nuts", "gluten"],
    ingredients: [
      { item: "Rolled Oats", amount: "80g", estimatedCost: 0.15, category: "Grains" },
      { item: "Banana", amount: "1 medium", estimatedCost: 0.25, category: "Produce" },
      { item: "Peanut Butter", amount: "1 tbsp", estimatedCost: 0.20, category: "Pantry" },
      { item: "Oat Milk", amount: "200ml", estimatedCost: 0.30, category: "Dairy" },
    ],
    instructions: [
      "Combine rolled oats, oat milk, and a pinch of salt in a small saucepan.",
      "Simmer over medium heat for 4–5 minutes, stirring occasionally until creamy.",
      "Slice the banana and fold half into the warm oats for natural sweetness.",
      "Serve in a bowl topped with remaining banana slices and peanut butter.",
    ],
  },
  {
    name: "Scrambled Eggs on Wholemeal Toast",
    type: "breakfast",
    description: "Fluffy high-protein scrambled eggs served on toasted wholegrain bread with chives and black pepper.",
    cookingTimeMinutes: 8,
    difficulty: "Easy",
    macros: { protein: 22, carbs: 32, fats: 16, calories: 360 },
    tags: ["Vegetarian"],
    allergens: ["eggs", "gluten", "dairy"],
    ingredients: [
      { item: "Eggs", amount: "3 large", estimatedCost: 0.75, category: "Protein" },
      { item: "Wholemeal Bread", amount: "2 slices", estimatedCost: 0.30, category: "Grains" },
      { item: "Butter", amount: "1 tsp", estimatedCost: 0.10, category: "Dairy" },
      { item: "Fresh Chives", amount: "1 tbsp", estimatedCost: 0.15, category: "Produce" },
    ],
    instructions: [
      "Crack the eggs into a bowl, add a pinch of salt and pepper, and whisk lightly.",
      "Toast two slices of wholemeal bread until golden brown.",
      "Melt butter in a non-stick pan over medium-low heat and pour in the eggs.",
      "Gently fold with a spatula until soft curds form, then serve over toast with chives.",
    ],
  },
  {
    name: "Greek Yogurt Berry & Seed Bowl",
    type: "breakfast",
    description: "Thick high-protein yogurt layered with frozen mixed berries, sunflower seeds, and a drizzle of honey.",
    cookingTimeMinutes: 4,
    difficulty: "Easy",
    macros: { protein: 20, carbs: 34, fats: 11, calories: 315 },
    tags: ["Vegetarian", "Gluten-Free"],
    allergens: ["dairy"],
    ingredients: [
      { item: "Greek Yogurt", amount: "200g", estimatedCost: 0.65, category: "Dairy" },
      { item: "Frozen Mixed Berries", amount: "80g", estimatedCost: 0.55, category: "Produce" },
      { item: "Sunflower Seeds", amount: "15g", estimatedCost: 0.15, category: "Pantry" },
      { item: "Honey", amount: "1 tsp", estimatedCost: 0.10, category: "Pantry" },
    ],
    instructions: [
      "Spoon Greek yogurt into a chilled bowl.",
      "Thaw frozen berries briefly or top directly for a refreshing crunch.",
      "Sprinkle sunflower seeds evenly over the bowl and drizzle with honey.",
    ],
  },
  {
    name: "Savory Spinach & Tomato Omelette",
    type: "breakfast",
    description: "Low-carb two-egg omelette folded around wilted baby spinach and diced cherry tomatoes.",
    cookingTimeMinutes: 10,
    difficulty: "Easy",
    macros: { protein: 19, carbs: 8, fats: 17, calories: 261 },
    tags: ["Vegetarian", "Gluten-Free", "Dairy-Free", "Keto", "Paleo"],
    allergens: ["eggs"],
    ingredients: [
      { item: "Eggs", amount: "3 large", estimatedCost: 0.75, category: "Protein" },
      { item: "Baby Spinach", amount: "50g", estimatedCost: 0.40, category: "Produce" },
      { item: "Cherry Tomatoes", amount: "60g", estimatedCost: 0.35, category: "Produce" },
      { item: "Olive Oil", amount: "1 tsp", estimatedCost: 0.10, category: "Pantry" },
    ],
    instructions: [
      "Heat olive oil in a frying pan over medium heat and sauté spinach and halved tomatoes for 2 minutes.",
      "Whisk eggs with salt, pepper, and paprika, then pour evenly over the vegetables.",
      "Cook undisturbed for 2 minutes until edges set, fold in half, and cook 1 minute more.",
    ],
  },
  {
    name: "Tofu Scramble with Turmeric & Peppers",
    type: "breakfast",
    description: "Plant-based protein scramble seasoned with turmeric, garlic, and diced bell pepper.",
    cookingTimeMinutes: 12,
    difficulty: "Medium",
    macros: { protein: 21, carbs: 14, fats: 13, calories: 257 },
    tags: ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Keto"],
    allergens: ["soy"],
    ingredients: [
      { item: "Firm Tofu", amount: "150g", estimatedCost: 0.85, category: "Protein" },
      { item: "Bell Pepper", amount: "0.5 medium", estimatedCost: 0.40, category: "Produce" },
      { item: "Olive Oil", amount: "1 tsp", estimatedCost: 0.10, category: "Pantry" },
      { item: "Turmeric & Garlic Powder", amount: "1 tsp", estimatedCost: 0.10, category: "Pantry" },
    ],
    instructions: [
      "Pat tofu dry and crumble it into bite-sized curds using a fork.",
      "Sauté diced bell pepper in olive oil for 3 minutes until tender.",
      "Add crumbled tofu, turmeric, garlic powder, salt, and pepper; stir-fry for 5 minutes until golden.",
    ],
  },
  {
    name: "Apple Cinnamon Chia Pudding",
    type: "breakfast",
    description: "Make-ahead chia pudding soaked overnight in plant milk with grated apple and cinnamon.",
    cookingTimeMinutes: 5,
    difficulty: "Easy",
    macros: { protein: 10, carbs: 38, fats: 12, calories: 300 },
    tags: ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Paleo"],
    allergens: [],
    ingredients: [
      { item: "Chia Seeds", amount: "30g", estimatedCost: 0.35, category: "Pantry" },
      { item: "Apple", amount: "1 medium", estimatedCost: 0.35, category: "Produce" },
      { item: "Almond Milk", amount: "200ml", estimatedCost: 0.35, category: "Dairy" },
      { item: "Cinnamon", amount: "0.5 tsp", estimatedCost: 0.05, category: "Pantry" },
    ],
    instructions: [
      "Whisk chia seeds, almond milk, and cinnamon in a jar or bowl.",
      "Chill in the refrigerator for at least 2 hours (or overnight) until thickened.",
      "Stir well and top with grated or diced fresh apple before serving.",
    ],
  },
  {
    name: "Cottage Cheese & Cucumber Rye Toast",
    type: "breakfast",
    description: "German-style student breakfast with protein-rich cottage cheese and crisp cucumber on rye bread.",
    cookingTimeMinutes: 5,
    difficulty: "Easy",
    macros: { protein: 23, carbs: 34, fats: 7, calories: 291 },
    tags: ["Vegetarian"],
    allergens: ["dairy", "gluten"],
    ingredients: [
      { item: "Cottage Cheese", amount: "150g", estimatedCost: 0.65, category: "Dairy" },
      { item: "Rye Bread", amount: "2 slices", estimatedCost: 0.30, category: "Grains" },
      { item: "Cucumber", amount: "80g", estimatedCost: 0.25, category: "Produce" },
      { item: "Black Pepper & Salt", amount: "1 pinch", estimatedCost: 0.05, category: "Pantry" },
    ],
    instructions: [
      "Toast the rye bread slices lightly if desired.",
      "Spread cottage cheese generously over each slice.",
      "Top with thinly sliced cucumber, cracked black pepper, and a pinch of salt.",
    ],
  },

  // ================= LUNCHES =================
  {
    name: "Red Lentil & Tomato Dahl",
    type: "lunch",
    description: "Budget powerhouse spiced red lentil stew served over steamed basmati rice.",
    cookingTimeMinutes: 20,
    difficulty: "Easy",
    macros: { protein: 24, carbs: 76, fats: 7, calories: 463 },
    tags: ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free"],
    allergens: [],
    ingredients: [
      { item: "Red Lentils", amount: "100g", estimatedCost: 0.40, category: "Protein" },
      { item: "Canned Chopped Tomatoes", amount: "200g", estimatedCost: 0.45, category: "Pantry" },
      { item: "Basmati Rice", amount: "75g", estimatedCost: 0.25, category: "Grains" },
      { item: "Onion & Curry Powder", amount: "1 small + 1 tsp", estimatedCost: 0.25, category: "Produce" },
    ],
    instructions: [
      "Rinse red lentils and basmati rice thoroughly under cold water.",
      "Sauté diced onion with curry powder in a pot for 3 minutes until fragrant.",
      "Add lentils, chopped tomatoes, and 350ml water; simmer for 15 minutes until thick.",
      "Cook rice separately for 12 minutes and serve hot topped with the dahl.",
    ],
  },
  {
    name: "Tuna & Sweetcorn Pasta Bowl",
    type: "lunch",
    description: "Fast student classic combining wholewheat pasta, flaky tuna, sweetcorn, and lemon herb dressing.",
    cookingTimeMinutes: 15,
    difficulty: "Easy",
    macros: { protein: 34, carbs: 66, fats: 9, calories: 481 },
    tags: ["Dairy-Free"],
    allergens: ["fish", "gluten"],
    ingredients: [
      { item: "Wholewheat Pasta", amount: "100g", estimatedCost: 0.30, category: "Grains" },
      { item: "Canned Tuna (in water)", amount: "1 can (120g)", estimatedCost: 1.15, category: "Protein" },
      { item: "Sweetcorn", amount: "70g", estimatedCost: 0.30, category: "Produce" },
      { item: "Olive Oil & Lemon", amount: "1 tbsp", estimatedCost: 0.15, category: "Pantry" },
    ],
    instructions: [
      "Boil pasta in salted water for 9–11 minutes until al dente, then drain.",
      "Drain canned tuna and sweetcorn thoroughly.",
      "Toss hot pasta with tuna, sweetcorn, olive oil, lemon juice, and black pepper.",
    ],
  },
  {
    name: "Chickpea & Spinach Quinoa Salad",
    type: "lunch",
    description: "Nutrient-dense grain bowl packed with roasted chickpeas, baby spinach, cucumber, and lemon dressing.",
    cookingTimeMinutes: 18,
    difficulty: "Easy",
    macros: { protein: 20, carbs: 58, fats: 12, calories: 420 },
    tags: ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free"],
    allergens: [],
    ingredients: [
      { item: "Canned Chickpeas", amount: "150g", estimatedCost: 0.55, category: "Protein" },
      { item: "Quinoa", amount: "70g", estimatedCost: 0.50, category: "Grains" },
      { item: "Baby Spinach", amount: "60g", estimatedCost: 0.45, category: "Produce" },
      { item: "Cucumber & Lemon", amount: "100g", estimatedCost: 0.35, category: "Produce" },
    ],
    instructions: [
      "Simmer rinsed quinoa in double its volume of salted water for 14 minutes.",
      "Drain and rinse chickpeas; toss with paprika and olive oil.",
      "Combine warm quinoa, chickpeas, spinach, and diced cucumber in a bowl with lemon juice.",
    ],
  },
  {
    name: "Grilled Chicken & Avocado Bowl",
    type: "lunch",
    description: "High-protein low-carb lunch bowl with pan-seared chicken breast, avocado, and crisp greens.",
    cookingTimeMinutes: 18,
    difficulty: "Medium",
    macros: { protein: 42, carbs: 11, fats: 22, calories: 410 },
    tags: ["Gluten-Free", "Dairy-Free", "Keto", "Paleo"],
    allergens: [],
    ingredients: [
      { item: "Chicken Breast", amount: "160g", estimatedCost: 1.65, category: "Protein" },
      { item: "Avocado", amount: "0.5 medium", estimatedCost: 0.75, category: "Produce" },
      { item: "Mixed Salad Greens", amount: "80g", estimatedCost: 0.55, category: "Produce" },
      { item: "Olive Oil & Herbs", amount: "1 tbsp", estimatedCost: 0.15, category: "Pantry" },
    ],
    instructions: [
      "Season chicken breast with salt, pepper, garlic powder, and dried oregano.",
      "Pan-sear in olive oil over medium-high heat for 5–6 minutes per side until cooked through.",
      "Rest for 3 minutes, slice thinly, and arrange over salad greens with sliced avocado.",
    ],
  },
  {
    name: "Mediterranean Feta & Bean Wrap",
    type: "lunch",
    description: "5-minute campus lunch wrap filled with white beans, crumbled feta, tomato, and oregano.",
    cookingTimeMinutes: 6,
    difficulty: "Easy",
    macros: { protein: 22, carbs: 54, fats: 14, calories: 430 },
    tags: ["Vegetarian"],
    allergens: ["dairy", "gluten"],
    ingredients: [
      { item: "Wholegrain Tortilla", amount: "1 large", estimatedCost: 0.40, category: "Grains" },
      { item: "White Beans (canned)", amount: "120g", estimatedCost: 0.45, category: "Protein" },
      { item: "Feta Cheese", amount: "50g", estimatedCost: 0.65, category: "Dairy" },
      { item: "Tomato & Lettuce", amount: "80g", estimatedCost: 0.40, category: "Produce" },
    ],
    instructions: [
      "Drain and rinse white beans, lightly mashing half with oregano and pepper.",
      "Spread beans down the center of the tortilla.",
      "Top with crumbled feta, diced tomato, and lettuce; roll tightly and slice in half.",
    ],
  },
  {
    name: "Egg Fried Rice with Frozen Peas",
    type: "lunch",
    description: "Takeout-style skillet fried rice using leftover rice, scrambled eggs, frozen peas, and soy sauce.",
    cookingTimeMinutes: 12,
    difficulty: "Easy",
    macros: { protein: 21, carbs: 64, fats: 13, calories: 457 },
    tags: ["Vegetarian", "Dairy-Free"],
    allergens: ["eggs", "soy", "gluten"],
    ingredients: [
      { item: "Cooked White Rice", amount: "200g", estimatedCost: 0.30, category: "Grains" },
      { item: "Eggs", amount: "2 large", estimatedCost: 0.50, category: "Protein" },
      { item: "Frozen Peas & Carrots", amount: "100g", estimatedCost: 0.35, category: "Produce" },
      { item: "Soy Sauce & Garlic", amount: "1 tbsp", estimatedCost: 0.15, category: "Pantry" },
    ],
    instructions: [
      "Heat oil in a wok or large skillet over high heat and stir-fry frozen peas and carrots for 3 minutes.",
      "Push veggies aside, crack in eggs, and scramble quickly.",
      "Add rice and soy sauce; toss vigorously for 3–4 minutes until hot and slightly crisp.",
    ],
  },
  {
    name: "Roasted Sweet Potato & Black Bean Bowl",
    type: "lunch",
    description: "Caramelized sweet potato cubes paired with spiced black beans, lime, and fresh coriander.",
    cookingTimeMinutes: 25,
    difficulty: "Medium",
    macros: { protein: 18, carbs: 72, fats: 8, calories: 432 },
    tags: ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free"],
    allergens: [],
    ingredients: [
      { item: "Sweet Potato", amount: "220g", estimatedCost: 0.65, category: "Produce" },
      { item: "Black Beans (canned)", amount: "150g", estimatedCost: 0.55, category: "Protein" },
      { item: "Olive Oil & Cumin", amount: "1 tbsp", estimatedCost: 0.15, category: "Pantry" },
      { item: "Lime", amount: "0.5 piece", estimatedCost: 0.25, category: "Produce" },
    ],
    instructions: [
      "Dice sweet potato into 2cm cubes, toss with olive oil, cumin, and salt.",
      "Roast at 200°C (or pan-fry covered) for 18–20 minutes until tender and browned.",
      "Warm drained black beans in a pan and serve together with a squeeze of fresh lime.",
    ],
  },

  // ================= DINNERS =================
  {
    name: "Garlic Tomato & Basil Spaghetti",
    type: "dinner",
    description: "Classic budget Italian pasta simmered in a rich garlic-tomato sauce with olive oil.",
    cookingTimeMinutes: 16,
    difficulty: "Easy",
    macros: { protein: 15, carbs: 78, fats: 10, calories: 462 },
    tags: ["Vegetarian", "Vegan", "Dairy-Free"],
    allergens: ["gluten"],
    ingredients: [
      { item: "Spaghetti", amount: "110g", estimatedCost: 0.25, category: "Grains" },
      { item: "Passata (Tomato Sauce)", amount: "200ml", estimatedCost: 0.45, category: "Pantry" },
      { item: "Garlic & Onion", amount: "2 cloves + 0.5 onion", estimatedCost: 0.20, category: "Produce" },
      { item: "Olive Oil & Dried Basil", amount: "1 tbsp", estimatedCost: 0.15, category: "Pantry" },
    ],
    instructions: [
      "Boil spaghetti in generously salted water until al dente, reserving 50ml pasta water.",
      "Sauté minced garlic and diced onion in olive oil over medium heat for 3 minutes.",
      "Pour in passata and dried basil; simmer for 8 minutes and season with salt.",
      "Toss pasta and splash of pasta water into the sauce until glossy.",
    ],
  },
  {
    name: "Chicken & Broccoli Stir-Fry",
    type: "dinner",
    description: "High-protein weeknight stir-fry with seared chicken strips, crisp broccoli florets, and ginger-garlic glaze.",
    cookingTimeMinutes: 18,
    difficulty: "Medium",
    macros: { protein: 40, carbs: 48, fats: 11, calories: 451 },
    tags: ["Dairy-Free"],
    allergens: ["soy", "gluten"],
    ingredients: [
      { item: "Chicken Breast", amount: "160g", estimatedCost: 1.65, category: "Protein" },
      { item: "Broccoli", amount: "150g", estimatedCost: 0.60, category: "Produce" },
      { item: "Jasmine Rice", amount: "75g", estimatedCost: 0.25, category: "Grains" },
      { item: "Soy Sauce & Ginger", amount: "1.5 tbsp", estimatedCost: 0.20, category: "Pantry" },
    ],
    instructions: [
      "Cook jasmine rice according to package directions.",
      "Slice chicken into thin strips and stir-fry in a hot oiled pan for 5 minutes.",
      "Add broccoli florets and 2 tbsp water; cover for 3 minutes until bright green.",
      "Stir in soy sauce and grated ginger, toss for 1 minute, and serve over rice.",
    ],
  },
  {
    name: "Baked Jacket Potato with Chili Beans",
    type: "dinner",
    description: "Comforting oven-baked potato loaded with smoky kidney beans in tomato chili sauce.",
    cookingTimeMinutes: 35,
    difficulty: "Easy",
    macros: { protein: 19, carbs: 74, fats: 6, calories: 426 },
    tags: ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free"],
    allergens: [],
    ingredients: [
      { item: "Baking Potato", amount: "280g", estimatedCost: 0.45, category: "Produce" },
      { item: "Kidney Beans (canned)", amount: "160g", estimatedCost: 0.55, category: "Protein" },
      { item: "Tomato Paste & Chili", amount: "2 tbsp", estimatedCost: 0.25, category: "Pantry" },
      { item: "Spring Onion", amount: "1 stalk", estimatedCost: 0.15, category: "Produce" },
    ],
    instructions: [
      "Prick the potato with a fork and bake at 200°C for 35 minutes (or microwave 8 minutes for speed).",
      "Simmer kidney beans with tomato paste, chili flakes, and a splash of water for 6 minutes.",
      "Slice open the hot potato, fluff the center, and pile the chili beans on top.",
    ],
  },
  {
    name: "Crispy Tofu & Vegetable Coconut Curry",
    type: "dinner",
    description: "Creamy student-friendly yellow curry with golden tofu, carrots, and peas over rice.",
    cookingTimeMinutes: 22,
    difficulty: "Medium",
    macros: { protein: 24, carbs: 62, fats: 17, calories: 497 },
    tags: ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free"],
    allergens: ["soy"],
    ingredients: [
      { item: "Firm Tofu", amount: "160g", estimatedCost: 0.90, category: "Protein" },
      { item: "Light Coconut Milk", amount: "150ml", estimatedCost: 0.60, category: "Pantry" },
      { item: "Carrots & Frozen Peas", amount: "120g", estimatedCost: 0.40, category: "Produce" },
      { item: "Basmati Rice", amount: "75g", estimatedCost: 0.25, category: "Grains" },
    ],
    instructions: [
      "Cube tofu and pan-fry in oil for 5–6 minutes until crisp on all sides.",
      "Add sliced carrots and curry paste/powder; cook for 2 minutes.",
      "Pour in coconut milk and peas; simmer for 10 minutes until thickened.",
      "Serve hot alongside steamed basmati rice.",
    ],
  },
  {
    name: "Pan-Seared Salmon & Roasted Zucchini",
    type: "dinner",
    description: "Omega-3 rich salmon fillet with lemon-herb zucchini and garlic green beans.",
    cookingTimeMinutes: 20,
    difficulty: "Medium",
    macros: { protein: 36, carbs: 10, fats: 22, calories: 382 },
    tags: ["Gluten-Free", "Dairy-Free", "Keto", "Paleo"],
    allergens: ["fish"],
    ingredients: [
      { item: "Salmon Fillet (frozen)", amount: "150g", estimatedCost: 2.10, category: "Protein" },
      { item: "Zucchini", amount: "180g", estimatedCost: 0.55, category: "Produce" },
      { item: "Green Beans", amount: "100g", estimatedCost: 0.45, category: "Produce" },
      { item: "Olive Oil & Lemon", amount: "1 tbsp", estimatedCost: 0.20, category: "Pantry" },
    ],
    instructions: [
      "Pat thawed salmon dry and season with salt, pepper, and lemon zest.",
      "Sauté sliced zucchini and green beans in olive oil for 6–7 minutes until tender-crisp.",
      "Sear salmon skin-side down for 4 minutes, flip, and cook 3 minutes more.",
    ],
  },
  {
    name: "Cheesy Broccoli & Pasta Bake",
    type: "dinner",
    description: "Hearty baked penne folded with tender broccoli and a quick cheddar-milk sauce.",
    cookingTimeMinutes: 25,
    difficulty: "Medium",
    macros: { protein: 25, carbs: 68, fats: 17, calories: 525 },
    tags: ["Vegetarian"],
    allergens: ["dairy", "gluten"],
    ingredients: [
      { item: "Penne Pasta", amount: "100g", estimatedCost: 0.25, category: "Grains" },
      { item: "Broccoli", amount: "140g", estimatedCost: 0.55, category: "Produce" },
      { item: "Cheddar Cheese", amount: "55g", estimatedCost: 0.65, category: "Dairy" },
      { item: "Milk", amount: "120ml", estimatedCost: 0.15, category: "Dairy" },
    ],
    instructions: [
      "Boil penne for 8 minutes, adding broccoli florets for the final 3 minutes; drain.",
      "Warm milk in the same pot, stir in grated cheddar until smooth, and season with nutmeg and pepper.",
      "Combine pasta, broccoli, and cheese sauce; broil for 5 minutes until golden on top.",
    ],
  },
  {
    name: "Turkish Lentil Soup & Crusty Bread",
    type: "dinner",
    description: "Velvety blended red lentil soup with cumin, lemon, and warm crusty bread for dipping.",
    cookingTimeMinutes: 22,
    difficulty: "Easy",
    macros: { protein: 20, carbs: 66, fats: 7, calories: 407 },
    tags: ["Vegetarian", "Vegan", "Dairy-Free"],
    allergens: ["gluten"],
    ingredients: [
      { item: "Red Lentils", amount: "90g", estimatedCost: 0.35, category: "Protein" },
      { item: "Carrot & Onion", amount: "120g", estimatedCost: 0.30, category: "Produce" },
      { item: "Vegetable Stock Cube", amount: "1 cube", estimatedCost: 0.10, category: "Pantry" },
      { item: "Crusty Bread Roll", amount: "1 piece", estimatedCost: 0.35, category: "Grains" },
    ],
    instructions: [
      "Sauté chopped onion and carrot in a splash of oil with cumin for 4 minutes.",
      "Add rinsed lentils and 500ml vegetable stock; simmer 15 minutes until soft.",
      "Blend smooth (or mash lightly), finish with lemon juice, and serve with bread.",
    ],
  },
];

const COMMUNITY_RECIPES_DB = [
  {
    id: "comm-1",
    name: "Spaghetti Aglio e Olio",
    author: "STUDENTCHEF",
    likes: 460,
    costPerServing: 0.85,
    description: "A quick and easy Italian classic using basic pantry items: garlic, olive oil, chili flakes, and parsley.",
    type: "dinner",
    cookingTimeMinutes: 12,
    macros: { protein: 13, carbs: 74, fats: 14, calories: 474 },
    ingredients: [
      { item: "Spaghetti", amount: "120g", estimatedCost: 0.25, category: "Grains" },
      { item: "Garlic", amount: "3 cloves", estimatedCost: 0.15, category: "Produce" },
      { item: "Olive Oil", amount: "2 tbsp", estimatedCost: 0.30, category: "Pantry" },
      { item: "Chili Flakes & Parsley", amount: "1 tsp", estimatedCost: 0.15, category: "Produce" },
    ],
    instructions: [
      "Boil spaghetti in salted water until al dente, reserving half a cup of starchy pasta water.",
      "Gently sizzle thinly sliced garlic and chili flakes in olive oil over low heat until fragrant (do not burn).",
      "Toss spaghetti and a splash of pasta water into the pan until emulsified and glossy.",
      "Finish with chopped parsley and cracked black pepper.",
    ],
  },
  {
    id: "comm-2",
    name: "Simple Red Lentil Dahl",
    author: "BUDGETEATS",
    likes: 820,
    costPerServing: 0.65,
    description: "A nutritious and filling vegan meal made with cheap red lentils, tomatoes, and warm spices.",
    type: "lunch",
    cookingTimeMinutes: 20,
    macros: { protein: 22, carbs: 64, fats: 6, calories: 398 },
    ingredients: [
      { item: "Red Lentils", amount: "100g", estimatedCost: 0.35, category: "Protein" },
      { item: "Chopped Tomatoes", amount: "150g", estimatedCost: 0.20, category: "Pantry" },
      { item: "Curry Powder & Onion", amount: "1 tsp + 0.5 onion", estimatedCost: 0.10, category: "Produce" },
    ],
    instructions: [
      "Rinse lentils until water runs clear.",
      "Sweat diced onion with curry powder for 3 minutes.",
      "Add lentils, tomatoes, and 350ml water; simmer 15 minutes until creamy.",
    ],
  },
  {
    id: "comm-3",
    name: "Budget Tuna Pasta Bake",
    author: "PANTRYPRO",
    likes: 310,
    costPerServing: 1.10,
    description: "Hearty oven-baked pasta using affordable canned tuna, tomato sauce, and melted cheese.",
    type: "dinner",
    cookingTimeMinutes: 25,
    macros: { protein: 32, carbs: 62, fats: 12, calories: 484 },
    ingredients: [
      { item: "Penne Pasta", amount: "100g", estimatedCost: 0.25, category: "Grains" },
      { item: "Canned Tuna", amount: "100g", estimatedCost: 0.55, category: "Protein" },
      { item: "Tomato Sauce", amount: "150ml", estimatedCost: 0.20, category: "Pantry" },
      { item: "Grated Cheese", amount: "30g", estimatedCost: 0.10, category: "Dairy" },
    ],
    instructions: [
      "Cook penne 2 minutes shy of package time and drain.",
      "Mix pasta, flaked tuna, and tomato sauce in an oven-safe dish.",
      "Top with grated cheese and bake at 200°C for 12 minutes until bubbling.",
    ],
  },
  {
    id: "comm-4",
    name: "5-Minute Peanut Noodles",
    author: "DORMCOOK",
    likes: 540,
    costPerServing: 0.95,
    description: "Silky soy-peanut sauce tossed with instant noodles (discarding the flavor packet) and frozen peas.",
    type: "lunch",
    cookingTimeMinutes: 6,
    macros: { protein: 18, carbs: 66, fats: 16, calories: 480 },
    ingredients: [
      { item: "Wheat Noodles", amount: "100g", estimatedCost: 0.35, category: "Grains" },
      { item: "Peanut Butter", amount: "1.5 tbsp", estimatedCost: 0.25, category: "Pantry" },
      { item: "Soy Sauce & Lime", amount: "1 tbsp", estimatedCost: 0.15, category: "Pantry" },
      { item: "Frozen Peas", amount: "70g", estimatedCost: 0.20, category: "Produce" },
    ],
    instructions: [
      "Boil noodles and frozen peas together for 4 minutes; save 3 tbsp cooking water.",
      "Whisk peanut butter, soy sauce, lime juice, and hot cooking water into a smooth sauce.",
      "Toss drained noodles and peas in the sauce and serve immediately.",
    ],
  },
  {
    id: "comm-5",
    name: "Crispy Chickpea Wraps",
    author: "VEGGIEHACK",
    likes: 390,
    costPerServing: 1.05,
    description: "Smoky pan-crisped chickpeas wrapped with yogurt-garlic sauce and shredded cabbage.",
    type: "lunch",
    cookingTimeMinutes: 12,
    macros: { protein: 19, carbs: 56, fats: 11, calories: 399 },
    ingredients: [
      { item: "Canned Chickpeas", amount: "130g", estimatedCost: 0.45, category: "Protein" },
      { item: "Tortilla Wrap", amount: "1 large", estimatedCost: 0.30, category: "Grains" },
      { item: "Plain Yogurt & Garlic", amount: "2 tbsp", estimatedCost: 0.15, category: "Dairy" },
      { item: "Shredded Cabbage", amount: "60g", estimatedCost: 0.15, category: "Produce" },
    ],
    instructions: [
      "Pat chickpeas dry and fry with paprika and oil for 6 minutes until crispy.",
      "Stir minced garlic and salt into plain yogurt.",
      "Assemble wrap with yogurt sauce, cabbage, and warm chickpeas.",
    ],
  },
  {
    id: "comm-6",
    name: "Exam-Night Overnight Oats",
    author: "STUDYFUEL",
    likes: 615,
    costPerServing: 0.70,
    description: "Zero-morning-effort breakfast jar with oats, cocoa powder, yogurt, and banana.",
    type: "breakfast",
    cookingTimeMinutes: 4,
    macros: { protein: 17, carbs: 58, fats: 8, calories: 372 },
    ingredients: [
      { item: "Rolled Oats", amount: "75g", estimatedCost: 0.15, category: "Grains" },
      { item: "Yogurt", amount: "100g", estimatedCost: 0.25, category: "Dairy" },
      { item: "Banana", amount: "1 piece", estimatedCost: 0.20, category: "Produce" },
      { item: "Cocoa Powder", amount: "1 tsp", estimatedCost: 0.10, category: "Pantry" },
    ],
    instructions: [
      "Combine oats, yogurt, 100ml milk/water, and cocoa powder in a jar.",
      "Refrigerate overnight (or at least 4 hours).",
      "Top with sliced banana right before heading to lecture.",
    ],
  },
];

const PRICE_CATALOG: Record<string, { avg: number; trend: "up" | "down" | "stable" }> = {
  "oat milk": { avg: 1.19, trend: "down" },
  milk: { avg: 1.09, trend: "stable" },
  eggs: { avg: 2.29, trend: "up" },
  avocado: { avg: 1.49, trend: "down" },
  avocados: { avg: 1.49, trend: "down" },
  oats: { avg: 0.79, trend: "stable" },
  "rolled oats": { avg: 0.79, trend: "stable" },
  banana: { avg: 1.29, trend: "stable" },
  bananas: { avg: 1.29, trend: "stable" },
  pasta: { avg: 0.89, trend: "down" },
  spaghetti: { avg: 0.89, trend: "down" },
  rice: { avg: 1.49, trend: "stable" },
  chicken: { avg: 4.99, trend: "up" },
  "chicken breast": { avg: 4.99, trend: "up" },
  tofu: { avg: 1.99, trend: "down" },
  lentils: { avg: 1.39, trend: "stable" },
  "red lentils": { avg: 1.39, trend: "stable" },
  chickpeas: { avg: 0.89, trend: "stable" },
  broccoli: { avg: 1.29, trend: "down" },
  spinach: { avg: 1.49, trend: "stable" },
  tomatoes: { avg: 1.79, trend: "up" },
  potatoes: { avg: 1.99, trend: "down" },
  bread: { avg: 1.49, trend: "stable" },
  yogurt: { avg: 1.19, trend: "stable" },
  "greek yogurt": { avg: 1.49, trend: "stable" },
  cheese: { avg: 2.49, trend: "up" },
  butter: { avg: 2.19, trend: "up" },
  tuna: { avg: 1.39, trend: "stable" },
  salmon: { avg: 4.79, trend: "up" },
  "olive oil": { avg: 6.49, trend: "up" },
  "peanut butter": { avg: 2.29, trend: "stable" },
  coffee: { avg: 5.49, trend: "up" },
  apples: { avg: 1.89, trend: "down" },
};

function matchesPreferences(meal: LocalMealTemplate, prefs: UserPreferences): boolean {
  for (const diet of prefs.dietaryRestrictions) {
    if (!meal.tags.includes(diet)) return false;
  }

  for (const allergy of prefs.allergies) {
    const key = allergy.trim().toLowerCase();
    if (!key) continue;
    if (meal.allergens.some((a) => a.includes(key) || key.includes(a))) return false;
    if (meal.ingredients.some((i) => i.item.toLowerCase().includes(key))) return false;
  }

  return true;
}

export const getLivePriceEstimate = async (
  itemName: string,
  location: string
): Promise<Partial<PriceSentinelItem>> => {
  await delay(350);
  const normalized = itemName.trim().toLowerCase();

  let match = PRICE_CATALOG[normalized];
  if (!match) {
    const partialKey = Object.keys(PRICE_CATALOG).find(
      (k) => normalized.includes(k) || k.includes(normalized)
    );
    if (partialKey) match = PRICE_CATALOG[partialKey];
  }

  let marketAverage: number;
  let aiTrend: "up" | "down" | "stable";

  if (match) {
    marketAverage = match.avg;
    aiTrend = match.trend;
  } else {
    let hash = 0;
    for (let i = 0; i < normalized.length; i++) {
      hash = (hash * 31 + normalized.charCodeAt(i)) % 1000;
    }
    marketAverage = Number((0.99 + (hash % 350) / 100).toFixed(2));
    const trends: ("up" | "down" | "stable")[] = ["down", "stable", "up"];
    aiTrend = trends[hash % 3];
  }

  const encodedItem = encodeURIComponent(itemName.trim());
  const cityLabel = location || "Germany";
  const encodedShoppingQuery = encodeURIComponent(`${itemName.trim()} grocery price ${cityLabel}`);

  return {
    marketAverage,
    aiTrend,
    sources: [
      {
        title: `Local Prices (${cityLabel})`,
        uri: `https://www.google.com/search?tbm=shop&q=${encodedShoppingQuery}`,
      },
      {
        title: `Open Food Facts`,
        uri: `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodedItem}&search_simple=1&action=process`,
      },
    ],
    lastUpdated: new Date().toLocaleDateString(),
  };
};

export const generateWeeklyPlan = async (prefs: UserPreferences): Promise<WeeklyPlan> => {
  await delay(700);

  const dayNames = DAY_NAMES[prefs.language] || DAY_NAMES.English;

  const pickPool = (type: "breakfast" | "lunch" | "dinner") => {
    const strict = MEAL_DATABASE.filter((m) => m.type === type && matchesPreferences(m, prefs));
    if (strict.length > 0) return strict;
    return MEAL_DATABASE.filter((m) => m.type === type);
  };

  const sortByBudgetAndSkill = (pool: LocalMealTemplate[]) => {
    const mealCost = (m: LocalMealTemplate) =>
      m.ingredients.reduce((s, ing) => s + ing.estimatedCost, 0);

    return [...pool].sort((a, b) => {
      if (prefs.cookingSkill === "Beginner" && a.difficulty !== b.difficulty) {
        return a.difficulty === "Easy" ? -1 : 1;
      }
      return mealCost(a) - mealCost(b);
    });
  };

  const breakfasts = sortByBudgetAndSkill(pickPool("breakfast"));
  const lunches = sortByBudgetAndSkill(pickPool("lunch"));
  const dinners = sortByBudgetAndSkill(pickPool("dinner"));

  const seed = Math.floor(Math.random() * 7);

  const rawDays: DayPlan[] = dayNames.map((day, idx) => {
    const b = breakfasts[(idx + seed) % breakfasts.length];
    const l = lunches[(idx + seed * 2) % lunches.length];
    const d = dinners[(idx + seed * 3) % dinners.length];

    const meals: Meal[] = [b, l, d].map((tpl, mIdx) => ({
      id: `d${idx}-m${mIdx}-${tpl.name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8)}`,
      name: tpl.name,
      type: tpl.type,
      description: tpl.description,
      macros: { ...tpl.macros },
      ingredients: tpl.ingredients.map((ing) => ({ ...ing })),
      cookingTimeMinutes: tpl.cookingTimeMinutes,
      difficulty: tpl.difficulty,
      instructions: [...tpl.instructions],
    }));

    const totalCost = Number(
      meals
        .reduce(
          (sum, meal) => sum + meal.ingredients.reduce((iSum, ing) => iSum + ing.estimatedCost, 0),
          0
        )
        .toFixed(2)
    );
    const totalCalories = meals.reduce((sum, meal) => sum + meal.macros.calories, 0);

    return { day, meals, totalCost, totalCalories };
  });

  let totalWeeklyCost = Number(
    rawDays.reduce((sum, d) => sum + d.totalCost, 0).toFixed(2)
  );

  if (totalWeeklyCost > prefs.budget && prefs.budget > 12) {
    const scale = (prefs.budget * 0.94) / totalWeeklyCost;
    rawDays.forEach((day) => {
      day.meals.forEach((meal) => {
        meal.ingredients.forEach((ing) => {
          ing.estimatedCost = Number(Math.max(0.05, ing.estimatedCost * scale).toFixed(2));
        });
      });
      day.totalCost = Number(
        day.meals
          .reduce(
            (s, m) => s + m.ingredients.reduce((is, i) => is + i.estimatedCost, 0),
            0
          )
          .toFixed(2)
      );
    });
    totalWeeklyCost = Number(rawDays.reduce((sum, d) => sum + d.totalCost, 0).toFixed(2));
  }

  return {
    days: rawDays,
    totalWeeklyCost,
    generatedDate: new Date().toLocaleDateString(),
  };
};

export const getRecipeDetails = async (
  mealName: string,
  _prefs: UserPreferences
): Promise<Partial<Meal>> => {
  await delay(200);
  const target = mealName.trim().toLowerCase();

  const fromMeals = MEAL_DATABASE.find((m) => m.name.toLowerCase() === target);
  if (fromMeals) return { instructions: fromMeals.instructions };

  const fromCommunity = COMMUNITY_RECIPES_DB.find((r) => r.name.toLowerCase() === target);
  if (fromCommunity) return { instructions: fromCommunity.instructions };

  return {
    instructions: [
      "Prep and chop all fresh ingredients before heating your pan.",
      "Cook your base grain or pasta in salted water until tender.",
      "Sauté aromatics and protein over medium heat until cooked through.",
      "Combine everything, season to taste, and serve warm.",
    ],
  };
};

export const suggestCommunityRecipes = async (_prefs: UserPreferences): Promise<any[]> => {
  await delay(250);
  return COMMUNITY_RECIPES_DB;
};

export const getChatResponse = async (
  _history: ChatMessage[],
  newMessage: string,
  prefs: UserPreferences
): Promise<string> => {
  await delay(400);
  const q = newMessage.toLowerCase();
  const dailyBudget = (prefs.budget / 7).toFixed(2);
  const dietNote =
    prefs.dietaryRestrictions.length > 0
      ? ` Given your ${prefs.dietaryRestrictions.join(", ")} preference, prioritize plant-compatible options.`
      : "";

  if (q.includes("protein") || q.includes("muscle") || q.includes("gym")) {
    return `On a €${prefs.budget}/week budget (~€${dailyBudget}/day), the highest protein-per-euro staples in ${prefs.location || "Europe"} are red lentils (~24g protein/100g for €0.35), canned tuna, eggs, quark/cottage cheese, and firm tofu. Aim for 20–30g of protein per meal by pairing legumes with grains like rice or oats.${dietNote}`;
  }

  if (q.includes("prep") || q.includes("quick") || q.includes("time") || q.includes("fast")) {
    return `For ${prefs.cookingSkill.toLowerCase()}-level student meal prep, batch-cook one grain (rice or pasta) and one protein (lentil dahl, roasted chickpeas, or seasoned chicken) on Sunday in 35 minutes. Portion into 4 containers—you'll cut weeknight cooking to under 10 minutes and eliminate impulse takeout.`;
  }

  if (q.includes("brain") || q.includes("study") || q.includes("exam") || q.includes("energy")) {
    return `For steady exam focus without sugar crashes, combine slow-release carbs (rolled oats, rye bread, sweet potato) with omega-3s and micronutrients (eggs, salmon, walnuts, frozen berries, spinach). Skip heavy fried lunches before lectures—opt for a chickpea quinoa bowl or lentil soup instead.`;
  }

  if (q.includes("macro") || q.includes("balance") || q.includes("calorie")) {
    return `A practical student macro target for "${prefs.goals}" is roughly 45–50% complex carbs (energy for lectures), 25–30% protein (satiety & recovery), and 20–25% healthy fats (olive oil, nuts, avocado). Generate a weekly plan in the Planner tab to visualize your exact daily breakdown in the Nutrition Charts.`;
  }

  if (q.includes("budget") || q.includes("cheap") || q.includes("save") || q.includes("money")) {
    return `With €${prefs.budget}/week (€${dailyBudget}/day), three habits save 30% immediately: (1) buy frozen vegetables and berries instead of fresh out-of-season produce, (2) base 3–4 dinners on dry lentils, beans, or oats, and (3) track staple swings in the Price Radar tab before shopping.`;
  }

  return `Great question! With your €${prefs.budget}/week budget in ${prefs.location || "your area"} (${prefs.cookingSkill} skill level), I recommend building meals around 3–4 versatile staples—oats, lentils, eggs/tofu, rice, and frozen veggies—so nothing spoils in the fridge.${dietNote} Try asking me about budget protein, quick meal prep, exam brain-fuel, or macro balance!`;
};