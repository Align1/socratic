
export enum View {
  HOME = 'HOME',
  DIALOGUE = 'DIALOGUE',
  JOURNAL = 'JOURNAL',
  WISDOM = 'WISDOM',
  ONBOARDING = 'ONBOARDING',
  REFLECTION = 'REFLECTION',
  PAYWALL = 'PAYWALL',
  SETTINGS = 'SETTINGS',
  DEEP_DIVE = 'DEEP_DIVE',
  AUTH = 'AUTH'
}

export type SubscriptionTier = 'free' | 'pro';

export type WidgetStyle = 'classic' | 'dark' | 'glass' | 'stone';

export interface UserSubscription {
  tier: SubscriptionTier;
  quotesToday: number;
  lastQuoteDate: string;
  widgetStyle?: WidgetStyle;
  streakCount: number;
  lastReflectionDate?: string;
}

export interface Quote {
  text: string;
  author: string;
  context?: string;
  deepDive?: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface JournalEntry {
  id: string;
  date: string;
  content: string;
  prompt?: string;
}
