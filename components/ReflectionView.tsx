
import React, { useState, useEffect } from 'react';
import { Quote } from '../types';
import { getJournalPrompt } from '../geminiService';

interface ReflectionViewProps {
    quote: Quote;
    onBack: () => void;
    onSave: (entry: any) => void;
}

const ReflectionView: React.FC<ReflectionViewProps> = ({ quote, onBack, onSave }) => {
    const [prompt, setPrompt] = useState<string>('In what area of your life are you currently on autopilot?');
    const [reflection, setReflection] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadPrompt = async () => {
            try {
                const interests = JSON.parse(localStorage.getItem('socratic_interests') || '[]');
                const p = await getJournalPrompt(interests);
                setPrompt(p);
            } catch (error) {
                console.error("Failed to load prompt:", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadPrompt();
    }, []);

    const handleSave = () => {
        if (!reflection.trim()) return;
        const entries = JSON.parse(localStorage.getItem('socratic_journal') || '[]');
        const newEntry = {
            id: Date.now().toString(),
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            content: reflection,
            prompt: prompt,
            quote: quote.text
        };
        onSave(newEntry);
        alert("Reflection preserved in your journal.");
        onBack();
    };

    return (
        <div className="fixed inset-0 z-[100] bg-background-light dark:bg-background-dark text-[#181311] dark:text-[#e8e6e3] font-display antialiased transition-colors duration-300 overflow-y-auto">
            <div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto overflow-x-hidden">
                {/* TopAppBar */}
                <div className="sticky top-0 z-50 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 pb-2 justify-between">
                    <button
                        onClick={onBack}
                        className="text-[#181311] dark:text-[#e8e6e3] flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                    >
                        <span className="material-symbols-outlined text-[24px]">arrow_back_ios_new</span>
                    </button>
                    <h2 className="text-[#181311] dark:text-[#e8e6e3] text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Daily Reflection</h2>
                </div>

                {/* Main Content Scroll Area */}
                <main className="flex-1 flex flex-col px-6 pt-2 pb-8">
                    {/* Hero Quote Area */}
                    <div className="flex flex-col items-center justify-center pt-6 pb-8">
                        <span className="material-symbols-outlined text-primary/40 text-4xl mb-4 text-[#cf5417]">format_quote</span>
                        <h1 className="text-[#181311] dark:text-[#e8e6e3] tracking-tight text-[32px] md:text-[36px] font-medium italic leading-[1.15] text-center">
                            "{quote.text}"
                        </h1>
                        <div className="h-6"></div>
                        <div className="flex items-center space-x-2">
                            <div className="h-[1px] w-8 bg-[#cf5417]/30"></div>
                            <h2 className="text-[#cf5417] text-lg font-bold tracking-wide uppercase text-sm">— {quote.author}</h2>
                            <div className="h-[1px] w-8 bg-[#cf5417]/30"></div>
                        </div>
                    </div>

                    {/* Interpretation Block */}
                    {quote.context && (
                        <div className="bg-white dark:bg-[#2a2420] rounded-xl p-6 shadow-sm border border-black/5 dark:border-white/5 mb-8 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-[#cf5417]/20"></div>
                            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-2">Meaning</h3>
                            <p className="text-[#181311]/80 dark:text-[#e8e6e3]/80 text-[17px] leading-relaxed font-normal">
                                {quote.context}
                            </p>
                        </div>
                    )}

                    {/* Prompt Section */}
                    <div className="flex flex-col mb-4">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex items-center justify-center size-8 rounded-full bg-[#cf5417]/10 text-[#cf5417]">
                                <span className="material-symbols-outlined text-[20px]">psychology_alt</span>
                            </div>
                            <h3 className="text-lg font-semibold text-[#181311] dark:text-[#e8e6e3]">Reflection</h3>
                        </div>
                        <label className="text-[#181311] dark:text-[#e8e6e3] text-[22px] font-bold leading-tight tracking-tight mb-4" htmlFor="reflection-input">
                            {isLoading ? "Seeking a path for your thoughts..." : prompt}
                        </label>

                        {/* Input Field */}
                        <div className="relative group">
                            <textarea
                                id="reflection-input"
                                value={reflection}
                                onChange={(e) => setReflection(e.target.value)}
                                className="w-full min-h-[160px] bg-white dark:bg-[#2a2420] border-2 border-transparent focus:border-[#cf5417]/20 rounded-2xl p-5 text-lg placeholder:text-gray-400/80 dark:placeholder:text-gray-600 outline-none resize-none transition-all shadow-sm ring-1 ring-black/5 dark:ring-white/5 focus:ring-[#cf5417]/20 focus:shadow-md text-[#181311] dark:text-[#e8e6e3]"
                                placeholder="I feel that..."
                            ></textarea>
                            <div className="absolute bottom-4 right-4 text-xs text-gray-400 pointer-events-none">
                                <span className="material-symbols-outlined text-[16px]">edit_note</span>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Action Footer */}
                <div className="sticky bottom-0 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pt-8 pb-8 px-6 flex flex-col gap-3 z-10">
                    <button
                        onClick={handleSave}
                        disabled={!reflection.trim()}
                        className="w-full bg-[#cf5417] hover:bg-[#cf5417]/90 active:scale-[0.98] transition-all text-white text-lg font-semibold py-4 rounded-xl shadow-lg shadow-[#cf5417]/20 flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        <span className="material-symbols-outlined">save</span>
                        Save Reflection
                    </button>
                    <button
                        onClick={onBack}
                        className="w-full bg-transparent hover:bg-black/5 dark:hover:bg-white/5 active:scale-[0.98] transition-all text-gray-500 dark:text-gray-400 text-base font-medium py-3 rounded-xl"
                    >
                        Skip for now
                    </button>
                </div>
            </div>

            {/* Decorative Texture overlay */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] mix-blend-multiply z-0" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\'200\' height=\'200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E')" }}></div>
        </div>
    );
};

export default ReflectionView;
