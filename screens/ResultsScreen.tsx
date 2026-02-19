
import React from 'react';
import { VocalMetrics } from '../types';
import { ChevronLeft, Share2, Download, ShieldCheck, ArrowRight } from 'lucide-react';

interface ResultsScreenProps {
  metrics: VocalMetrics;
  onBack: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ metrics, onBack }) => {
  const subscores = [
    { label: "Stability", value: metrics.stability, color: "bg-teal-500", iconColor: "text-teal-600" },
    { label: "Breath Control", value: metrics.breathControl, color: "bg-cyan-500", iconColor: "text-cyan-600" },
    { label: "Endurance", value: metrics.endurance, color: "bg-blue-500", iconColor: "text-blue-600" },
    { label: "Clarity", value: metrics.clarity, color: "bg-emerald-500", iconColor: "text-emerald-600" },
    { label: "Strain Risk", value: metrics.strainRisk, color: "bg-red-500", inverse: true, iconColor: "text-red-600" }
  ];

  return (
    <div className="px-6 py-6 pb-32 animate-in fade-in slide-in-from-right-10 duration-500 bg-slate-50 min-h-full">
      <div className="flex justify-between items-center mb-8">
        <button onClick={onBack} className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-slate-100 shadow-sm active:scale-95"><ChevronLeft size={24} className="text-slate-900" /></button>
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Vocal Analysis</h2>
        <button className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-slate-100 shadow-sm active:scale-95"><Share2 size={20} className="text-slate-900" /></button>
      </div>

      {/* Main Score Glass Card (Light) */}
      <div className="bg-white rounded-[40px] p-8 mb-8 text-center relative overflow-hidden shadow-sm border border-slate-100 ring-1 ring-teal-500/5">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-500"></div>
        <p className="text-slate-400 text-xs font-black uppercase tracking-[0.2em] mb-3">Health Performance Index</p>
        <div className="text-8xl font-black text-slate-900 tracking-tighter mb-4">
          {metrics.score}<span className="text-2xl text-slate-200">/100</span>
        </div>
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-teal-50 rounded-full border border-teal-100 mb-6">
          <ShieldCheck size={16} className="text-teal-600" />
          <span className="text-[10px] font-black text-teal-700 uppercase tracking-widest">Clinical Grade Stability</span>
        </div>
        <p className="text-slate-500 text-sm font-semibold leading-relaxed px-4">
          Your vocal stability is exceptional. Biomarkers indicate high resonance and efficient breath management.
        </p>
      </div>

      {/* Metrics Breakdown */}
      <div className="space-y-6">
        <h3 className="text-slate-400 text-xs font-black uppercase tracking-[0.2em] px-2">Detailed Biomarkers</h3>
        <div className="grid grid-cols-1 gap-4">
          {subscores.map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-[28px] space-y-4 shadow-sm border border-slate-100 transition-all hover:shadow-md">
              <div className="flex justify-between items-center">
                <span className="text-slate-700 font-extrabold tracking-tight">{s.label}</span>
                <span className={`text-sm font-black ${s.inverse && s.value > 50 ? 'text-red-600' : 'text-teal-700'}`}>{s.value}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                <div 
                  className={`h-full ${s.color} transition-all duration-1000 delay-300 shadow-sm`}
                  style={{ width: `${s.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Area */}
      <div className="mt-10 space-y-4">
        <button 
          onClick={onBack}
          className="w-full py-5 bg-teal-600 text-white font-black rounded-[28px] text-lg active:scale-95 transition-all shadow-xl shadow-teal-600/20 flex items-center justify-center space-x-3"
        >
          <span>Finish & View Dashboard</span>
          <ArrowRight size={20} />
        </button>
        
        <div className="grid grid-cols-2 gap-4">
          <button className="py-4 bg-white border border-slate-100 text-slate-700 font-bold rounded-[24px] flex items-center justify-center space-x-2 transition-all text-sm shadow-sm active:bg-slate-50">
            <Download size={18} />
            <span>PDF Report</span>
          </button>
          <button className="py-4 bg-white border border-slate-100 text-slate-700 font-bold rounded-[24px] flex items-center justify-center space-x-2 transition-all text-sm shadow-sm active:bg-slate-50">
            <Share2 size={18} />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultsScreen;
