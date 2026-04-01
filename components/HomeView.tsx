
import React, { useState } from 'react';
import { View, Quote, UserSubscription } from '../types';
import { Icons, INITIAL_QUOTES } from '../constants';
import ShareCardModal from './ShareCardModal';
import TempleStreak from './TempleStreak';
import socratesData from '../socrates_365.json';

interface HomeViewProps {
  quote: Quote;
  onNavigate: (view: View) => void;
  subscription: UserSubscription;
}

const HomeView: React.FC<HomeViewProps> = ({ quote, onNavigate, subscription }) => {
  const [showShareModal, setShowShareModal] = useState(false);
  const today = new Date();
  const month = today.toLocaleString('default', { month: 'long' }).toUpperCase();
  const day = today.getDate();

  const handleSave = () => {
    const savedQuotes = JSON.parse(localStorage.getItem('socratic_saved_quotes') || '[]');
    const isAlreadySaved = savedQuotes.some((q: Quote) => q.text === quote.text && q.author === quote.author);

    if (isAlreadySaved) {
      console.log("Wisdom already preserved.");
      return;
    }

    const newSavedQuotes = [quote, ...savedQuotes];
    localStorage.setItem('socratic_saved_quotes', JSON.stringify(newSavedQuotes));
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const handleNewWisdom = () => {
    if (subscription.tier === 'free' && subscription.quotesToday >= 3) {
      onNavigate(View.PAYWALL);
      return;
    }

    // Get another random quote from the 365 list
    const otherQuotes = socratesData.quotes.filter(q => q.quote !== quote.text);
    const randomEntry = otherQuotes[Math.floor(Math.random() * otherQuotes.length)];
    const newQuote: Quote = {
      text: randomEntry.quote,
      author: socratesData.author
    };

    const newSub = { ...subscription, quotesToday: (subscription.quotesToday || 0) + 1 };
    localStorage.setItem('socratic_subscription', JSON.stringify(newSub));
    localStorage.setItem('socratic_daily_quote', JSON.stringify(newQuote));
    window.location.reload();
  };

  return (
    <div className="flex flex-col items-center pt-8 px-10 fade-in h-full">
      {/* Date Header */}
      <div className="text-center mb-16">
        <p className="text-[10px] tracking-[0.4em] text-gray-400 font-medium mb-1 uppercase">Today</p>
        <h2 className="serif text-xl font-black tracking-widest text-[#2D2D2D]">
          {month} {day}
        </h2>
      </div>

      {/* Socratic Streak - The Temple of Wisdom */}
      <TempleStreak streak={subscription.streakCount || 0} />

      {/* Quote Section - Restored to large, direct display */}
      <div className="flex flex-col items-center text-center w-full mb-12">
        <div className="mb-8 p-4 bg-gold/5 rounded-full">
          <svg width="32" height="24" viewBox="0 0 40 30" fill="currentColor" className="text-gold/30">
            <path d="M12.5 0C5.6 0 0 5.6 0 12.5V30H15V12.5H7.5C7.5 9.7 9.7 7.5 12.5 7.5V0ZM37.5 0C30.6 0 25 5.6 25 12.5V30H40V12.5H32.5C32.5 9.7 34.7 7.5 37.5 7.5V0Z" />
          </svg>
        </div>

        <h1 className="serif italic text-[2.2rem] leading-tight font-medium text-[#333333] mb-8">
          "{quote.text}"
        </h1>

        <div className="flex items-center justify-center w-full gap-4">
          <div className="h-[1px] w-12 bg-[#E5D5C5]"></div>
          <span className="serif text-xl text-gold italic font-bold tracking-wide">— {quote.author}</span>
          <div className="h-[1px] w-12 bg-[#E5D5C5]"></div>
        </div>
      </div>

      {/* Actions Grid */}
      <div className="w-full grid grid-cols-2 gap-4 mb-24">
        <button
          onClick={() => onNavigate(View.REFLECTION)}
          className="bg-white p-5 rounded-3xl flex flex-col items-center gap-3 shadow-sm border border-gray-50 active:scale-95 transition-all"
        >
          <Icons.ReflectHead className="w-7 h-7 text-[#A04000]" />
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400">Reflect</span>
        </button>

        <button
          onClick={() => subscription.tier === 'pro' ? onNavigate(View.DEEP_DIVE) : onNavigate(View.PAYWALL)}
          className="bg-white p-5 rounded-3xl flex flex-col items-center gap-3 shadow-sm border border-gray-50 active:scale-95 transition-all relative overflow-hidden"
        >
          {subscription.tier === 'free' && (
            <div className="absolute top-2 right-2 text-gold/40">
              <Icons.Lock className="w-3 h-3" />
            </div>
          )}
          <Icons.Library className="w-7 h-7 text-charcoal/30" />
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400">Deep Dive</span>
        </button>

        <button
          onClick={handleSave}
          className="bg-white p-5 rounded-3xl flex flex-col items-center gap-3 shadow-sm border border-gray-50 active:scale-95 transition-all"
        >
          <Icons.Bookmark className="w-7 h-7 text-charcoal/30" />
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400">Preserve</span>
        </button>

        <button
          onClick={handleShare}
          className="bg-white p-5 rounded-3xl flex flex-col items-center gap-3 shadow-sm border border-gray-50 active:scale-95 transition-all"
        >
          <Icons.Share className="w-7 h-7 text-charcoal/30" />
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400">Share</span>
        </button>
      </div>

      {/* Next Wisdom Button */}
      <div className="mt-auto w-full mb-12">
        <button
          onClick={handleNewWisdom}
          className="w-full py-5 rounded-2xl bg-charcoal text-white font-bold flex items-center justify-center gap-3 shadow-xl shadow-charcoal/10"
        >
          <Icons.Star className="w-5 h-5 text-gold" />
          <span>New Wisdom</span>
          {subscription.tier === 'free' && (
            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full font-medium ml-1">
              {subscription.quotesToday}/3
            </span>
          )}
        </button>
      </div>
      {showShareModal && (
        <ShareCardModal
          quote={quote}
          onClose={() => setShowShareModal(false)}
          initialStyle={subscription.widgetStyle}
        />
      )}
    </div>
  );
};

export default HomeView;
