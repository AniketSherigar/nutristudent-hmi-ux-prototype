
import React from 'react';
import { UserPreferences } from '../types';
import { Briefcase, ArrowRight, MapPin, Clock, DollarSign } from 'lucide-react';

interface CareerProps {
  userPrefs: UserPreferences;
  translations: any;
}

const Career: React.FC<CareerProps> = ({ userPrefs, translations: t }) => {
  const jobs = [
    {
      title: userPrefs.language === 'Spanish' ? "Líder de Marca en el Campus" : "Campus Brand Lead",
      type: userPrefs.language === 'Spanish' ? "Medio tiempo / Remoto" : "Part-time / Remote",
      pay: "$20/hr + Bonus",
      location: userPrefs.location || "Global",
      tags: ["Marketing", "Social Media"]
    },
    {
      title: userPrefs.language === 'Spanish' ? "Pasante de Datos Nutricionales IA" : "AI Nutritional Data Intern",
      type: userPrefs.language === 'Spanish' ? "Pasantía / Remoto" : "Internship / Remote",
      pay: "Stipend + Equity",
      location: "Remote",
      tags: ["Engineering", "Data Science"]
    },
    {
      title: userPrefs.language === 'Spanish' ? "Gerente de Crecimiento Comunitario" : "Community Growth Manager",
      type: "Full-time",
      pay: userPrefs.language === 'Spanish' ? "Competitivo" : "Competitive",
      location: "Berlin / Remote",
      tags: ["Operations", "Student Support"]
    }
  ];

  return (
    <div className="space-y-20 animate-in fade-in slide-in-from-bottom-12 duration-1000">
      <div className="max-w-4xl">
        <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.85] mb-8">
          {t.careerTitle || 'Join the Kitchen.'}
        </h2>
        <p className="text-2xl text-slate-500 font-medium leading-relaxed max-w-2xl">
          {t.careerSub || 'We\'re always looking for talented students to help us redefine nutrition.'}
        </p>
      </div>

      <div className="space-y-8">
        <h3 className="text-xs font-black uppercase tracking-[0.4em] text-slate-400 ml-4">Open Positions</h3>
        {jobs.map((job, i) => (
          <div key={i} className="group bg-white p-10 md:p-12 rounded-[3.5rem] border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-700 cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
            <div className="space-y-4">
              <div className="flex gap-2">
                {job.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <h4 className="text-4xl font-black text-slate-900 tracking-tight group-hover:text-emerald-600 transition-colors">
                {job.title}
              </h4>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2 text-slate-400 text-sm font-bold">
                  <MapPin size={16} /> {job.location}
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-sm font-bold">
                  <Clock size={16} /> {job.type}
                </div>
                <div className="flex items-center gap-2 text-emerald-600 text-sm font-black">
                  <DollarSign size={16} /> {job.pay}
                </div>
              </div>
            </div>
            
            <button className="bg-slate-900 text-white w-20 h-20 rounded-[2rem] flex items-center justify-center group-hover:bg-emerald-600 transition-all shadow-xl hover:scale-110 active:scale-95">
              <ArrowRight size={32} />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white/40 backdrop-blur-xl border border-white p-12 rounded-[4rem] flex flex-col md:flex-row items-center justify-between gap-10">
        <div>
          <h3 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Don't see a role?</h3>
          <p className="text-slate-500 font-medium">Send us your CV and a story about your favorite budget meal.</p>
        </div>
        <button className="bg-white px-10 py-5 rounded-3xl font-black text-slate-900 border border-slate-200 hover:bg-slate-50 transition-all shadow-sm">
          General Application
        </button>
      </div>
    </div>
  );
};

export default Career;
