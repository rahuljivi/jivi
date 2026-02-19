
import React, { useState, useEffect } from 'react';
import { ChevronLeft, Wind, Play, RotateCcw } from 'lucide-react';

const ExerciseScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [isActive, setIsActive] = useState(false);
  const [featherY, setFeatherY] = useState(50); // 0 to 100
  const [timer, setTimer] = useState(60);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isActive && timer > 0) {
      interval = setInterval(() => {
        setTimer(t => t - 1);
        setFeatherY(prev => Math.min(80, Math.max(20, prev + (Math.random() * 10 - 5))));
      }, 1000);
    } else if (timer === 0) {
      setIsActive(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timer]);

  return (
    <div className="h-full bg-slate-50 flex flex-col p-6 pb-12 overflow-hidden">
      <div className="flex justify-between items-center mb-10">
        <button onClick={onFinish} className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-slate-100 shadow-sm active:scale-95"><ChevronLeft size={24} className="text-slate-900" /></button>
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Daily Recovery</h2>
        <button onClick={() => { setTimer(60); setIsActive(false); }} className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-slate-100 shadow-sm active:scale-95"><RotateCcw size={20} className="text-slate-900" /></button>
      </div>

      <div className="flex-1 flex flex-col items-center relative">
        <div className="text-center space-y-2 mb-10">
          <h3 className="text-3xl font-black text-slate-900 tracking-tight">Feather Breath</h3>
          <p className="text-slate-500 font-semibold text-sm max-w-[280px]">Maintain steady exhalation to hover within the target zone.</p>
        </div>

        <div className="w-full max-w-xs h-[420px] bg-white rounded-[40px] relative border border-slate-100 flex items-center justify-center overflow-hidden shadow-sm">
          {/* Target Zone (Light Mode) */}
          <div className="absolute top-[40%] left-0 w-full h-[20%] bg-teal-50 border-y border-teal-200"></div>
          
          <div className="absolute inset-0 pointer-events-none opacity-20">
             <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-slate-200"></div>
          </div>

          {/* Feather Indicator */}
          <div 
            className="absolute transition-all duration-700 ease-in-out z-10"
            style={{ top: `${featherY}%` }}
          >
            <div className={`p-4 rounded-3xl transition-all duration-500 ${isActive ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30 scale-110' : 'bg-slate-100 text-slate-300'}`}>
               <Wind size={40} className={isActive ? 'animate-bounce' : ''} />
            </div>
          </div>

          <div className="absolute top-6 right-6 bg-slate-900 px-4 py-2 rounded-2xl shadow-lg border border-white/20">
            <span className="text-white font-mono font-black text-sm">{Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}</span>
          </div>
        </div>

        <div className="mt-10 w-full space-y-8">
          <div className="flex justify-center space-x-12">
             <div className="text-center">
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Stability</p>
                <p className="text-teal-700 text-2xl font-black">94%</p>
             </div>
             <div className="text-center">
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Efficiency</p>
                <p className="text-slate-900 text-2xl font-black">Optimal</p>
             </div>
          </div>

          <button 
            onClick={() => setIsActive(!isActive)}
            className={`w-full py-6 flex items-center justify-center space-x-3 rounded-[32px] text-xl font-black transition-all active:scale-95 shadow-xl ${isActive ? 'bg-white border border-slate-100 text-slate-600' : 'bg-teal-600 text-white shadow-teal-600/20'}`}
          >
            {isActive ? <span>Pause Session</span> : (
              <>
                <Play fill="currentColor" size={24} className="mr-1" />
                <span>Begin Training</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExerciseScreen;
