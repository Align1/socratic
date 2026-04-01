
import React, { useState, useEffect } from 'react';
import { getJournalPrompt } from '../geminiService';
import { Icons } from '../constants';
import { JournalEntry } from '../types';

interface DialogueViewProps {
  onBack: () => void;
  onSave: (entry: JournalEntry) => void;
}

const DialogueView: React.FC<DialogueViewProps> = ({ onBack, onSave }) => {
  const [prompt, setPrompt] = useState<string>('In what area of your life are you currently on autopilot?');
  const [reflection, setReflection] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPrompt = async () => {
      const interests = JSON.parse(localStorage.getItem('socratic_interests') || '[]');
      const p = await getJournalPrompt(interests);
      setPrompt(p);
      setIsLoading(false);
    };
    loadPrompt();
  }, []);

  const handlePreserve = () => {
    if (!reflection.trim()) return;

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toDateString(),
      content: reflection,
      prompt: prompt
    };

    onSave(newEntry);
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-700 px-6">
      {/* Header */}
      <header className="flex items-center justify-between py-6 mb-4">
        <button onClick={onBack} className="p-2 -ml-2 text-charcoal hover:bg-black/5 rounded-full transition-colors">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-black tracking-[0.4em] uppercase text-gold">Dialogue</span>
          <div className="h-[2px] w-4 bg-gold/30 mt-1"></div>
        </div>
        <div className="w-10"></div>
      </header>

      <div className="flex-grow overflow-y-auto pb-32 space-y-12">
        {/* Intro Section */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="bg-gold/5 p-4 rounded-full">
            <Icons.ReflectHead className="w-8 h-8 text-gold" />
          </div>
          <h2 className="serif text-3xl font-bold text-charcoal leading-tight">
            {isLoading ? "Consulting the Oracle..." : prompt}
          </h2>
          <p className="text-gray-400 text-sm font-medium max-w-[280px]">
            Speak your truth. Philosophy begins with an honest admission of one's thoughts.
          </p>
        </div>

        {/* Text Area with High-Fidelity Finish */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-br from-gold/20 to-transparent rounded-[2rem] blur opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
          <div className="relative">
            <textarea
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="Socrates, I feel that..."
              className="w-full bg-white rounded-[1.5rem] p-8 min-h-[240px] text-charcoal font-medium text-lg border border-[#F2EDE4] shadow-xl shadow-gold/5 focus:outline-none focus:ring-2 focus:ring-gold/30 resize-none transition-all placeholder:text-stone-300"
            />
            <div className="absolute bottom-8 right-8 text-gold/20 flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest font-black">Examination</span>
              <Icons.Journal className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Decorative Wisdom */}
        <div className="text-center px-4 opacity-30">
          <div className="h-[1px] w-12 bg-gold/30 mx-auto mb-6"></div>
          <p className="text-xs italic text-gray-400 leading-relaxed font-medium">
            "False words are not only evil in themselves, but they infect the soul with evil."
          </p>
        </div>
      </div>

      {/* Persistent Action Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#F9F9F7] via-[#F9F9F7] to-transparent max-w-md mx-auto z-10">
        <div className="flex flex-col gap-4">
          <button
            onClick={handlePreserve}
            disabled={!reflection.trim() || isLoading}
            className="w-full h-16 bg-charcoal text-white rounded-2xl flex items-center justify-center gap-3 font-bold shadow-2xl shadow-charcoal/20 active:scale-[0.98] transition-all disabled:opacity-30 group"
          >
            <Icons.Bookmark className="w-5 h-5 text-gold group-hover:scale-110 transition-transform" />
            <span className="text-[11px] font-black uppercase tracking-[0.4em]">Preserve Wisdom</span>
          </button>
          <button
            onClick={onBack}
            className="py-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-300 hover:text-charcoal transition-colors px-4"
          >
            Withdraw
          </button>
        </div>
      </div>
    </div>
  );
};

export default DialogueView;
