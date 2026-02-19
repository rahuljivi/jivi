
import React from 'react';
import { ShieldCheck } from 'lucide-react';

const WelcomeScreen: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="h-full flex flex-col items-center justify-between px-8 py-12 bg-slate-50 overflow-hidden relative">
      {/* Background Soft Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[50%] bg-teal-500/5 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[40%] bg-cyan-500/5 blur-[80px] rounded-full"></div>
      
      <div className="mt-20 flex flex-col items-center text-center space-y-4 relative z-10">
        <div className="w-24 h-24 bg-gradient-to-tr from-teal-500 to-cyan-400 rounded-3xl flex items-center justify-center shadow-xl mb-6">
          <ShieldCheck size={48} className="text-white" />
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Vocalis <span className="text-teal-600">AI</span>
        </h1>
        <p className="text-slate-500 text-lg font-medium max-w-xs">
          Understand. Train. <br />Protect Your Voice.
        </p>
      </div>

      <div className="w-full space-y-4 relative z-10">
        <button 
          onClick={onStart}
          className="w-full py-5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-3xl text-lg transition-all active:scale-[0.98] shadow-lg shadow-teal-600/20"
        >
          Start Vocal Check
        </button>
        <button className="w-full py-5 border border-slate-200 bg-white text-slate-700 font-bold rounded-3xl text-lg hover:bg-slate-50 transition-all shadow-sm">
          Login
        </button>
        <p className="text-center text-slate-400 text-xs mt-4 font-semibold uppercase tracking-widest">
          Clinical Grade Voice Health System
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;
