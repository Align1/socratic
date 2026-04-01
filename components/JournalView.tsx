
import React, { useState, useEffect } from 'react';
import { getJournalPrompt } from '../geminiService';
import { JournalEntry } from '../types';
import { saveJournalEntry, getJournalEntries } from '../supabaseService';
import { Icons } from '../constants';

interface JournalViewProps {
  onBack: () => void;
  userId?: string;
}

const JournalView: React.FC<JournalViewProps> = ({ onBack, userId }) => {
  const [prompt, setPrompt] = useState<string>('Reflecting on the nature of the Good...');
  const [content, setContent] = useState('');
  const [isLoadingPrompt, setIsLoadingPrompt] = useState(true);
  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    const saved = localStorage.getItem('socratic_journal');
    return saved ? JSON.parse(saved) : [];
  });
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const loadPrompt = async () => {
      const interests = JSON.parse(localStorage.getItem('socratic_interests') || '[]');
      const p = await getJournalPrompt(interests);
      setPrompt(p);
      setIsLoadingPrompt(false);
    };

    const syncEntries = async () => {
      if (userId) {
        try {
          const cloudEntries = await getJournalEntries(userId);
          const localEntries = JSON.parse(localStorage.getItem('socratic_journal') || '[]');

          // Merge and deduplicate
          const combined = [...localEntries, ...cloudEntries];
          const uniqueMap = new Map();
          combined.forEach(e => {
            const id = e.id;
            if (id && !uniqueMap.has(id)) uniqueMap.set(id, e);
          });

          const uniqueEntries = Array.from(uniqueMap.values()) as JournalEntry[];
          setEntries(uniqueEntries);
          localStorage.setItem('socratic_journal', JSON.stringify(uniqueEntries));
        } catch (err) {
          console.error("Failed to sync entries:", err);
        }
      }
    };

    loadPrompt();
    syncEntries();
  }, [userId]);

  const saveEntry = async () => {
    if (!content.trim()) return;
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toDateString(),
      content,
      prompt
    };

    // Local save
    const updated = [newEntry, ...entries];
    setEntries(updated);
    localStorage.setItem('socratic_journal', JSON.stringify(updated));

    // Cloud save
    if (userId) {
      try {
        await saveJournalEntry(userId, newEntry);
      } catch (err) {
        console.error("Cloud save failed:", err);
      }
    }

    setContent('');
    alert("Reflection preserved.");
  };

  if (showHistory) {
    return (
      <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500 px-6">
        <header className="flex justify-between items-center py-6 mb-8">
          <button onClick={() => setShowHistory(false)} className="flex items-center gap-2 text-[10px] font-black tracking-[0.3em] uppercase text-gold hover:text-charcoal transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            Return
          </button>
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-black tracking-[0.4em] uppercase text-charcoal">Archives</span>
            <div className="h-[2px] w-4 bg-gold/30 mt-1"></div>
          </div>
          <div className="w-10"></div>
        </header>

        <div className="flex-grow overflow-y-auto pb-24 pr-1">
          {entries.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-8 animate-in fade-in zoom-in duration-1000">
              <div className="relative w-48 h-48 opacity-40">
                <img src="/assets/empty-journal.png" alt="Empty Journal" className="w-full h-full object-contain grayscale-[0.8] mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-background-light to-transparent"></div>
              </div>
              <div className="space-y-3">
                <h3 className="serif text-2xl font-bold text-charcoal">The Pages are Silent</h3>
                <p className="text-gray-400 text-sm font-medium max-w-[240px]">
                  Your history of wisdom has yet to be written. Start your first examination.
                </p>
              </div>
              <button
                onClick={() => setShowHistory(false)}
                className="px-8 py-3 bg-gold/10 text-gold rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-gold/20 transition-all active:scale-[0.98]"
              >
                Begin Writing
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {entries.map(e => (
                <div key={e.id} className="relative pl-8 group">
                  <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gold/10 group-hover:bg-gold/30 transition-colors"></div>
                  <div className="absolute left-[-4px] top-1 w-2 h-2 rounded-full bg-gold/20 group-hover:bg-gold transition-all duration-500"></div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-black tracking-[0.2em] uppercase text-gold/40">{e.date}</span>
                      <div className="h-[1px] flex-grow bg-gold/[0.05]"></div>
                    </div>
                    <p className="serif text-lg italic text-gold font-medium leading-tight group-hover:text-gold/80 transition-colors">"{e.prompt}"</p>
                    <p className="text-charcoal/70 leading-relaxed font-newsreader text-[17px]">{e.content}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full animate-in fade-in px-6">
      <header className="flex justify-between items-center py-6 mb-8">
        <button onClick={onBack} className="p-2 -ml-4 text-charcoal hover:bg-black/5 rounded-full transition-colors">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-black tracking-[0.4em] uppercase text-charcoal">Journal</span>
          <div className="h-[2px] w-4 bg-gold/30 mt-1"></div>
        </div>
        <button
          onClick={() => setShowHistory(true)}
          className="text-[10px] font-black tracking-[0.2em] uppercase text-gold hover:text-charcoal transition-colors px-2 py-1"
        >
          Archives
        </button>
      </header>

      <div className="flex-grow flex flex-col space-y-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-gold/40">
            <Icons.ReflectHead className="w-5 h-5" />
            <div className="h-[1px] flex-grow bg-gold/10"></div>
          </div>
          <h2 className="serif text-3xl font-bold text-charcoal leading-tight">
            {isLoadingPrompt ? "Preparing your inquiry..." : prompt}
          </h2>
          <div className="w-12 h-[2px] bg-gold/20"></div>
        </div>

        <div className="relative flex-grow flex flex-col group">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Let your thoughts flow onto the page..."
            className="flex-grow bg-transparent border-none outline-none text-charcoal font-newsreader text-xl leading-relaxed placeholder:text-stone-300 resize-none transition-all"
          />
          {/* Ambient indicator for input */}
          <div className="absolute right-0 bottom-0 opacity-10 group-focus-within:opacity-30 transition-opacity">
            <Icons.Journal className="w-8 h-8 text-gold" />
          </div>
        </div>
      </div>

      <div className="p-8 bg-gradient-to-t from-background-light via-background-light to-transparent -mx-6">
        <button
          onClick={saveEntry}
          disabled={!content.trim() || isLoadingPrompt}
          className="w-full h-16 bg-charcoal text-white rounded-2xl flex items-center justify-center gap-3 font-bold shadow-2xl shadow-charcoal/20 active:scale-[0.98] transition-all disabled:opacity-20 group relative overflow-hidden"
        >
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
          <span className="text-[11px] font-black uppercase tracking-[0.4em]">Preserve Wisdom</span>
        </button>
      </div>
    </div>
  );
};

export default JournalView;
