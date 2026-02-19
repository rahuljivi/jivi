
export enum AppStep {
  WELCOME,
  ONBOARDING,
  DASHBOARD,
  SCREENING_HUB,
  VOICE_CHALLENGE,
  ANALYSIS,
  RESULTS,
  EXERCISE
}

export enum UserType {
  SINGER = 'Singer',
  TEACHER = 'Teacher',
  SPEAKER = 'Public Speaker',
  STUDENT = 'Student',
  OTHER = 'Other'
}

export interface UserProfile {
  name: string;
  age: string;
  userType: UserType;
  symptoms: string[];
}

export interface VocalMetrics {
  score: number;
  stability: number;
  breathControl: number;
  strainRisk: number;
  endurance: number;
  clarity: number;
}

export enum ChallengeType {
  POWER = 'Hold the Power',
  CLARITY = 'Clarity Read',
  FREEDOM = 'Speak Freely'
}
