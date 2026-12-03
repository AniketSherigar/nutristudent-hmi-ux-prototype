
import React, { useState, useEffect } from 'react';
import { UserPreferences, WeeklyPlan, Meal } from '../types';
import { generateWeeklyPlan, getRecipeDetails } from '../services/geminiService';
import { 
  Loader2, 
  Clock, 
  Flame,
  Zap,
  Star,
  Plus,
  ShoppingCart,
  Sparkles,
  Wallet,
  Target,
  ShieldCheck,
  Utensils,
  AlertTriangle
} from 'lucide-react';
import NutritionCharts from './NutritionCharts';

interface MealPlannerProps {
  userPrefs: UserPreferences;
  setUserPrefs: React.Dispatch<React.SetStateAction<UserPreferences>>;
  plan: WeeklyPlan | null;
  setPlan: (plan: WeeklyPlan) => void;
  onGoToCoach: () => void;
}

const MealPlanner: React.FC<MealPlannerProps> = ({ userPrefs, setUserPrefs, plan, setPlan, onGoToCoach }) => {
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [recipeDetails, setRecipeDetails] = useState<any>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const loadingMessages = [
    "Calibrating Meal Engine...",
    "Searching local market data...",
    "Synthesizing macro-optimal rotations...",
    "Analyzing nutritional density...",
    "Finalizing cost-efficient substitutions...",
    "Assembling your student menu..."
  ];

  useEffect(() => {
    let interval: any;
    if (loading) {
      interval = setInterval(() => {
        setLoadingStep(prev => (prev + 1) % loadingMessages.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerate = async () => {
    // Budget validation as requested
    if (!userPrefs.budget || userPrefs.budget <= 12) {
      setError("Please enter a budget above 12 euros");
      return;
    }

    setLoading(true);
    setError(null);
    setLoadingStep(0);
    try {
      const newPlan = await generateWeeklyPlan(userPrefs);
      if (!newPlan || !newPlan.days || newPlan.days.length === 0) {
        throw new Error("The engine couldn't generate a valid plan for this budget. Try increasing it slightly.");
      }
      setPlan(newPlan);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "There was an unexpected error. Please try adjusting your preferences.");
    } finally {
      setLoading(false);
    }
  };

  const openMealDetails = async (meal: Meal) => {
    setSelectedMeal(meal);
    setDetailsLoading(true);
    setRecipeDetails(null);
    try {
      const details = await getRecipeDetails(meal.name, userPrefs);
      setRecipeDetails(details);
    } catch (e) {
      console.error(e);
      setRecipeDetails({ instructions: ["Failed to load instructions. Please try again."] });
    } finally {
      setDetailsLoading(false);
    }
  };

  return (
    <div className="space-y-20 animate-in fade-in slide-in-from-bottom-12 duration-1000">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12">
        <div className="max-w-3xl">
          <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.85] mb-8">
            Smart <br/><span className="text-emerald-600">Planner.</span>
          </h2>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-10">
            <div className={`bg-white/60 backdrop-blur-xl border p-2 rounded-[2rem] shadow-sm flex items-center gap-3 pr-6 transition-colors ${error === "Please enter a budget above 12 euros" ? 'border-red-400 ring-4 ring-red-50' : 'border-white'}`}>
                <div className="bg-slate-900 p-3 rounded-2xl shadow-xl">
                    <Wallet className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Global Budget</span>
                    <div className="flex items-center gap-1">
                        <span className="text-lg font-black text-slate-900">€</span>
                        <input 
                            type="number" 
                            min="0"
                            value={userPrefs.budget || ''} 
                            onChange={(e) => {
                                setUserPrefs(p => ({...p, budget: Number(e.target.value)}));
                                if (Number(e.target.value) > 12) setError(null);
                            }}
                            className="bg-transparent text-lg font-black text-slate-900 focus:outline-none w-16"
                        />
                    </div>
                </div>
            </div>
            <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-sm">
              AI-driven nutrition specialized in student life and budget optimization.
            </p>
          </div>
        </div>
        
        <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-4">
            <button
                onClick={handleGenerate}
                disabled={loading}
                className="relative overflow-hidden group flex items-center justify-center gap-4 bg-slate-900 hover:bg-black text-white px-12 py-6 rounded-[2rem] font-black transition-all shadow-2xl hover:scale-[1.05] active:scale-95 disabled:opacity-50"
            >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6 text-emerald-400 group-hover:scale-125 transition-transform duration-700" />}
                <span className="relative z-10 text-lg">{plan ? 'Regenerate Plan' : 'Generate Weekly Plan'}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 p-8 rounded-[2.5rem] flex items-center gap-6 animate-in slide-in-from-top-4 duration-500">
          <div className="bg-red-100 p-4 rounded-2xl">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <div className="flex-1">
            <h4 className="font-black text-red-900">Input Validation</h4>
            <p className="text-red-700 font-medium">{error}</p>
            <button 
              onClick={() => setError(null)}
              className="mt-4 text-xs font-black uppercase tracking-widest text-red-600 hover:text-red-800 transition"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {!plan && !loading && !error && (
        <div className="relative group overflow-hidden py-44 bg-white/40 backdrop-blur-xl rounded-[4rem] border border-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center text-center px-10">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-100/20 rounded-full blur-[100px] -mr-64 -mt-64" />
          <div className="relative z-10">
              <div className="w-32 h-32 bg-white rounded-[3rem] shadow-2xl flex items-center justify-center mb-12 mx-auto border border-slate-50">
                <ShieldCheck className="w-16 h-16 text-emerald-600" />
              </div>
              <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight max-w-2xl mx-auto leading-tight">Effortless Nutrition.</h3>
              <p className="text-slate-500 max-w-md mx-auto mt-8 text-lg font-medium leading-relaxed opacity-80">
                Experience the advanced student budget planning engine, powered by the latest AI.
              </p>
          </div>
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center py-44 animate-in fade-in zoom-in duration-700">
            <div className="relative mb-16">
                <div className="w-44 h-44 border-[8px] border-emerald-100 rounded-full animate-[ping_3s_infinite] absolute" />
                <div className="w-44 h-44 border-[8px] border-emerald-600 border-t-transparent rounded-full animate-spin relative flex items-center justify-center shadow-inner bg-white/50 backdrop-blur-xl">
                    <Utensils className="w-14 h-14 text-emerald-600" />
                </div>
            </div>
            <div className="text-center space-y-4">
                <h3 className="text-4xl font-black text-slate-900 tracking-tight transition-all duration-500 animate-pulse h-12 px-4">
                    {loadingMessages[loadingStep]}
                </h3>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Optimizing your week...</p>
            </div>
        </div>
      )}

      {plan && !loading && (
        <div className="space-y-24">
          <div className="animate-in slide-in-from-top-12 duration-1000">
            <NutritionCharts plan={plan} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10">
            {plan.days.map((day, i) => (
              <div key={i} className="flex flex-col gap-8 animate-in slide-in-from-bottom-12 duration-1000" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex items-end justify-between px-4 pb-4 border-b-[3px] border-slate-900">
                    <h3 className="font-black text-3xl text-slate-900 tracking-tighter uppercase">{day.day}</h3>
                    <span className="text-md font-black bg-slate-900 text-white px-3 py-1 rounded-lg">€{day.totalCost.toFixed(2)}</span>
                </div>
                
                <div className="space-y-8">
                  {day.meals.map((meal) => (
                    <div 
                        key={meal.id} 
                        onClick={() => openMealDetails(meal)}
                        className="group relative bg-white rounded-[3rem] overflow-hidden shadow-xl hover:shadow-2xl hover:translate-y-[-8px] transition-all duration-700 cursor-pointer border border-slate-100"
                    >
                      <div className="p-8">
                        <div className="flex justify-between items-start mb-4">
                          <span className={`text-[9px] font-black uppercase tracking-[0.25em] px-4 py-2 rounded-2xl border ${
                                meal.type === 'breakfast' ? 'bg-amber-500 text-white border-amber-400' :
                                meal.type === 'lunch' ? 'bg-emerald-500 text-white border-emerald-400' :
                                meal.type === 'dinner' ? 'bg-indigo-500 text-white border-indigo-400' :
                                'bg-slate-500 text-white border-slate-400'
                            }`}>
                                {meal.type}
                          </span>
                          <div className="flex items-center gap-1 text-[10px] font-black text-slate-400">
                            <Clock size={12}/> {meal.cookingTimeMinutes}m
                          </div>
                        </div>
                        <h4 className="font-black text-xl text-slate-900 group-hover:text-emerald-700 transition-colors mb-4 line-clamp-2">{meal.name}</h4>
                        <p className="text-slate-400 text-sm font-medium line-clamp-2 mb-6">{meal.description}</p>
                        <div className="flex items-center gap-3 text-[10px] font-black text-slate-500 bg-slate-50 p-3 rounded-2xl">
                          <Flame size={12} className="text-orange-500" /> {meal.macros.calories}kcal
                          <div className="w-1 h-1 rounded-full bg-slate-200" />
                          <Target size={12} className="text-emerald-500" /> {meal.macros.protein}g P
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedMeal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-3xl z-50 flex items-center justify-center p-4 md:p-12 overflow-hidden">
            <div className="bg-white rounded-[4rem] w-full max-w-6xl max-h-[95vh] overflow-hidden shadow-[0_60px_120px_-30px_rgba(0,0,0,0.4)] flex flex-col animate-in zoom-in-95 duration-700">
                <div className="relative p-12 md:p-16 bg-slate-900 overflow-hidden flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 to-transparent" />
                    <button onClick={() => setSelectedMeal(null)} className="absolute top-8 right-8 bg-white/20 hover:bg-white/40 p-4 rounded-full backdrop-blur-xl border border-white/20 transition-all text-white z-20">
                        <Plus className="w-8 h-8 rotate-45" />
                    </button>
                    <div className="relative z-10 space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest">
                           {selectedMeal.type}
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter">{selectedMeal.name}</h2>
                        <p className="text-slate-400 text-xl font-medium max-w-2xl">{selectedMeal.description}</p>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-12 md:p-20 space-y-20 custom-scrollbar">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: 'Energy', val: selectedMeal.macros.calories, unit: 'KCAL', color: 'bg-orange-50 text-orange-600', icon: Flame },
                            { label: 'Building', val: selectedMeal.macros.protein, unit: 'G', color: 'bg-emerald-50 text-emerald-600', icon: Target },
                            { label: 'Power', val: selectedMeal.macros.carbs, unit: 'G', color: 'bg-blue-50 text-blue-600', icon: Zap },
                            { label: 'Essence', val: selectedMeal.macros.fats, unit: 'G', color: 'bg-amber-50 text-amber-600', icon: Star },
                        ].map((stat, idx) => (
                            <div key={idx} className={`${stat.color} p-8 rounded-[3rem] border border-current/10`}>
                                <stat.icon className="w-6 h-6 mb-4 opacity-50" />
                                <div className="text-[10px] uppercase font-black opacity-60 tracking-[0.3em] mb-2">{stat.label}</div>
                                <div className="text-3xl font-black">{stat.val}<span className="text-sm ml-1 opacity-70">{stat.unit}</span></div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
                        <div className="space-y-12">
                            <h3 className="text-3xl font-black text-slate-900 border-b-[3px] border-slate-900 pb-6 flex items-center gap-5">
                                <ShoppingCart className="w-8 h-8 text-emerald-500" /> Shopping List
                            </h3>
                            <ul className="space-y-6">
                                {selectedMeal.ingredients.map((ing, i) => (
                                    <li key={i} className="flex justify-between items-center group">
                                        <div className="flex items-center gap-5">
                                            <div className="w-3 h-3 rounded-full bg-emerald-500" />
                                            <span className="text-lg font-bold text-slate-900">{ing.item} <span className="text-slate-400 font-medium">({ing.amount})</span></span>
                                        </div>
                                        <span className="font-black text-slate-800">€{ing.estimatedCost.toFixed(2)}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-12">
                            <h3 className="text-3xl font-black text-slate-900 border-b-[3px] border-slate-900 pb-6">Method</h3>
                            <ol className="space-y-8">
                                {recipeDetails?.instructions?.map((step: string, idx: number) => (
                                    <li key={idx} className="flex gap-6">
                                        <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-sm font-black">{idx + 1}</div>
                                        <p className="text-lg text-slate-600 leading-relaxed pt-1">{step}</p>
                                    </li>
                                ))}
                                {detailsLoading && (
                                    <li className="flex gap-6 animate-pulse">
                                        <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center" />
                                        <div className="h-6 bg-slate-100 rounded-full w-full mt-2" />
                                    </li>
                                )}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default MealPlanner;
