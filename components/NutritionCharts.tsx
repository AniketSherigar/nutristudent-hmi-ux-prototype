
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { WeeklyPlan } from '../types';

interface NutritionChartsProps {
  plan: WeeklyPlan;
}

const COLORS = ['#10B981', '#3B82F6', '#F59E0B'];

const NutritionCharts: React.FC<NutritionChartsProps> = ({ plan }) => {
  const dailyData = plan.days.map(day => {
    let protein = 0, carbs = 0, fats = 0;
    day.meals.forEach(m => {
        protein += m.macros.protein;
        carbs += m.macros.carbs;
        fats += m.macros.fats;
    });
    return { name: day.day.substring(0, 3), Protein: Math.round(protein), Carbs: Math.round(carbs), Fats: Math.round(fats) };
  });

  const totalMacros = dailyData.reduce((acc, curr) => ({
      Protein: acc.Protein + curr.Protein,
      Carbs: acc.Carbs + curr.Carbs,
      Fats: acc.Fats + curr.Fats
  }), { Protein: 0, Carbs: 0, Fats: 0 });

  const pieData = [
    { name: 'Protein', value: totalMacros.Protein },
    { name: 'Carbs', value: totalMacros.Carbs },
    { name: 'Fats', value: totalMacros.Fats },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
        <h3 className="text-xl font-black text-slate-800 mb-6">Daily Macros</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{fill: '#94a3b8', fontWeight: 600, fontSize: 12}} axisLine={false} tickLine={false} dy={10} />
              <YAxis tick={{fill: '#94a3b8', fontWeight: 600, fontSize: 12}} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }} cursor={{fill: '#f8fafc'}} />
              <Bar dataKey="Protein" stackId="a" fill="#10B981" radius={[0, 0, 4, 4]} />
              <Bar dataKey="Carbs" stackId="a" fill="#3B82F6" />
              <Bar dataKey="Fats" stackId="a" fill="#F59E0B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
        <h3 className="text-xl font-black text-slate-800 mb-6">Macro Balance</h3>
        <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={8} dataKey="value">
                    {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />)}
                </Pie>
                <Tooltip />
            </PieChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default NutritionCharts;
