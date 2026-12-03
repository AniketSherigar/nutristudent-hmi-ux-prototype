
import React from 'react';
import { UserPreferences } from '../types';
import { Target, Heart, Zap, Shield, UserCircle, Coffee, Brain, Coins, FlameKindling } from 'lucide-react';

interface AboutProps {
  userPrefs: UserPreferences;
  translations: any;
}

const About: React.FC<AboutProps> = ({ userPrefs, translations: t }) => {
  const isSpanish = userPrefs.language === 'Spanish';

  return (
    <div className="space-y-24 animate-in fade-in slide-in-from-bottom-12 duration-1000">
      {/* Hero Section */}
      <div className="max-w-4xl">
        <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.85] mb-8">
          {isSpanish ? "Misión: No Morir de Hambre." : "The Mission to Not Starve."}
        </h2>
        <p className="text-2xl text-slate-500 font-medium leading-relaxed max-w-2xl">
          {isSpanish 
            ? "Creemos que tu potencial no debería limitarse a cuántas monedas encontraste debajo del sofá hoy." 
            : "We believe student potential shouldn't be limited by how many cents you found in the couch cushions this morning."}
        </p>
      </div>

      {/* Funny Core Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {[
          {
            title: isSpanish ? "Protocolo Anti-Ramen" : "Anti-Ramen Protocol",
            desc: isSpanish 
              ? "Estamos en una cruzada sagrada para demostrar que existen alimentos que no vienen en un vaso de plástico." 
              : "We're on a sacred crusade to prove that food exists outside of a plastic cup. No more 'flavor packets' for dinner.",
            icon: FlameKindling,
            color: "bg-orange-100 text-orange-600"
          },
          {
            title: isSpanish ? "Optimización de Monedas" : "Couch Coin Optimization",
            desc: isSpanish 
              ? "Nuestra IA es tan tacaña como tú. Hacemos que 5€ parezcan un banquete para un rey (o al menos para un estudiante)." 
              : "Our AI is as cheap as you are. We make €5 look like a feast for a king—or at least a very lucky freshman.",
            icon: Coins,
            color: "bg-emerald-100 text-emerald-600"
          },
          {
            title: isSpanish ? "Ratio Café-Código" : "Coffee-to-Code Ratio",
            desc: isSpanish 
              ? "Esta app fue construida con un 90% de cafeína y un 10% de esperanza. Entendemos las noches en vela." 
              : "This app was built on 90% caffeine and 10% pure hope. We understand the 3 AM 'I forgot to eat' panic.",
            icon: Coffee,
            color: "bg-blue-100 text-blue-600"
          },
          {
            title: isSpanish ? "Nutrición a Prueba de Fallos" : "Mistake-Proof Grub",
            desc: isSpanish 
              ? "¿Quemaste el agua? No te preocupes. Nuestras recetas están diseñadas para gente que confunde la sal con el azúcar." 
              : "Did you burn the water? No worries. Our recipes are designed for people who regularly confuse salt with sugar.",
            icon: Brain,
            color: "bg-purple-100 text-purple-600"
          }
        ].map((item, i) => (
          <div key={i} className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-xl flex flex-col items-start gap-8 group hover:shadow-2xl transition-all duration-500">
            <div className={`${item.color} p-5 rounded-3xl group-hover:scale-110 transition-transform`}>
              <item.icon className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">{item.title}</h3>
            <p className="text-lg text-slate-500 font-medium leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Meet the Founders */}
      <div className="space-y-12">
        <h3 className="text-xs font-black uppercase tracking-[0.4em] text-slate-400 ml-4">
          {t.founders || 'The Masterminds (Who also need to eat)'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {[
            { 
              name: "Aniket Sherigar", 
              role: t.ceo || "Co-Founder & CEO", 
              unofficial: isSpanish ? "Consumidor Jefe de Café" : "Chief Coffee Consumer" 
            },
            { 
              name: "Prabodh Jagtap", 
              role: t.cto || "Co-Founder & CTO", 
              unofficial: isSpanish ? "Creador Profesional de Bugs" : "Professional Bug Creator" 
            }
          ].map((founder, i) => (
            <div key={i} className="bg-white/40 backdrop-blur-xl border border-white p-10 rounded-[3rem] shadow-lg flex items-center gap-8 group hover:bg-white transition-all duration-500">
              <div className="w-24 h-24 bg-slate-900 rounded-[2rem] flex items-center justify-center text-white group-hover:bg-emerald-600 transition-colors shadow-xl">
                <UserCircle size={48} strokeWidth={1.2} />
              </div>
              <div>
                <h4 className="text-2xl font-black text-slate-900 tracking-tight">{founder.name}</h4>
                <p className="text-emerald-600 font-bold uppercase tracking-widest text-[10px] mt-1">{founder.role}</p>
                <p className="text-slate-400 italic text-sm mt-2">"{founder.unofficial}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* The "Grim Statistics" Section */}
      <div className="bg-orange-50/50 border border-orange-100 p-12 md:p-16 rounded-[4rem] space-y-10">
        <div className="text-center">
            <h3 className="text-3xl font-black text-slate-900 mb-2">{isSpanish ? "Estadísticas Reales" : "Real Student Stats"}</h3>
            <p className="text-slate-500 font-medium">{isSpanish ? "Lo que sucede cuando no usas nuestra app:" : "What happens when you don't use our app:"}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-2">
                <div className="text-4xl font-black text-orange-600">84%</div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{isSpanish ? "Cena: Tostadas" : "Dinner is just toast"}</p>
            </div>
            <div className="text-center space-y-2">
                <div className="text-4xl font-black text-orange-600">102%</div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{isSpanish ? "Probabilidad de Olvidar el Almuerzo" : "Likelihood of forgetting lunch"}</p>
            </div>
            <div className="text-center space-y-2">
                <div className="text-4xl font-black text-orange-600">€0.42</div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{isSpanish ? "Saldo Bancario Promedio" : "Average bank balance"}</p>
            </div>
        </div>
      </div>

      {/* Final Call to Action */}
      <div className="bg-slate-900 p-16 md:p-24 rounded-[4rem] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px]" />
        <div className="relative z-10 text-center space-y-8">
          <h3 className="text-4xl md:text-5xl font-black tracking-tight">Stop eating like a raccoon.</h3>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto font-medium">NutriStudent is currently preventing culinary disasters across 15+ university hubs worldwide.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
