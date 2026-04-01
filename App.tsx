
import React, { useState, useEffect } from 'react';
import { Preferences } from '@capacitor/preferences';
import { View, UserSubscription, Quote } from './types';
import { INITIAL_QUOTES, Icons } from './constants';
import HomeView from './components/HomeView';
import DialogueView from './components/DialogueView';
import JournalView from './components/JournalView';
import WisdomView from './components/WisdomView';
import SplashScreen from './components/SplashScreen';
import OnboardingView from './components/OnboardingView';
import ReflectionView from './components/ReflectionView';
import PaywallView from './components/PaywallView';
import SettingsView from './components/SettingsView';
import DeepDiveView from './components/DeepDiveView';
import AuthView from './components/AuthView';
import { supabase } from './supabaseClient';
import { updateSubscription, getProfile, saveJournalEntry } from './supabaseService';

import socratesData from './socrates_365.json';

// Writes widget data to the shared App Group / SharedPreferences so the
// native iOS Widget Extension and Android AppWidget can read it.
const syncWidgetData = async (quote: Quote) => {
  try {
    await Preferences.set({ key: 'widget_quote', value: quote.text });
    await Preferences.set({ key: 'widget_author', value: quote.author });
    await Preferences.set({ key: 'widget_date', value: new Date().toDateString() });
  } catch {
    // Silently fail in browser / dev environment where native is unavailable
  }
};

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [dailyQuote, setDailyQuote] = useState<Quote>(INITIAL_QUOTES[0]);
  const [subscription, setSubscription] = useState<UserSubscription>({
    tier: 'free',
    quotesToday: 0,
    lastQuoteDate: new Date().toDateString(),
    widgetStyle: 'classic',
    streakCount: 0,
    lastReflectionDate: ''
  });
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    // Auth Listener
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription: authListener } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    // Payment Success Handler (Stripe or Lemon Squeezy)
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('session_id') || urlParams.has('success')) {
      const upgrade = async () => {
        const updated: UserSubscription = { ...subscription, tier: 'pro' };
        setSubscription(updated);
        localStorage.setItem('socratic_subscription', JSON.stringify(updated));

        if (session?.user) {
          await updateSubscription(session.user.id, updated);
        }

        // Clean URL
        window.history.replaceState({}, document.title, window.location.pathname);
        alert("Welcome to the Inner Circle. Your Pro journey has begun.");
      };
      upgrade();
    }

    return () => authListener.unsubscribe();
  }, [session, subscription]);

  useEffect(() => {
    if (session?.user) {
      const loadUserData = async () => {
        try {
          // Fetch Cloud Profile
          const profile = await getProfile(session.user.id);
          if (profile) {
            setSubscription(prev => {
              const updated = {
                ...prev,
                tier: profile.tier,
                streakCount: profile.streak_count,
                lastReflectionDate: profile.last_reflection_date,
                widgetStyle: profile.widget_style || prev.widgetStyle
              };
              localStorage.setItem('socratic_subscription', JSON.stringify(updated));
              return updated;
            });
          } else {
            // New user, initialize their cloud profile with local data
            const savedSub = localStorage.getItem('socratic_subscription');
            if (savedSub) {
              const sub = JSON.parse(savedSub);
              updateSubscription(session.user.id, sub).catch(console.error);
            }
          }

          // Note: In a full implementation, we would also merge journal entries here
        } catch (err) {
          console.error("Supabase Hydration Error:", err);
        }
      };
      loadUserData();
    }
  }, [session]);
  useEffect(() => {
    // Load subscription
    const savedSub = localStorage.getItem('socratic_subscription');
    const todayStr = new Date().toDateString();

    if (savedSub) {
      const sub = JSON.parse(savedSub) as UserSubscription;
      if (sub.lastQuoteDate !== todayStr) {
        sub.quotesToday = 0;
        sub.lastQuoteDate = todayStr;
      }

      // Check for streak reset if they missed more than one day
      if (sub.lastReflectionDate) {
        const lastRef = new Date(sub.lastReflectionDate);
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const isMissed = lastRef < yesterday && sub.lastReflectionDate !== yesterday.toDateString();

        if (isMissed) {
          sub.streakCount = 0;
        }
      }

      setSubscription(sub);
    }

    // Persist daily quote mapping to the 365 days file
    const storedQuote = localStorage.getItem('socratic_daily_quote');
    const storedDate = localStorage.getItem('socratic_quote_date');

    if (storedQuote && storedDate === todayStr) {
      const parsed = JSON.parse(storedQuote);
      setDailyQuote(parsed);
      syncWidgetData(parsed); // Ensure widget always has fresh data on app open
    } else {
      // Calculate day of year (1-365)
      const now = new Date();
      const start = new Date(now.getFullYear(), 0, 0);
      const diff = (now.getTime() - start.getTime()) + ((start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000);
      const oneDay = 1000 * 60 * 60 * 24;
      const dayOfYear = Math.floor(diff / oneDay);

      // Get quote from the 365 file
      const quoteEntry = socratesData.quotes.find(q => q.day === dayOfYear) || socratesData.quotes[0];
      const newQuote: Quote = {
        text: quoteEntry.quote,
        author: socratesData.author
      };

      setDailyQuote(newQuote);
      localStorage.setItem('socratic_daily_quote', JSON.stringify(newQuote));
      localStorage.setItem('socratic_quote_date', todayStr);
      syncWidgetData(newQuote); // Push new quote to native widget shared storage
    }

    // Check if user has completed onboarding
    const hasOnboarded = localStorage.getItem('socratic_onboarding_complete') === 'true';

    const timer = setTimeout(() => {
      setShowSplash(false);
      if (!hasOnboarded) {
        setCurrentView(View.ONBOARDING);
      }
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('socratic_onboarding_complete', 'true');
    setCurrentView(View.HOME);
  };

  const handleSubscribe = (plan: 'monthly' | 'yearly') => {
    const newSub: UserSubscription = { ...subscription, tier: 'pro' };
    setSubscription(newSub);
    localStorage.setItem('socratic_subscription', JSON.stringify(newSub));
    setCurrentView(View.HOME);
    alert(`Welcome to Socrates Pro (${plan} plan)!`);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setCurrentView(View.HOME);
  };

  const resetOnboarding = () => {
    localStorage.removeItem('socratic_onboarding_complete');
    window.location.reload();
  };

  const handleSetWidgetStyle = (style: 'classic' | 'dark' | 'glass' | 'stone') => {
    const newSub: UserSubscription = { ...subscription, widgetStyle: style };
    setSubscription(newSub);
    localStorage.setItem('socratic_subscription', JSON.stringify(newSub));
  };

  const handleReflectionComplete = () => {
    const todayStr = new Date().toDateString();
    let newStreak = (subscription.streakCount || 0);

    if (subscription.lastReflectionDate !== todayStr) {
      newStreak += 1;
    }

    const newSub: UserSubscription = {
      ...subscription,
      streakCount: newStreak,
      lastReflectionDate: todayStr
    };

    setSubscription(newSub);
    localStorage.setItem('socratic_subscription', JSON.stringify(newSub));

    if (session?.user) {
      updateSubscription(session.user.id, newSub).catch(console.error);
    }
  };

  const handleReflectionSave = async (entry: any) => {
    const entries = JSON.parse(localStorage.getItem('socratic_journal') || '[]');
    const updatedEntries = [entry, ...entries];
    localStorage.setItem('socratic_journal', JSON.stringify(updatedEntries));

    if (session?.user) {
      try {
        await saveJournalEntry(session.user.id, entry);
      } catch (err) {
        console.error("Failed to sync journal to Supabase:", err);
      }
    }

    handleReflectionComplete();
  };

  if (showSplash) {
    return <SplashScreen />;
  }

  const renderView = () => {
    switch (currentView) {
      case View.ONBOARDING:
        return <OnboardingView onComplete={handleOnboardingComplete} />;
      case View.HOME:
        return <HomeView quote={dailyQuote} onNavigate={setCurrentView} subscription={subscription} />;
      case View.DIALOGUE:
        return <DialogueView onBack={() => setCurrentView(View.HOME)} onSave={handleReflectionSave} />;
      case View.JOURNAL:
        return <JournalView onBack={() => setCurrentView(View.HOME)} userId={session?.user?.id} />;
      case View.WISDOM:
        return <WisdomView onBack={() => setCurrentView(View.HOME)} />;
      case View.REFLECTION:
        return <ReflectionView
          quote={dailyQuote}
          onBack={() => setCurrentView(View.HOME)}
          onSave={handleReflectionSave}
        />;
      case View.PAYWALL:
        return <PaywallView onBack={() => setCurrentView(View.HOME)} onSubscribe={handleSubscribe} />;
      case View.DEEP_DIVE:
        return <DeepDiveView quote={dailyQuote} onBack={() => setCurrentView(View.HOME)} />;
      case View.AUTH:
        return <AuthView onBack={() => setCurrentView(View.HOME)} onSuccess={() => setCurrentView(View.HOME)} />;
      case View.SETTINGS:
        return <SettingsView
          subscription={subscription}
          onSetWidgetStyle={handleSetWidgetStyle}
          onBack={() => setCurrentView(View.HOME)}
          onUpgrade={() => setCurrentView(View.PAYWALL)}
          onResetOnboarding={resetOnboarding}
          quote={dailyQuote}
          user={session?.user}
          onAuth={() => setCurrentView(View.AUTH)}
          onSignOut={handleSignOut}
        />;
      default:
        return <HomeView quote={dailyQuote} onNavigate={setCurrentView} subscription={subscription} />;
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto relative flex flex-col bg-[#F9F9F7] overflow-hidden shadow-2xl font-['Inter']">
      {/* Main Content Area */}
      <main className={`flex-grow flex flex-col overflow-y-auto relative z-10 ${currentView !== View.ONBOARDING && currentView !== View.PAYWALL && currentView !== View.DEEP_DIVE ? 'pt-4 pb-24' : ''}`}>
        {renderView()}
      </main>

      {/* Navigation Bar - Hide during onboarding, paywall & deep dive */}
      {currentView !== View.ONBOARDING && currentView !== View.PAYWALL && currentView !== View.DEEP_DIVE && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto flex justify-around items-center h-20 z-50 bg-white border-t border-gray-50">
          <button
            onClick={() => setCurrentView(View.HOME)}
            className="flex flex-col items-center gap-1 w-1/4"
          >
            <div className={`p-2 rounded-full transition-colors ${currentView === View.HOME ? 'bg-gold/10' : ''}`}>
              <Icons.Home className={`w-6 h-6 ${currentView === View.HOME ? 'text-gold' : 'text-gray-400'}`} />
            </div>
            <span className={`text-[10px] font-bold tracking-widest uppercase ${currentView === View.HOME ? 'text-gold' : 'text-gray-400'}`}>HOME</span>
          </button>
          <button
            onClick={() => setCurrentView(View.WISDOM)}
            className="flex flex-col items-center gap-1 w-1/4"
          >
            <div className={`p-2 rounded-full transition-colors ${currentView === View.WISDOM ? 'bg-gold/10' : ''}`}>
              <Icons.Library className={`w-6 h-6 ${currentView === View.WISDOM ? 'text-gold' : 'text-gray-400'}`} />
            </div>
            <span className={`text-[10px] font-bold tracking-widest uppercase ${currentView === View.WISDOM ? 'text-gold' : 'text-gray-400'}`}>LIBRARY</span>
          </button>
          <button
            onClick={() => setCurrentView(View.JOURNAL)}
            className="flex flex-col items-center gap-1 w-1/4"
          >
            <div className={`p-2 rounded-full transition-colors ${currentView === View.JOURNAL ? 'bg-gold/10' : ''}`}>
              <Icons.Journal className={`w-6 h-6 ${currentView === View.JOURNAL ? 'text-gold' : 'text-gray-400'}`} />
            </div>
            <span className={`text-[10px] font-bold tracking-widest uppercase ${currentView === View.JOURNAL ? 'text-gold' : 'text-gray-400'}`}>JOURNAL</span>
          </button>
          <button
            onClick={() => setCurrentView(View.SETTINGS)}
            className="flex flex-col items-center gap-1 w-1/4"
          >
            <div className={`p-2 rounded-full transition-colors ${currentView === View.SETTINGS ? 'bg-gold/10' : ''}`}>
              <div className={`w-6 h-6 flex items-center justify-center ${currentView === View.SETTINGS ? 'text-gold' : 'text-gray-400'}`}>
                <div className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center">
                  <div className="w-1 h-1 bg-current rounded-full"></div>
                </div>
              </div>
            </div>
            <span className={`text-[10px] font-bold tracking-widest uppercase ${currentView === View.SETTINGS ? 'text-gold' : 'text-gray-400'}`}>AURA</span>
          </button>
        </nav>
      )}
    </div>
  );
};

export default App;
