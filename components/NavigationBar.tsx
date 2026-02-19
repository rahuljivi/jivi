
import React from 'react';
import { AppStep } from '../types';
import { Home, Activity, User, Mic2, Plus } from 'lucide-react';

interface NavigationBarProps {
  currentStep: AppStep;
  onNavigate: (step: AppStep) => void;
}

const NavigationBar: React.FC<NavigationBarProps> = ({ currentStep, onNavigate }) => {
  const isActive = (step: AppStep) => currentStep === step;

  return (
    <div className="h-20 bg-white/90 backdrop-blur-2xl border-t border-slate-100 flex items-center justify-around px-2 pb-2 relative z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.02)]">
      <button 
        onClick={() => onNavigate(AppStep.DASHBOARD)}
        className={`flex flex-col items-center justify-center space-y-1 transition-all duration-300 ${isActive(AppStep.DASHBOARD) ? 'text-teal-600' : 'text-slate-400'}`}
      >
        <Home size={22} strokeWidth={isActive(AppStep.DASHBOARD) ? 2.5 : 2} />
        <span className="text-[10px] font-black uppercase tracking-widest">Home</span>
      </button>

      <button 
        className={`flex flex-col items-center justify-center space-y-1 text-slate-400`}
      >
        <Activity size={22} strokeWidth={2} />
        <span className="text-[10px] font-black uppercase tracking-widest">Stats</span>
      </button>

      {/* Center AI Orb Button (Vibrant Teal on Light) */}
      <div className="relative -top-8">
        <button 
          onClick={() => onNavigate(AppStep.SCREENING_HUB)}
          className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center shadow-2xl shadow-teal-600/40 active-glow animate-orb ring-8 ring-slate-50"
        >
          <Mic2 className="text-white" size={28} />
        </button>
      </div>

      <button 
        onClick={() => onNavigate(AppStep.EXERCISE)}
        className={`flex flex-col items-center justify-center space-y-1 transition-all duration-300 ${isActive(AppStep.EXERCISE) ? 'text-teal-600' : 'text-slate-400'}`}
      >
        <Plus size={22} strokeWidth={isActive(AppStep.EXERCISE) ? 2.5 : 2} />
        <span className="text-[10px] font-black uppercase tracking-widest">Plan</span>
      </button>

      <button 
        className={`flex flex-col items-center justify-center space-y-1 text-slate-400`}
      >
        <User size={22} strokeWidth={2} />
        <span className="text-[10px] font-black uppercase tracking-widest">Me</span>
      </button>
    </div>
  );
};

export default NavigationBar;
