
import React from 'react';
import { ChallengeType } from '../types';
import { ChevronLeft, Volume2, AlignLeft, MessageSquare } from 'lucide-react';

interface ScreeningHubScreenProps {
  onBack: () => void;
  onSelectChallenge: (type: ChallengeType) => void;
  hideBack?: boolean;
}

const ScreeningHubScreen: React.FC<ScreeningHubScreenProps> = ({ onBack, onSelectChallenge, hideBack = false }) => {
  const challenges = [
    {
      type: ChallengeType.POWER,
      title: "Hold the Power",
      desc: "Maintain a stable vowel sound to test phonation stability and support.",
      icon: <Volume2 className="text-teal-600" size={28} />,
      metric: "10 Seconds",
      color: "bg-teal-50 border-teal-100"
    },
    {
      type: ChallengeType.CLARITY,
      title: "Clarity Read",
      desc: "Read a standard text block to analyze articulation and breath pausing.",
      icon: <AlignLeft className="text-cyan-600" size={28} />,
      metric: "Paragraph",
      color: "bg-cyan-50 border-cyan-100"
    },
    {
      type: ChallengeType.FREEDOM,
      title: "Speak Freely",
      desc: "Natural speech analysis to detect emotional tone and energy patterns.",
      icon: <MessageSquare className="text-blue-600" size={28} />,
      metric: "20 Seconds",
      color: "bg-blue-50 border-blue-100"
    }
  ];

  return (
    <div className="px-8 py-8 space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-500 bg-slate-50 min-h-full">
      <div className="flex items-center space-x-4">
        {!hideBack && (
          <button onClick={onBack} className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-slate-100 shadow-sm active:scale-95">
            <ChevronLeft className="text-slate-900" size={24} />
          </button>
        )}
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          {hideBack ? 'First Vocal Check' : 'Voice Challenges'}
        </h2>
      </div>

      <p className="text-slate-500 font-medium leading-relaxed">
        {hideBack 
          ? "Establish your baseline vocal biomarkers. Choose a challenge below to begin your analysis." 
          : "Choose a challenge to update your vocal biomarkers and track your long-term stability."}
      </p>

      <div className="space-y-6">
        {challenges.map((c, i) => (
          <button 
            key={i}
            onClick={() => onSelectChallenge(c.type)}
            className="w-full bg-white p-8 rounded-[32px] text-left space-y-6 shadow-sm border border-slate-100 hover:shadow-md transition-all group active:scale-[0.98]"
          >
            <div className="flex justify-between items-start">
              <div className={`p-4 rounded-3xl ${c.color} group-hover:scale-110 transition-transform`}>
                {c.icon}
              </div>
              <span className="text-[10px] font-black text-teal-700 bg-teal-50 px-4 py-2 rounded-full uppercase tracking-widest border border-teal-100">
                {c.metric}
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">{c.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{c.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ScreeningHubScreen;
