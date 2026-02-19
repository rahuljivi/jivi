
import React from 'react';
import { UserProfile, VocalMetrics, AppStep } from '../types';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Zap, Droplets, Mic, ChevronRight } from 'lucide-react';

interface DashboardScreenProps {
  profile: UserProfile | null;
  metrics: VocalMetrics | null;
  onNavigate: (step: AppStep) => void;
  onStartScreening: () => void;
}

const mockTrend = [
  { day: 'Mon', score: 72 },
  { day: 'Tue', score: 78 },
  { day: 'Wed', score: 75 },
  { day: 'Thu', score: 82 },
  { day: 'Fri', score: 88 },
  { day: 'Sat', score: 85 },
  { day: 'Sun', score: 92 },
];

const DashboardScreen: React.FC<DashboardScreenProps> = ({ profile, metrics, onNavigate, onStartScreening }) => {
  const currentScore = metrics?.score || 84;

  return (
    <div className="px-6 py-6 space-y-8 pb-32">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Good Morning,</p>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">{profile?.name || 'Vocalist'}</h2>
        </div>
        <div className="w-12 h-12 bg-white rounded-2xl border border-slate-100 flex items-center justify-center shadow-sm">
          <Activity className="text-teal-600" size={24} />
        </div>
      </div>

      {/* Main Score Card (Light One UI Style) */}
      <div className="glass rounded-[32px] p-8 flex flex-col items-center justify-center space-y-4 relative overflow-hidden active-glow border-slate-100">
        <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 blur-[40px] rounded-full"></div>
        <div className="relative">
          <svg className="w-48 h-48 transform -rotate-90">
            <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100" />
            <circle 
              cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="8" fill="transparent" 
              strokeDasharray={2 * Math.PI * 88}
              strokeDashoffset={2 * Math.PI * 88 * (1 - currentScore / 100)}
              strokeLinecap="round"
              className="text-teal-500 drop-shadow-[0_2px_4px_rgba(20,184,166,0.1)]"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-6xl font-black text-slate-900 tracking-tighter">{currentScore}</span>
            <span className="text-[10px] font-black text-teal-600 uppercase tracking-[0.2em]">Health Score</span>
          </div>
        </div>
        <div className="flex space-x-2 px-4 py-2 bg-teal-50 rounded-full border border-teal-100">
          <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse mt-1"></div>
          <p className="text-teal-700 text-xs font-bold">Voice performing optimally.</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={onStartScreening}
          className="bg-white border border-slate-100 p-6 rounded-[24px] flex flex-col space-y-4 hover:bg-slate-50 transition-all shadow-sm group active:scale-95"
        >
          <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
             <Mic className="text-teal-600" size={20} />
          </div>
          <div>
            <h4 className="text-slate-900 font-bold">Retest</h4>
            <p className="text-slate-400 text-xs font-medium">Run AI Screening</p>
          </div>
        </button>
        <button 
          onClick={() => onNavigate(AppStep.EXERCISE)}
          className="bg-white border border-slate-100 p-6 rounded-[24px] flex flex-col space-y-4 hover:bg-slate-50 transition-all shadow-sm group active:scale-95"
        >
          <div className="w-10 h-10 bg-cyan-50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
             <Zap className="text-cyan-600" size={20} />
          </div>
          <div>
            <h4 className="text-slate-900 font-bold">Exercise</h4>
            <p className="text-slate-400 text-xs font-medium">Daily Warmup</p>
          </div>
        </button>
      </div>

      {/* 7-Day Trend (Clean Light Style) */}
      <div className="bg-white rounded-[32px] p-6 space-y-6 shadow-sm border border-slate-100">
        <div className="flex justify-between items-center">
          <h3 className="text-slate-900 font-extrabold tracking-tight">Vocal Stability</h3>
          <span className="text-teal-600 text-xs font-bold flex items-center bg-teal-50 px-3 py-1.5 rounded-full border border-teal-100">
            Past 7 Days <ChevronRight size={14} className="ml-1" />
          </span>
        </div>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockTrend}>
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#0d9488" 
                strokeWidth={4} 
                dot={{ fill: '#0d9488', r: 4, strokeWidth: 2, stroke: '#fff' }} 
                activeDot={{ r: 6, fill: '#0d9488', strokeWidth: 4, stroke: '#fff' }}
              />
              <XAxis dataKey="day" hide />
              <YAxis hide domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #f1f5f9', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', fontSize: '12px', fontWeight: 'bold' }}
                itemStyle={{ color: '#0f172a' }}
                cursor={{ stroke: '#f1f5f9', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Smart Suggestions */}
      <div className="space-y-4">
        <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest px-1">Recommended for You</h3>
        <div className="space-y-3">
          {[
            { icon: <Zap size={18} />, title: "5 Min Warmup", desc: "Focus on resonance", time: "Now", color: "bg-amber-50 text-amber-600" },
            { icon: <Droplets size={18} />, title: "Hydration", desc: "Drink 250ml water", time: "Every 2h", color: "bg-blue-50 text-blue-600" }
          ].map((item, i) => (
            <div key={i} className="bg-white p-4 rounded-[24px] flex items-center justify-between border border-slate-100 shadow-sm active:scale-[0.98] transition-all">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.color}`}>
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-slate-900 text-sm font-bold tracking-tight">{item.title}</h4>
                  <p className="text-slate-400 text-xs font-medium">{item.desc}</p>
                </div>
              </div>
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardScreen;
