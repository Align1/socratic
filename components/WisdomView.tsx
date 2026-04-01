
import React, { useState, useEffect } from 'react';
import { INITIAL_QUOTES, Icons } from '../constants';
import { Quote } from '../types';

interface WisdomViewProps {
  onBack: () => void;
}

const WisdomView: React.FC<WisdomViewProps> = ({ onBack }) => {
  const [savedQuotes, setSavedQuotes] = useState<Quote[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('socratic_saved_quotes');
    if (saved) {
      setSavedQuotes(JSON.parse(saved));
    }
  }, []);

  const handleDelete = (text: string, author: string) => {
    const updated = savedQuotes.filter(q => q.text !== text || q.author !== author);
    setSavedQuotes(updated);
    localStorage.setItem('socratic_saved_quotes', JSON.stringify(updated));
  };

  return (
    <div className="flex flex-col h-full fade-in">
      <header className="mb-12">
        <h2 className="text-[12px] tracking-[0.3em] uppercase text-gold/80 font-semibold text-center">Library of Wisdom</h2>
        <div className="h-px w-12 bg-gold/40 mx-auto mt-4"></div>
      </header>

      <div className="space-y-16 overflow-y-auto pr-2 pb-12">
        {/* Saved Quotes Section */}
        {savedQuotes.length > 0 && (
          <div className="space-y-12">
            <h3 className="text-[9px] tracking-[0.4em] uppercase text-center text-gray-400 font-medium">Your Preserved Wisdom</h3>
            {savedQuotes.map((q, i) => (
              <div key={`saved-${i}`} className="flex flex-col items-center text-center space-y-6 group relative px-8">
                <p className="serif text-xl italic font-light leading-relaxed text-charcoal/80">
                  "{q.text}"
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-4 h-px bg-[#E5D5C5]"></div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#D35400] font-bold">{q.author}</span>
                  <div className="w-4 h-px bg-[#E5D5C5]"></div>
                </div>
                <button
                  onClick={() => handleDelete(q.text, q.author)}
                  className="absolute -right-2 top-1/2 -translate-y-1/2 p-2 text-gray-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                  title="Remove from Library"
                >
                  <Icons.Trash className="w-4 h-4" />
                </button>
              </div>
            ))}
            <div className="h-px w-24 bg-gray-100 mx-auto !mt-16"></div>
          </div>
        )}

        {/* Initial Quotes Section */}
        <div className="space-y-12">
          <h3 className="text-[9px] tracking-[0.4em] uppercase text-center text-gray-400 font-medium">Ancient Wisdom</h3>
          {INITIAL_QUOTES.map((q, i) => (
            <div key={`initial-${i}`} className="flex flex-col items-center text-center space-y-6">
              <p className="serif text-xl italic font-light leading-relaxed text-charcoal/70">
                "{q.text}"
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-4 h-px bg-gray-200"></div>
                <span className="text-[9px] tracking-[0.3em] uppercase text-gold/60 font-medium">{q.author}</span>
                <div className="w-4 h-px bg-gray-200"></div>
              </div>
            </div>
          ))}

          {/* Static placeholder wisdoms */}
          <div className="flex flex-col items-center text-center space-y-6">
            <p className="serif text-xl italic font-light leading-relaxed text-charcoal/70">
              "The first rule is to keep an untroubled spirit. The second is to look things in the face and know them for what they are."
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-4 h-px bg-gray-200"></div>
              <span className="text-[9px] tracking-[0.3em] uppercase text-gold/60 font-medium">Marcus Aurelius</span>
              <div className="w-4 h-px bg-gray-200"></div>
            </div>
          </div>

          <div className="flex flex-col items-center text-center space-y-6">
            <p className="serif text-xl italic font-light leading-relaxed text-charcoal/70">
              "Difficulties strengthen the mind, as labor does the body."
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-4 h-px bg-gray-200"></div>
              <span className="text-[9px] tracking-[0.3em] uppercase text-gold/60 font-medium">Seneca</span>
              <div className="w-4 h-px bg-gray-200"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WisdomView;
