
import React, { useEffect, useState } from 'react';
import { VocalMetrics } from '../types';

interface AnalysisScreenProps {
  onFinished: (metrics: VocalMetrics) => void;
}

const AnalysisScreen: React.FC<AnalysisScreenProps> = ({ onFinished }) => {
  const [phase, setPhase] = useState(0);
  const phases = ["Extracting Spectrogram...", "Identifying Biomarkers...", "Analyzing Strain Patterns...", "Finalizing Score..."];

  useEffect(() => {
    const timer = setInterval(() => {
      setPhase(p => {
        if (p >= phases.length - 1) {
          clearInterval(timer);
          onFinished({
            score: 87,
            stability: 92,
            breathControl: 84,
            strainRisk: 12,
            endurance: 79,
            clarity: 95
          });
          return p;
        }
        return p + 1;
      });
    }, 1500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-full bg-slate-50 flex flex-col items-center justify-center p-8 space-y-12">
      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Futuristic Scanning Effect (Light Mode) */}
        <div className="absolute inset-0 border border-teal-500/10 rounded-full animate-[spin_10s_linear_infinite]"></div>
        <div className="absolute inset-4 border border-cyan-500/20 rounded-full animate-[spin_6s_linear_infinite_reverse]"></div>
        <div className="absolute inset-8 border border-teal-500/5 rounded-full"></div>
        
        <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center shadow-2xl shadow-teal-600/5 overflow-hidden relative border border-slate-100">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-teal-500/10 to-transparent w-full h-[200%] animate-[slide_3s_linear_infinite]" style={{ top: '-100%' }}></div>
          <svg className="w-24 h-24 text-teal-600 drop-shadow-sm" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2V22M12 2C15.5 2 18 4.5 18 8C18 11.5 15.5 14 12 14M12 2C8.5 2 6 4.5 6 8C6 11.5 8.5 14 12 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M12 22C15.5 22 18 19.5 18 16C18 12.5 15.5 10 12 10M12 22C8.5 22 6 19.5 6 16C6 12.5 8.5 10 12 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <div className="text-center space-y-4">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">AI Assessment in Progress</h2>
        <div className="flex flex-col items-center space-y-3">
          <p className="text-teal-600 text-xs font-black uppercase tracking-[0.3em]">{phases[phase]}</p>
          <div className="w-56 h-1.5 bg-slate-200 rounded-full overflow-hidden shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-teal-500 to-cyan-400 transition-all duration-700 shadow-sm"
              style={{ width: `${((phase + 1) / phases.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slide {
          0% { transform: translateY(0); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </div>
  );
};

export default AnalysisScreen;
