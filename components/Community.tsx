
import React, { useEffect, useState } from 'react';
import { suggestCommunityRecipes, getRecipeDetails } from '../services/geminiService';
import { 
    Heart, 
    User, 
    Euro, 
    Loader2, 
    ArrowRight, 
    BookOpen, 
    Plus, 
    Flame, 
    Target, 
    Zap, 
    Star, 
    Clock, 
    ShoppingCart 
} from 'lucide-react';
import { UserPreferences } from '../types';

interface CommunityProps {
  userPrefs: UserPreferences;
}

const Community: React.FC<CommunityProps> = ({ userPrefs }) => {
    const [recipes, setRecipes] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedRecipe, setSelectedRecipe] = useState<any | null>(null);
    const [recipeDetails, setRecipeDetails] = useState<any>(null);
    const [detailsLoading, setDetailsLoading] = useState(false);

    useEffect(() => {
        let mounted = true;
        setLoading(true);
        suggestCommunityRecipes(userPrefs).then(data => {
            if(mounted) {
                setRecipes(data);
                setLoading(false);
            }
        });
        return () => { mounted = false; };
    }, [userPrefs.language]);

    const openRecipeDetails = async (recipe: any) => {
        setSelectedRecipe(recipe);
        setDetailsLoading(true);
        setRecipeDetails(null);
        try {
            const details = await getRecipeDetails(recipe.name, userPrefs);
            setRecipeDetails(details);
        } catch (e) {
            console.error("Community recipe detail error:", e);
            setRecipeDetails({ instructions: ["Instructions are currently unavailable for this community post."] });
        } finally {
            setDetailsLoading(false);
        }
    };

    return (
        <div className="space-y-12 animate-in fade-in duration-1000">
            <div className="bg-slate-900 p-12 md:p-20 rounded-[4rem] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] -mr-40 -mt-40" />
                <div className="relative z-10">
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">Student <br/><span className="text-emerald-400">Recipes.</span></h2>
                    <p className="text-slate-400 text-xl font-medium max-w-xl">A shared library of high-value, low-cost meals designed for the student kitchen.</p>
                </div>
            </div>

            {loading ? (
                 <div className="flex flex-col items-center justify-center py-44">
                     <Loader2 className="w-16 h-16 text-emerald-600 animate-spin mb-6" />
                     <p className="font-black text-slate-400 uppercase tracking-widest text-xs">Loading recipes in {userPrefs.language}...</p>
                 </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {recipes.map((recipe, idx) => (
                        <div 
                            key={idx} 
                            onClick={() => openRecipeDetails(recipe)}
                            className="group bg-white rounded-[3.5rem] border border-slate-100 shadow-xl overflow-hidden hover:translate-y-[-12px] transition-all duration-700 cursor-pointer"
                        >
                             <div className="p-10 flex flex-col h-full">
                                <div className="flex justify-between items-center mb-8">
                                    <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-600">
                                        <BookOpen size={24} />
                                    </div>
                                    <div className="flex items-center gap-2 text-pink-500 font-black text-sm">
                                        <Heart size={16} fill="currentColor" /> {recipe.likes}
                                    </div>
                                </div>
                                <div className="space-y-2 mb-8">
                                    <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">{recipe.name}</h3>
                                    <div className="flex items-center gap-2">
                                        <User size={12} className="text-slate-400" />
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{recipe.author}</span>
                                    </div>
                                </div>
                                <p className="text-slate-500 font-medium mb-10 line-clamp-3 leading-relaxed">{recipe.description}</p>
                                <div className="mt-auto pt-8 border-t border-slate-50 flex justify-between items-center">
                                    <span className="text-lg font-black text-emerald-600 flex items-center gap-2">
                                        <Euro size={18} /> {recipe.costPerServing} <span className="text-xs text-slate-400 uppercase">/ serving</span>
                                    </span>
                                    <div className="bg-slate-900 text-white w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
                                        <ArrowRight size={20} />
                                    </div>
                                </div>
                             </div>
                        </div>
                    ))}
                </div>
            )}

            {selectedRecipe && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-3xl z-[100] flex items-center justify-center p-4 md:p-12 overflow-hidden">
                    <div className="bg-white rounded-[4rem] w-full max-w-6xl max-h-[95vh] overflow-hidden shadow-[0_60px_120px_-30px_rgba(0,0,0,0.4)] flex flex-col animate-in zoom-in-95 duration-700">
                        <div className="relative p-12 md:p-16 bg-slate-900 overflow-hidden flex-shrink-0">
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 to-transparent" />
                            <button onClick={() => setSelectedRecipe(null)} className="absolute top-8 right-8 bg-white/20 hover:bg-white/40 p-4 rounded-full backdrop-blur-xl border border-white/20 transition-all text-white z-20">
                                <Plus className="w-8 h-8 rotate-45" />
                            </button>
                            <div className="relative z-10 space-y-4">
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest">
                                   Community Recipe by {selectedRecipe.author}
                                </div>
                                <h2 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter">{selectedRecipe.name}</h2>
                                <p className="text-slate-400 text-xl font-medium max-w-2xl">{selectedRecipe.description}</p>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-12 md:p-20 space-y-20 custom-scrollbar">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                {[
                                    { label: 'Energy', val: selectedRecipe.macros?.calories || 'N/A', unit: 'KCAL', color: 'bg-orange-50 text-orange-600', icon: Flame },
                                    { label: 'Building', val: selectedRecipe.macros?.protein || 'N/A', unit: 'G', color: 'bg-emerald-50 text-emerald-600', icon: Target },
                                    { label: 'Power', val: selectedRecipe.macros?.carbs || 'N/A', unit: 'G', color: 'bg-blue-50 text-blue-600', icon: Zap },
                                    { label: 'Essence', val: selectedRecipe.macros?.fats || 'N/A', unit: 'G', color: 'bg-amber-50 text-amber-600', icon: Star },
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
                                        <ShoppingCart className="w-8 h-8 text-emerald-500" /> Ingredients
                                    </h3>
                                    <ul className="space-y-6">
                                        {selectedRecipe.ingredients?.map((ing: any, i: number) => (
                                            <li key={i} className="flex justify-between items-center group">
                                                <div className="flex items-center gap-5">
                                                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                                                    <span className="text-lg font-bold text-slate-900">{ing.item} <span className="text-slate-400 font-medium">({ing.amount})</span></span>
                                                </div>
                                                <span className="font-black text-slate-800">€{ing.estimatedCost?.toFixed(2)}</span>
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
}

export default Community;
