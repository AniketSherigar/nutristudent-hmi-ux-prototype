
import React, { useState } from 'react';
import { UserPreferences, WeeklyPlan, PriceSentinelItem, ViewType } from './types';
import MealPlanner from './components/MealPlanner';
import ShoppingList from './components/ShoppingList';
import Community from './components/Community';
import Settings from './components/Settings';
import AiCoach from './components/AiCoach';
import PriceSentinel from './components/PriceSentinel';
import About from './components/About';
import Career from './components/Career';
import Logo from './components/Logo';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Users, 
  Settings as SettingsIcon, 
  Sparkles, 
  ChevronRight,
  Menu,
  X,
  Radar,
  Info,
  Briefcase
} from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('planner');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const [userPrefs, setUserPrefs] = useState<UserPreferences>({
    budget: 60,
    dietaryRestrictions: [],
    cookingSkill: 'Intermediate',
    goals: 'Balanced Nutrition',
    allergies: [],
    language: 'English',
    location: 'Berlin, Germany'
  });

  const [mealPlan, setMealPlan] = useState<WeeklyPlan | null>(null);
  const [watchlist, setWatchlist] = useState<PriceSentinelItem[]>([]);

  const translations: Record<string, any> = {
    'English': { 
        planner: 'Planner', coach: 'Smart Coach', shopping: 'Shopping', community: 'Community', settings: 'Settings', dashboard: 'Dashboard', budget: 'Budget Tracker', sentinel: 'Price Radar', about: 'About Us', career: 'Careers',
        aboutTitle: 'The Mission to Fuel.', aboutSub: 'We believe student potential shouldn\'t be limited by budget.',
        careerTitle: 'Join the Kitchen.', careerSub: 'Help us redefine nutrition for the next generation.',
        founders: 'Meet the Founders', ceo: 'Co-Founder & CEO', cto: 'Co-Founder & CTO',
        network: 'Network', prefHub: 'Preference Hub'
    },
    'Spanish': { 
        planner: 'Planificador', coach: 'Entrenador', shopping: 'Compras', community: 'Comunidad', settings: 'Ajustes', dashboard: 'Panel', budget: 'Seguimiento', sentinel: 'Radar Precios', about: 'Nosotros', career: 'Carreras',
        aboutTitle: 'Misión: Nutrición.', aboutSub: 'Creemos que el potencial no debe limitarse por el presupuesto.',
        careerTitle: 'Únete al Equipo.', careerSub: 'Ayúdanos a redefinir la nutrición para el futuro.',
        founders: 'Conoce a los Fundadores', ceo: 'Co-Fundador y CEO', cto: 'Co-Fundador y CTO',
        network: 'Red', prefHub: 'Panel de Preferencias'
    },
    'French': { 
        planner: 'Planificateur', coach: 'Coach', shopping: 'Courses', community: 'Communauté', settings: 'Réglages', dashboard: 'Tableau', budget: 'Budget', sentinel: 'Radar Prix', about: 'À propos', career: 'Carrières',
        aboutTitle: 'Mission Énergie.', aboutSub: 'Le potentiel des étudiants ne doit pas être limité par le budget.',
        careerTitle: 'Rejoignez-nous.', careerSub: 'Aidez-nous à redéfinir la nutrition étudiante.',
        founders: 'Rencontrez les Fundadores', ceo: 'Co-fondateur & CEO', cto: 'Co-fondateur & CTO',
        network: 'Réseau', prefHub: 'Préférences'
    },
    'German': { 
        planner: 'Planer', coach: 'Smart Coach', shopping: 'Einkaufen', community: 'Community', settings: 'Einstellungen', dashboard: 'Dashboard', budget: 'Budget', sentinel: 'Preis-Radar', about: 'Über uns', career: 'Karriere',
        aboutTitle: 'Die Mission.', aboutSub: 'Studentisches Potenzial darf nicht am Budget scheitern.',
        careerTitle: 'Komm ins Team.', careerSub: 'Gestalte mit uns die Ernährung der Zukunft.',
        founders: 'Die Gründer', ceo: 'Mitgründer & CEO', cto: 'Mitgründer & CTO',
        network: 'Netzwerk', prefHub: 'Präferenzen'
    },
    'Italian': { planner: 'Pianificatore', coach: 'Coach', shopping: 'Spesa', community: 'Comunità', settings: 'Impostazioni', dashboard: 'Dashboard', budget: 'Budget', sentinel: 'Radar Prezzi', about: 'Chi siamo', career: 'Carriera', founders: 'I Fondatori', ceo: 'Co-Fondatore & CEO', cto: 'Co-Fondatore & CTO', network: 'Rete', prefHub: 'Preferenze' },
    'Portuguese': { planner: 'Planejador', coach: 'Coach', shopping: 'Compras', community: 'Comunidade', settings: 'Configurações', dashboard: 'Painel', budget: 'Orçamento', sentinel: 'Radar de Preços', about: 'Sobre', career: 'Carreiras', founders: 'Os Fundadores', ceo: 'Co-Fundador & CEO', cto: 'Co-Fondador & CTO', network: 'Rede', prefHub: 'Preferências' },
    'Dutch': { planner: 'Planner', coach: 'Coach', shopping: 'Winkelen', community: 'Gemeenschap', settings: 'Instellingen', dashboard: 'Dashboard', budget: 'Budget', sentinel: 'Prijsradar', about: 'Over ons', career: 'Vacatures', founders: 'De Oprichters', ceo: 'Medeoprichter & CEO', cto: 'Medeoprichter & CTO', network: 'Netwerk', prefHub: 'Voorkeuren' },
    'Japanese': { planner: 'プランナー', coach: 'コーチ', shopping: 'ショッピング', community: 'コミュニティ', settings: '設定', dashboard: 'ダッシュボード', budget: '予算', sentinel: '価格レーダー', about: '私たちについて', career: '採用情報', founders: '創設者', ceo: '共同創設者兼CEO', cto: '共同創設者兼CTO', network: 'ネットワーク', prefHub: '設定ハブ' },
    'Chinese': { planner: '规划器', coach: 'AI 教练', shopping: '购物清单', community: '社区', settings: '设置', dashboard: '仪表板', budget: '预算', sentinel: '价格雷达', about: '关于我们', career: '加入我们', founders: '创始人', ceo: '联合创始人兼CEO', cto: '联合创始人兼CTO', network: '网络', prefHub: '首选项中心' },
  };

  const t = translations[userPrefs.language] || translations['English'];

  const NavItem = ({ view, icon: Icon, label }: { view: ViewType, icon: any, label: string }) => {
    const isActive = currentView === view;
    return (
      <button
        onClick={() => {
          setCurrentView(view);
          setIsMobileMenuOpen(false);
        }}
        className={`group relative flex items-center justify-between px-6 py-4 rounded-2xl transition-all duration-500 w-full overflow-hidden ${
          isActive 
            ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-200/50 scale-[1.02]' 
            : 'text-slate-500 hover:bg-emerald-50 hover:text-emerald-700'
        }`}
      >
        <div className="flex items-center gap-4 z-10">
          <Icon className={`w-5 h-5 transition-all duration-500 ${isActive ? 'scale-110 rotate-6' : 'group-hover:scale-110 group-hover:-rotate-6'}`} />
          <span className="font-bold tracking-tight text-sm uppercase tracking-[0.05em]">{label}</span>
        </div>
        {isActive && <ChevronRight className="w-4 h-4 opacity-70 relative z-10" />}
        {isActive && (
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-500 opacity-100" />
        )}
      </button>
    );
  };

  return (
    <div className="min-h-screen relative overflow-hidden font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <div className="fixed inset-0 -z-20 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-emerald-100/30 rounded-full blur-[120px] animate-blob" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-100/20 rounded-full blur-[100px] animate-blob animation-delay-2000" />
      </div>

      <div className="lg:hidden flex items-center justify-between p-6 bg-white/70 backdrop-blur-xl border-b border-white/20 sticky top-0 z-40">
        <div className="flex items-center gap-2">
            <div className="bg-white p-1.5 rounded-xl shadow-lg shadow-emerald-100 border border-slate-50">
                <Logo className="w-9 h-9" />
            </div>
            <span className="font-black text-slate-900 tracking-tighter text-lg">NutriStudent</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-3 bg-white/50 border border-white rounded-2xl shadow-sm">
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row h-screen">
        <aside className={`
          fixed inset-y-0 left-0 w-80 glass z-50 transform transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] lg:translate-x-0 lg:static lg:h-screen lg:rounded-r-[3rem]
          ${isMobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full shadow-none'}
        `}>
          <div className="flex flex-col h-full p-8">
            <div className="mb-14">
              <div className="flex items-center gap-5">
                <div className="bg-white p-2.5 rounded-[2rem] shadow-2xl shadow-emerald-100 border border-slate-50 transform rotate-3 flex-shrink-0">
                    <Logo className="w-14 h-14" />
                </div>
                <div>
                    <h1 className="font-black text-2xl text-slate-900 tracking-tighter leading-none">NutriStudent</h1>
                    <p className="text-[10px] text-emerald-600 font-black uppercase tracking-[0.3em] mt-2">{userPrefs.language}</p>
                </div>
              </div>
            </div>
            
            <nav className="space-y-2 flex-1 overflow-y-auto no-scrollbar">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 px-4">{t.dashboard}</div>
              <NavItem view="planner" icon={LayoutDashboard} label={t.planner} />
              <NavItem view="sentinel" icon={Radar} label={t.sentinel} />
              <NavItem view="coach" icon={Sparkles} label={t.coach} />
              <NavItem view="shopping" icon={ShoppingCart} label={t.shopping} />
              <NavItem view="community" icon={Users} label={t.community} />
              
              <div className="pt-8 mb-4">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 px-4">{t.network}</div>
                <NavItem view="about" icon={Info} label={t.about} />
                <NavItem view="career" icon={Briefcase} label={t.career} />
              </div>
            </nav>

            <div className="mt-6 pt-4 border-t border-slate-100">
                <button 
                    onClick={() => { setCurrentView('settings'); setIsMobileMenuOpen(false); }}
                    className={`flex items-center gap-4 w-full p-4 rounded-3xl transition-all duration-500 ${
                      currentView === 'settings' 
                        ? 'bg-slate-900 text-white shadow-2xl' 
                        : 'bg-white/60 border border-white text-slate-600 hover:bg-white hover:text-emerald-600 shadow-sm'
                    }`}
                >
                    <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-white shadow-sm">
                        <SettingsIcon className="w-5 h-5 text-slate-600" />
                    </div>
                    <div className="text-left overflow-hidden">
                        <p className="text-sm font-black tracking-tight">{t.settings}</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 truncate">{t.prefHub}</p>
                    </div>
                </button>
            </div>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto p-6 md:p-12 lg:p-20 transition-all duration-500">
          <div className="max-w-7xl mx-auto pb-24">
              {currentView === 'planner' && (
                  <MealPlanner 
                      userPrefs={userPrefs} 
                      setUserPrefs={setUserPrefs}
                      plan={mealPlan} 
                      setPlan={setMealPlan}
                      onGoToCoach={() => setCurrentView('coach')}
                  />
              )}
              
              {currentView === 'sentinel' && (
                  <PriceSentinel 
                    userPrefs={userPrefs} 
                    watchlist={watchlist} 
                    setWatchlist={setWatchlist} 
                  />
              )}
              
              {currentView === 'coach' && (
                  <AiCoach userPrefs={userPrefs} />
              )}
              
              {currentView === 'shopping' && (
                  <ShoppingList plan={mealPlan} watchlist={watchlist} />
              )}

              {currentView === 'community' && (
                  <Community userPrefs={userPrefs} />
              )}

              {currentView === 'about' && (
                  <About userPrefs={userPrefs} translations={t} />
              )}

              {currentView === 'career' && (
                  <Career userPrefs={userPrefs} translations={t} />
              )}

              {currentView === 'settings' && (
                  <Settings userPrefs={userPrefs} setUserPrefs={setUserPrefs} />
              )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
