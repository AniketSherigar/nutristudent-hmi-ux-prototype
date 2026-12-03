
import React, { useState } from 'react';
import { UserPreferences } from '../types';
import { Plus, X, AlertCircle, Sparkles, Globe, MapPin } from 'lucide-react';

interface SettingsProps {
  userPrefs: UserPreferences;
  setUserPrefs: React.Dispatch<React.SetStateAction<UserPreferences>>;
}

const Settings: React.FC<SettingsProps> = ({ userPrefs, setUserPrefs }) => {
  const [allergyInput, setAllergyInput] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setUserPrefs(prev => ({ ...prev, [name]: value }));
  };

  const handleAddAllergy = () => {
    if (allergyInput.trim() && !userPrefs.allergies.includes(allergyInput.trim())) {
      setUserPrefs(prev => ({ ...prev, allergies: [...prev.allergies, allergyInput.trim()] }));
      setAllergyInput('');
    }
  };

  const removeAllergy = (allergy: string) => {
    setUserPrefs(prev => ({ ...prev, allergies: prev.allergies.filter(a => a !== allergy) }));
  };

  const toggleDietary = (restriction: string) => {
    setUserPrefs(prev => {
        const exists = prev.dietaryRestrictions.includes(restriction);
        return {
            ...prev,
            dietaryRestrictions: exists 
                ? prev.dietaryRestrictions.filter(r => r !== restriction)
                : [...prev.dietaryRestrictions, restriction]
        };
    });
  };

  const commonDiets = ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Keto", "Paleo"];
  const languages = ["English", "Spanish", "French", "German", "Italian", "Portuguese", "Dutch", "Japanese", "Chinese"];

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-500">
      <div className="bg-white p-10 md:p-12 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100">
        <div className="flex items-center gap-4 mb-10">
            <div className="p-3 bg-emerald-100 rounded-2xl text-emerald-600">
                <Sparkles className="w-6 h-6" />
            </div>
            <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Your Profile</h2>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-1">Personalize your AI Coach & Sentinel</p>
            </div>
        </div>

        <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <label className="block text-sm font-black text-slate-900 mb-3 uppercase tracking-wider">Weekly Budget (€)</label>
                    <input 
                        type="number" 
                        min="0"
                        name="budget" 
                        value={userPrefs.budget} 
                        onChange={handleInputChange}
                        className="w-full p-4 bg-white border border-slate-300 rounded-2xl text-slate-900 font-bold focus:ring-4 focus:ring-emerald-500/10 outline-none transition"
                    />
                </div>
                <div>
                    <label className="block text-sm font-black text-slate-900 mb-3 uppercase tracking-wider flex items-center gap-2">
                        <MapPin size={14} className="text-emerald-500" /> Location
                    </label>
                    <input 
                        type="text" name="location" value={userPrefs.location} onChange={handleInputChange} placeholder="e.g. London, UK"
                        className="w-full p-4 bg-white border border-slate-300 rounded-2xl text-slate-900 font-bold focus:ring-4 focus:ring-emerald-500/10 outline-none transition"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <label className="block text-sm font-black text-slate-900 mb-3 uppercase tracking-wider flex items-center gap-2">
                        <Globe className="w-4 h-4 text-emerald-600" /> Language
                    </label>
                    <select 
                        name="language" value={userPrefs.language} onChange={handleInputChange}
                        className="w-full p-4 bg-white border border-slate-300 rounded-2xl text-slate-900 font-bold focus:ring-4 focus:ring-emerald-500/10 outline-none transition"
                    >
                        {languages.map(lang => (
                            <option key={lang} value={lang}>{lang}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-black text-slate-900 mb-3 uppercase tracking-wider">Cooking Skill</label>
                    <select 
                        name="cookingSkill" value={userPrefs.cookingSkill} onChange={handleInputChange}
                        className="w-full p-4 bg-white border border-slate-300 rounded-2xl text-slate-900 font-bold focus:ring-4 focus:ring-emerald-500/10 outline-none transition"
                    >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm font-black text-slate-900 mb-4 uppercase tracking-wider">Dietary Preferences</label>
                <div className="flex flex-wrap gap-3">
                    {commonDiets.map(diet => (
                        <button
                            key={diet} onClick={() => toggleDietary(diet)}
                            className={`px-6 py-3 rounded-2xl text-sm font-black transition-all ${
                                userPrefs.dietaryRestrictions.includes(diet)
                                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
                                : 'bg-slate-50 text-slate-500 border border-slate-200 hover:border-emerald-500 hover:text-emerald-600'
                            }`}
                        >
                            {diet}
                        </button>
                    ))}
                </div>
            </div>

            <div className="pt-10 border-t border-slate-100">
                <label className="flex items-center gap-2 text-sm font-black text-slate-900 mb-2 uppercase tracking-wider">
                    <AlertCircle className="w-5 h-5 text-orange-600" /> Allergies & Exclusions
                </label>
                <div className="flex gap-3 mb-6">
                    <input 
                        type="text" value={allergyInput} onChange={(e) => setAllergyInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleAddAllergy()}
                        placeholder="e.g. Peanuts, Mushrooms"
                        className="flex-1 p-4 bg-white border border-slate-300 rounded-2xl text-slate-900 font-bold focus:ring-4 focus:ring-emerald-500/10 outline-none"
                    />
                    <button onClick={handleAddAllergy} className="bg-slate-900 text-white px-8 rounded-2xl hover:bg-black transition font-black">
                        Add
                    </button>
                </div>

                <div className="flex flex-wrap gap-3">
                    {userPrefs.allergies.map((allergy) => (
                        <span key={allergy} className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-xl text-xs border border-red-100 font-black animate-in zoom-in-50">
                            {allergy}
                            <button onClick={() => removeAllergy(allergy)} className="hover:bg-red-100 rounded-full p-1"><X className="w-3 h-3" /></button>
                        </span>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
