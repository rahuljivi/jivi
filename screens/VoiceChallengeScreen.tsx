
import React, { useState, useEffect, useRef } from 'react';
import { ChallengeType } from '../types';
import { X, Mic, Info } from 'lucide-react';

interface VoiceChallengeScreenProps {
  type: ChallengeType;
  onComplete: () => void;
  onCancel: () => void;
}

const VoiceChallengeScreen: React.FC<VoiceChallengeScreenProps> = ({ type, onComplete, onCancel }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const duration = type === ChallengeType.POWER ? 10 : type === ChallengeType.FREEDOM ? 20 : 15;

  const startRecording = () => {
    setIsRecording(true);
    setProgress(0);
    
    timerRef.current = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timerRef.current!);
          onComplete();
          return 100;
        }
        setVolume(Math.random() * 60 + 20); // Simulated volume
        return prev + (100 / (duration * 10)); // Increment over time
      });
    }, 100);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const getInstructions = () => {
    switch(type) {
      case ChallengeType.POWER: return "Take a deep breath and hold an 'AH' sound at a comfortable pitch for 10 seconds.";
      case ChallengeType.CLARITY: return "Read the text below clearly. Articulate your consonants and maintain a steady pace.";
      case ChallengeType.FREEDOM: return "Speak naturally about your morning routine or a recent conversation.";
    }
  };

  return (
    <div className="h-full bg-slate-50 flex flex-col p-8 pb-12 animate-in fade-in zoom-in-95 duration-700">
      <div className="flex justify-between items-center mb-10">
        <button onClick={onCancel} className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-slate-200 shadow-sm active:scale-95 transition-all"><X size={20} className="text-slate-600" /></button>
        <span className="text-[10px] font-black text-teal-700 bg-teal-50 px-4 py-2 rounded-full uppercase tracking-widest border border-teal-200 shadow-sm">Challenge Mode</span>
        <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-slate-200 shadow-sm active:scale-95 transition-all"><Info size={20} className="text-slate-600" /></button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">{type}</h2>
          <p className="text-slate-500 text-base font-medium max-w-[280px] mx-auto leading-relaxed">{getInstructions()}</p>
        </div>

        {type === ChallengeType.CLARITY && (
          <div className="bg-white p-6 rounded-[28px] text-lg text-slate-700 font-semibold italic text-center max-w-xs leading-relaxed border border-slate-100 shadow-sm ring-4 ring-teal-500/5">
            "The quick brown fox jumps over the lazy dog. Voice health is the foundation of effective communication."
          </div>
        )}

        <div className="relative w-72 h-72 flex items-center justify-center">
          {/* Dynamic Wave Visualization (Light Mode) */}
          <div className="absolute inset-0 flex items-center justify-center space-x-1">
            {[...Array(12)].map((_, i) => (
              <div 
                key={i} 
                className={`w-2 rounded-full transition-all duration-150 ${isRecording ? 'bg-teal-500' : 'bg-slate-200'}`}
                style={{ 
                  height: isRecording ? `${Math.max(10, Math.random() * volume)}%` : '10px',
                  opacity: isRecording ? 0.6 + (Math.random() * 0.4) : 0.3
                }}
              />
            ))}
          </div>
          
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            <circle cx="144" cy="144" r="130" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-200/50" />
            <circle 
              cx="144" cy="144" r="130" stroke="currentColor" strokeWidth="8" fill="transparent" 
              strokeDasharray={2 * Math.PI * 130}
              strokeDashoffset={2 * Math.PI * 130 * (1 - progress / 100)}
              strokeLinecap="round"
              className="text-teal-600 drop-shadow-[0_4px_12px_rgba(13,148,136,0.2)] transition-all duration-300"
            />
          </svg>

          <button 
            onClick={isRecording ? undefined : startRecording}
            className={`w-32 h-32 rounded-full flex items-center justify-center relative z-10 transition-all duration-500 shadow-2xl ${isRecording ? 'bg-teal-600 shadow-teal-600/30 scale-90' : 'bg-white hover:bg-slate-50 border border-slate-100'}`}
          >
            {isRecording ? (
              <div className="text-white flex flex-col items-center">
                <span className="text-4xl font-black">{Math.ceil((1 - progress/100) * duration)}</span>
                <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Sec</span>
              </div>
            ) : (
              <Mic className="text-teal-600" size={48} />
            )}
          </button>
        </div>

        {isRecording && (
          <div className="flex items-center space-x-4 animate-pulse">
            <div className="px-6 py-3 rounded-full bg-teal-50 border border-teal-100 flex items-center space-x-3 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-teal-600"></div>
              <span className="text-teal-700 text-sm font-black tracking-widest uppercase">Capturing Audio...</span>
            </div>
          </div>
        )}
      </div>

      {!isRecording && (
        <button 
          onClick={startRecording}
          className="w-full py-6 bg-teal-600 text-white font-black rounded-[28px] text-xl shadow-xl shadow-teal-600/20 active:scale-[0.98] transition-all"
        >
          Begin Recording
        </button>
      )}
    </div>
  );
};

export default VoiceChallengeScreen;
