
import React, { useState } from 'react';
import { UserPreferences, PriceSentinelItem } from '../types';
import { getLivePriceEstimate } from '../services/geminiService';
import { 
  Radar, 
  Search, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Plus, 
  ExternalLink, 
  Loader2, 
  MapPin,
  RefreshCw,
  AlertCircle
} from 'lucide-react';

interface PriceSentinelProps {
  userPrefs: UserPreferences;
  watchlist: PriceSentinelItem[];
  setWatchlist: React.Dispatch<React.SetStateAction<PriceSentinelItem[]>>;
}

const PriceSentinel: React.FC<PriceSentinelProps> = ({ userPrefs, watchlist, setWatchlist }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const addItem = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const liveData = await getLivePriceEstimate(query, userPrefs.location || "Local area");
      const newItem: PriceSentinelItem = {
        id: Math.random().toString(36).substr(2, 9),
        item: query,
        ...liveData
      };
      setWatchlist(prev => [newItem, ...prev]);
      setQuery('');
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const updateItem = async (item: PriceSentinelItem) => {
    setLoading(true);
    try {
      const liveData = await getLivePriceEstimate(item.item, userPrefs.location || "Local area");
      setWatchlist(prev => prev.map(p => p.id === item.id ? { ...p, ...liveData } : p));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const removeItem = (id: string) => {
    setWatchlist(prev => prev.filter(item => item.id !== id));
  };

  const TrendIcon = ({ trend }: { trend?: string }) => {
    if (trend === 'up') return <TrendingUp className="text-red-500 w-5 h-5" />;
    if (trend === 'down') return <TrendingDown className="text-emerald-500 w-5 h-5" />;
    return <Minus className="text-slate-400 w-5 h-5" />;
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
      <div className="bg-slate-900 p-12 md:p-20 rounded-[4rem] text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px] -mr-40 -mt-40 animate-pulse" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-emerald-500 rounded-2xl shadow-lg">
                <Radar className="w-8 h-8 text-white" />
            </div>
            <span className="text-xs font-black uppercase tracking-[0.4em] text-emerald-400">Sentinel Network</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">Price <br/><span className="text-emerald-400">Radar.</span></h2>
          <p className="text-slate-400 text-xl font-medium max-w-xl leading-relaxed">
            Real-time market scanning for {userPrefs.location || 'your area'}. Track volatility and hunt for the best student deals.
          </p>
        </div>
      </div>

      <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 w-6 h-6" />
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Add item to watch (e.g., Oat Milk, Eggs, Avocados)..."
              className="w-full bg-slate-50 border border-slate-100 p-6 pl-16 rounded-[2rem] outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition font-bold"
            />
          </div>
          <button 
            onClick={addItem}
            disabled={loading || !query.trim()}
            className="bg-slate-900 text-white px-10 py-6 rounded-[2rem] font-black flex items-center justify-center gap-3 hover:bg-black transition disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <Plus className="w-5 h-5" />}
            Scan Item
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {watchlist.map((item) => (
          <div key={item.id} className="group bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl hover:translate-y-[-8px] transition-all duration-500 flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">{item.item}</h3>
                <div className="flex items-center gap-2 text-slate-400 mt-1">
                  <MapPin size={12} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Active Scan</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => updateItem(item)}
                  className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-emerald-50 hover:text-emerald-600 transition"
                >
                  <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                </button>
                <button 
                  onClick={() => removeItem(item.id)}
                  className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-red-50 hover:text-red-600 transition"
                >
                  <Minus size={14} />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-6">
              <div className="bg-slate-50 p-6 rounded-[2rem] flex items-center justify-between">
                <div>
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Market Avg</div>
                  <div className="text-2xl font-black text-slate-900">€{item.marketAverage?.toFixed(2) || '---'}</div>
                </div>
                <div className={`p-4 rounded-2xl ${item.aiTrend === 'down' ? 'bg-emerald-100/50' : item.aiTrend === 'up' ? 'bg-red-100/50' : 'bg-slate-100'}`}>
                  <TrendIcon trend={item.aiTrend} />
                </div>
              </div>

              {item.sources && item.sources.length > 0 && (
                <div className="space-y-3">
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Sources Verified</div>
                  {item.sources.slice(0, 2).map((source, idx) => (
                    <a 
                      key={idx} 
                      href={source.uri} 
                      target="_blank" 
                      className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-xl text-[10px] font-bold text-slate-600 hover:border-emerald-500 transition"
                    >
                      <span className="truncate max-w-[150px]">{source.title}</span>
                      <ExternalLink size={12} className="text-emerald-500" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-50 flex justify-between items-center">
              <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Update: {item.lastUpdated}</span>
              {item.aiTrend === 'down' && (
                <span className="bg-emerald-500 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-tighter animate-pulse">
                  Deals Detected
                </span>
              )}
            </div>
          </div>
        ))}

        {watchlist.length === 0 && !loading && (
          <div className="col-span-full py-32 bg-white/50 border-2 border-dashed border-slate-200 rounded-[4rem] flex flex-col items-center justify-center text-center">
            <AlertCircle className="w-16 h-16 text-slate-200 mb-6" />
            <h3 className="text-2xl font-black text-slate-400">Radar Inactive</h3>
            <p className="text-slate-400 font-medium max-w-xs mx-auto mt-2">Add your first grocery item above to start tracking real-time local prices.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PriceSentinel;
