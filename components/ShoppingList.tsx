
import React, { useMemo, useState } from 'react';
import { WeeklyPlan, ShoppingItem, PriceSentinelItem } from '../types';
import { CheckCircle2, Circle, Euro, Share2, Printer, CheckSquare, ShoppingCart, Info } from 'lucide-react';

interface ShoppingListProps {
  plan: WeeklyPlan | null;
  watchlist?: PriceSentinelItem[];
}

const ShoppingList: React.FC<ShoppingListProps> = ({ plan, watchlist = [] }) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const consolidatedList = useMemo(() => {
    if (!plan) return [];
    
    const rawList: ShoppingItem[] = [];
    
    plan.days.forEach(day => {
      day.meals.forEach(meal => {
        meal.ingredients.forEach(ing => {
          rawList.push({ ...ing, checked: false, day: day.day });
        });
      });
    });

    return rawList;
  }, [plan]);

  const groupedList = useMemo(() => {
    const groups: Record<string, ShoppingItem[]> = {};
    consolidatedList.forEach(item => {
      const cat = item.category || 'Other';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(item);
    });
    return groups;
  }, [consolidatedList]);

  const toggleItem = (idx: string) => {
    setCheckedItems(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const totalCost = consolidatedList.reduce((sum, item) => sum + item.estimatedCost, 0);
  const checkedCount = Object.values(checkedItems).filter(v => v).length;
  const progressPercent = consolidatedList.length > 0 ? (checkedCount / consolidatedList.length) * 100 : 0;

  const getPriceAlert = (itemName: string) => {
    const watchItem = watchlist.find(w => itemName.toLowerCase().includes(w.item.toLowerCase()));
    if (!watchItem) return null;
    return watchItem;
  };

  if (!plan) return (
    <div className="py-32 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-10 h-10 text-slate-300" />
        </div>
        <h3 className="text-2xl font-black text-slate-800 tracking-tight">List is Empty</h3>
        <p className="text-slate-500 max-w-xs mx-auto mt-2 font-medium">Create a meal plan first to automatically generate your smart grocery list.</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in duration-700">
      <div className="relative overflow-hidden bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl shadow-slate-200">
        <div className="absolute top-0 right-0 p-10 flex gap-3">
            <button className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl backdrop-blur-md transition-all">
                <Printer className="w-5 h-5" />
            </button>
            <button className="bg-emerald-600 hover:bg-emerald-500 p-4 rounded-2xl shadow-xl shadow-emerald-900/40 transition-all">
                <Share2 className="w-5 h-5" />
            </button>
        </div>
        
        <div className="relative z-10 max-w-lg">
            <div className="flex items-center gap-2 mb-4">
                <CheckSquare className="w-5 h-5 text-emerald-400" />
                <span className="text-xs font-black uppercase tracking-[0.2em] text-emerald-400">Grocery Assistant</span>
            </div>
            <h2 className="text-4xl font-black tracking-tight mb-2">Smart List</h2>
            <p className="text-slate-400 font-medium mb-8">Optimized with Sentinel Price Radar data.</p>
            
            <div className="flex items-center gap-6">
                <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Estimated Cost</div>
                    <div className="text-3xl font-black text-white">€{totalCost.toFixed(2)}</div>
                </div>
                <div className="h-10 w-px bg-white/10" />
                <div className="flex-1">
                    <div className="flex justify-between items-end mb-2">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Progress</div>
                        <div className="text-xs font-black text-emerald-400">{Math.round(progressPercent)}%</div>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-emerald-500 transition-all duration-700 ease-out" 
                            style={{ width: `${progressPercent}%` }}
                        />
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {Object.entries(groupedList).map(([category, items]: [string, ShoppingItem[]]) => (
          <div key={category} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40">
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-black text-slate-900 capitalize tracking-tight">{category}</h3>
                <span className="text-[10px] font-black bg-slate-50 text-slate-400 px-3 py-1 rounded-full uppercase tracking-widest">
                    {items.length} Items
                </span>
            </div>
            <ul className="space-y-4">
              {items.map((item, idx) => {
                const uniqueKey = `${item.item}-${idx}`;
                const isChecked = checkedItems[uniqueKey];
                const priceAlert = getPriceAlert(item.item);
                
                return (
                  <li 
                    key={uniqueKey} 
                    className={`flex flex-col p-4 rounded-2xl transition-all cursor-pointer border border-transparent ${
                        isChecked 
                            ? 'bg-emerald-50/30 opacity-60' 
                            : 'hover:bg-slate-50 hover:border-slate-100'
                    }`}
                    onClick={() => toggleItem(uniqueKey)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`transition-all duration-300 transform ${isChecked ? 'scale-110' : ''}`}>
                            {isChecked 
                              ? <CheckCircle2 className="w-6 h-6 text-emerald-500" /> 
                              : <Circle className="w-6 h-6 text-slate-200" />
                            }
                        </div>
                        <div className="flex flex-col">
                            <span className={`text-sm font-black transition-all ${isChecked ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                              {item.item}
                            </span>
                            <span className="text-xs font-bold text-slate-400">{item.amount}</span>
                        </div>
                      </div>
                      <span className="text-xs font-black text-slate-900 flex items-center bg-white px-2 py-1 rounded-lg shadow-sm">
                          <Euro className="w-3 h-3 text-emerald-500" />
                          {item.estimatedCost.toFixed(2)}
                      </span>
                    </div>
                    
                    {priceAlert && !isChecked && (
                      <div className={`mt-3 p-2 rounded-xl text-[9px] font-black uppercase flex items-center gap-2 ${priceAlert.aiTrend === 'down' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'}`}>
                        <Info size={12} />
                        Radar: Market Average €{priceAlert.marketAverage?.toFixed(2)} ({priceAlert.aiTrend})
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShoppingList;
