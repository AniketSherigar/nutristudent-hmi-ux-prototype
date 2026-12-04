# NutriStudent Coach — HMI & UX Interactive Web Application

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-10B981?logo=githubpages&logoColor=white)](https://anniii001.github.io/nutristudent-hmi-ux-prototype/) ![React](https://img.shields.io/badge/Frontend-React%2019%20%2B%20TypeScript-61DAFB) ![Vite](https://img.shields.io/badge/Build-Vite%206-646CFF) ![HMI](https://img.shields.io/badge/HMI%20Design-ISO%209241%20%7C%20UML%202.5-orange) ![Zero-API](https://img.shields.io/badge/Engine-100%25%20Local%20Deterministic-10B981)

> **Live Demo:** [NutriStudent Coach on GitHub Pages](https://anniii001.github.io/nutristudent-hmi-ux-prototype/)
>
> Human-centered nutrition planning and grocery-budgeting web application designed and implemented for the **Human Machine Interfaces (HMI)** course at **Hochschule Darmstadt**. **NutriStudent Coach** combines formal UML interaction modeling (15 use cases, activity & state diagrams), ISO 9241 / Nielsen usability heuristics, and a fast, zero-limit local nutrition & EU supermarket pricing engine—delivering verified macros and realistic student budgets with zero API downtime.

---

## Application State Machine (UML)

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> ProfileSetup : Configure Preferences
    ProfileSetup --> Idle : Save / Cancel
    Idle --> Generating : Generate Weekly Plan
    Generating --> PlanActive : Valid 7-Day Plan
    Generating --> Error : Budget Validation Error
    Error --> Idle : Retry / Dismiss
    PlanActive --> Shopping : Open Smart List
    PlanActive --> Tracking : View Nutrition Charts
    Shopping --> PlanActive : Back
    Tracking --> PlanActive : Back
    Idle --> Community : Browse Student Recipes
    Community --> Idle : Back
```

---

## Core Features & Architecture

| Module | File(s) | Capabilities |
| :--- | :--- | :--- |
| **Smart Meal Planner** | `components/MealPlanner.tsx`, `services/geminiService.ts` | Generates 7-day, 21-meal student plans filtered by weekly budget (`> €12`), dietary restrictions, allergies, cooking skill, and 9 UI languages |
| **Price Radar** | `components/PriceSentinel.tsx` | Tracks local EU/DE supermarket staples with reference averages, price trends (`up`/`down`/`stable`), and retailer search links |
| **Smart NutriCoach** | `components/AiCoach.tsx` | Instant budget-aware nutrition assistant tailored to the user's weekly budget, skill level, and dietary constraints |
| **Nutrition Analytics** | `components/NutritionCharts.tsx` | Interactive Recharts stacked daily macro bar chart and overall Protein/Carbs/Fats balance pie chart |
| **Smart Shopping List** | `components/ShoppingList.tsx` | Auto-consolidates meal-plan ingredients by grocery category, tracks check-off progress, and cross-references Price Radar alerts |
| **Community & Profile Hub** | `components/Community.tsx`, `Settings.tsx`, `About.tsx`, `Career.tsx` | Curated student budget recipes with step-by-step instructions, plus full profile/dietary/language configuration |

---

## HMI Engineering & Usability Principles (ISO 9241 & Nielsen's Heuristics)

* **Budget Input & Validation:** Real-time budget control with explicit constraint validation (`> €12`) to prevent invalid plan generation (*Error Prevention & Visibility of System Status*).
* **Interactive Meal Cards:** Consistent visual hierarchy with meal-type color coding, cook time, kcal, and protein badges (*Grouping & Recognition over Recall*).
* **Categorized Smart List & Macro Charts:** Grouped grocery sections with live completion progress and visual macro balance (*Natural Mapping & Feedback*).
* **System Verification:** Validated end-to-end across 10 functional test cases (`T-01`–`T-10`) covering app launch, profile setup, meal-plan generation, recipe detail modals, shopping-list categorization, nutrition visualization, and community recipe browsing.

---

## Run Locally (Zero API Keys Required)

```bash
git clone [https://github.com/AniketSherigar/nutristudent-hmi-ux-prototype.git](https://github.com/AniketSherigar/nutristudent-hmi-ux-prototype.git)
cd nutristudent-hmi-ux-prototype
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Deployment

Automatically built and deployed to **GitHub Pages** on every push to `main` via `.github/workflows/deploy.yml` (Vite production build).
