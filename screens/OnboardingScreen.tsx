
import React, { useState } from 'react';
import { UserProfile, UserType } from '../types';
import { ChevronRight } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: (profile: UserProfile) => void;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [userType, setUserType] = useState<UserType>(UserType.SINGER);
  const [symptoms, setSymptoms] = useState<string[]>([]);

  const symptomOptions = ['Hoarseness', 'Fatigue', 'Throat Pain', 'Pitch Breaks', 'None'];

  const toggleSymptom = (s: string) => {
    if (s === 'None') {
      setSymptoms(['None']);
    } else {
      const filtered = symptoms.filter(item => item !== 'None');
      if (filtered.includes(s)) {
        setSymptoms(filtered.filter(item => item !== s));
      } else {
        setSymptoms([...filtered, s]);
      }
    }
  };

  const isNextDisabled = () => {
    if (step === 0) return name.trim().length === 0 || age.trim().length === 0;
    if (step === 2) return symptoms.length === 0;
    return false;
  };

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      onComplete({ name, age, userType, symptoms });
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-50 px-8 py-10">
      <div className="flex justify-between items-center mb-12">
        <div className="flex space-x-1">
          {[0, 1, 2].map(i => (
            <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i <= step ? 'w-8 bg-teal-600' : 'w-2 bg-slate-200'}`} />
          ))}
        </div>
        <span className="text-slate-400 text-sm font-bold">Step {step + 1} of 3</span>
      </div>

      <div className="flex-1">
        {step === 0 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">What's your identity?</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-4">Full Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Reed"
                  className="w-full bg-white border border-slate-200 rounded-3xl py-5 px-6 text-slate-900 text-lg focus:outline-none focus:border-teal-500 transition-colors shadow-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-4">Age</label>
                <input 
                  type="number" 
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="24"
                  className="w-full bg-white border border-slate-200 rounded-3xl py-5 px-6 text-slate-900 text-lg focus:outline-none focus:border-teal-500 transition-colors shadow-sm"
                />
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">Your voice usage?</h2>
            <div className="grid grid-cols-1 gap-4">
              {Object.values(UserType).map(type => (
                <button
                  key={type}
                  onClick={() => setUserType(type)}
                  className={`w-full py-5 px-6 rounded-3xl text-left border transition-all duration-300 shadow-sm ${userType === type ? 'bg-teal-50 border-teal-500 text-teal-700 ring-2 ring-teal-500/10' : 'bg-white border-slate-200 text-slate-600'}`}
                >
                  <span className="text-lg font-bold">{type}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">Any recent symptoms?</h2>
            <div className="grid grid-cols-1 gap-4">
              {symptomOptions.map(s => (
                <button
                  key={s}
                  onClick={() => toggleSymptom(s)}
                  className={`w-full py-5 px-6 rounded-3xl text-left border transition-all duration-300 shadow-sm ${symptoms.includes(s) ? 'bg-teal-50 border-teal-500 text-teal-700 ring-2 ring-teal-500/10' : 'bg-white border-slate-200 text-slate-600'}`}
                >
                  <span className="text-lg font-bold">{s}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <button 
        disabled={isNextDisabled()}
        onClick={handleNext}
        className={`w-full py-5 flex items-center justify-center space-x-3 rounded-3xl text-lg font-bold transition-all ${isNextDisabled() ? 'bg-slate-200 text-slate-400' : 'bg-teal-600 text-white shadow-lg shadow-teal-600/20 active:scale-95'}`}
      >
        <span>{step === 2 ? 'Complete Setup' : 'Continue'}</span>
        <ChevronRight size={20} strokeWidth={3} />
      </button>
    </div>
  );
};

// Fixed missing default export
export default OnboardingScreen;
