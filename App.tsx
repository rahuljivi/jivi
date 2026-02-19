
import React, { useState, useEffect } from 'react';
import { AppStep, UserProfile, UserType, VocalMetrics, ChallengeType } from './types';
import WelcomeScreen from './screens/WelcomeScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import DashboardScreen from './screens/DashboardScreen';
import ScreeningHubScreen from './screens/ScreeningHubScreen';
import VoiceChallengeScreen from './screens/VoiceChallengeScreen';
import AnalysisScreen from './screens/AnalysisScreen';
import ResultsScreen from './screens/ResultsScreen';
import ExerciseScreen from './screens/ExerciseScreen';
import NavigationBar from './components/NavigationBar';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.WELCOME);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [activeChallenge, setActiveChallenge] = useState<ChallengeType | null>(null);
  const [lastMetrics, setLastMetrics] = useState<VocalMetrics | null>(null);
  const [hasCompletedFirstCheck, setHasCompletedFirstCheck] = useState(false);

  useEffect(() => {
    // Persistence could go here
  }, []);

  const handleStartOnboarding = () => setCurrentStep(AppStep.ONBOARDING);
  
  const handleProfileComplete = (newProfile: UserProfile) => {
    setProfile(newProfile);
    setCurrentStep(AppStep.SCREENING_HUB);
  };

  const handleStartChallenge = (type: ChallengeType) => {
    setActiveChallenge(type);
    setCurrentStep(AppStep.VOICE_CHALLENGE);
  };

  const handleChallengeComplete = () => {
    setCurrentStep(AppStep.ANALYSIS);
  };

  const handleAnalysisComplete = (metrics: VocalMetrics) => {
    setLastMetrics(metrics);
    setHasCompletedFirstCheck(true);
    setCurrentStep(AppStep.RESULTS);
  };

  const renderScreen = () => {
    switch (currentStep) {
      case AppStep.WELCOME:
        return <WelcomeScreen onStart={handleStartOnboarding} />;
      case AppStep.ONBOARDING:
        return <OnboardingScreen onComplete={handleProfileComplete} />;
      case AppStep.DASHBOARD:
        return <DashboardScreen 
                  profile={profile} 
                  metrics={lastMetrics} 
                  onNavigate={(step) => setCurrentStep(step)}
                  onStartScreening={() => setCurrentStep(AppStep.SCREENING_HUB)} 
                />;
      case AppStep.SCREENING_HUB:
        return <ScreeningHubScreen 
                  onBack={() => setCurrentStep(AppStep.DASHBOARD)} 
                  onSelectChallenge={handleStartChallenge}
                  hideBack={!hasCompletedFirstCheck} 
                />;
      case AppStep.VOICE_CHALLENGE:
        return <VoiceChallengeScreen type={activeChallenge!} onComplete={handleChallengeComplete} onCancel={() => setCurrentStep(AppStep.SCREENING_HUB)} />;
      case AppStep.ANALYSIS:
        return <AnalysisScreen onFinished={handleAnalysisComplete} />;
      case AppStep.RESULTS:
        return <ResultsScreen metrics={lastMetrics!} onBack={() => setCurrentStep(AppStep.DASHBOARD)} />;
      case AppStep.EXERCISE:
        return <ExerciseScreen onFinish={() => setCurrentStep(AppStep.DASHBOARD)} />;
      default:
        // Added missing metrics prop to DashboardScreen for the default state
        return <DashboardScreen 
                  profile={profile} 
                  metrics={lastMetrics}
                  onNavigate={(step) => setCurrentStep(step)} 
                  onStartScreening={() => setCurrentStep(AppStep.SCREENING_HUB)} 
                />;
    }
  };

  const showNav = hasCompletedFirstCheck && [AppStep.DASHBOARD, AppStep.SCREENING_HUB, AppStep.RESULTS, AppStep.EXERCISE].includes(currentStep);

  return (
    <div className="relative w-full h-screen bg-slate-50 overflow-hidden flex flex-col font-sans select-none text-slate-900">
      {/* S24 Notch/Status Bar Simulation Area (Light Mode) */}
      <div className="h-10 w-full flex items-center justify-between px-6 bg-slate-50 z-50">
        <span className="text-xs font-semibold text-slate-900">9:41</span>
        <div className="flex space-x-2 items-center">
          <div className="w-4 h-3 rounded-sm border border-slate-300 relative">
             <div className="absolute left-0.5 top-0.5 bottom-0.5 right-1 bg-slate-800 rounded-sm"></div>
          </div>
          <div className="w-3 h-3 rounded-full bg-slate-800"></div>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto scroll-smooth">
        {renderScreen()}
      </main>

      {showNav && (
        <NavigationBar 
          currentStep={currentStep} 
          onNavigate={(step) => setCurrentStep(step)}
        />
      )}
    </div>
  );
};

export default App;
