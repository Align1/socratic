
import React from 'react';
import { Quote } from '../types';
import { Icons } from '../constants';
import { View as ViewType } from '../types';

interface DeepDiveViewProps {
    quote: any;
    onBack: () => void;
}

const DeepDiveView: React.FC<DeepDiveViewProps> = ({ quote, onBack }) => {
    return (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-700 px-8">
            {/* Header */}
            <header className="flex items-center justify-between py-6 mb-8">
                <button onClick={onBack} className="p-2 -ml-2 text-charcoal hover:bg-black/5 rounded-full transition-colors">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>
                <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-gold">Deep Dive</span>
                <div className="w-10"></div>
            </header>

            <div className="flex-grow overflow-y-auto pb-32 space-y-12">
                {/* Quote Focus */}
                <section className="text-center relative">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 opacity-5">
                        <svg width="120" height="90" viewBox="0 0 40 30" fill="currentColor">
                            <path d="M12.5 0C5.6 0 0 5.6 0 12.5V30H15V12.5H7.5C7.5 9.7 9.7 7.5 12.5 7.5V0ZM37.5 0C30.6 0 25 5.6 25 12.5V30H40V12.5H32.5C32.5 9.7 34.7 7.5 37.5 7.5V0Z" />
                        </svg>
                    </div>
                    <h1 className="serif italic text-3xl leading-relaxed text-charcoal mb-6 px-4">
                        "{quote.text}"
                    </h1>
                    <div className="flex items-center justify-center gap-4">
                        <div className="h-px w-8 bg-gold/20"></div>
                        <span className="serif text-lg text-gold/80 italic">— {quote.author}</span>
                        <div className="h-px w-8 bg-gold/20"></div>
                    </div>
                </section>

                {/* Historical Context */}
                <section className="bg-white rounded-3xl p-8 shadow-sm border border-gold/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#FAF7F2] rounded-full -mr-16 -mt-16 z-0 opacity-50"></div>
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 mb-6 text-gold">
                            <div className="w-8 h-px bg-gold/30"></div>
                            <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase">Historical Context</h3>
                        </div>
                        <p className="text-charcoal/80 leading-relaxed font-light text-[15px]">
                            {quote.context || "This wisdom originates from the streets of Athens, where Socrates challenged the citizens to define the virtues they claimed to possess. At a time when Sophists sold 'wisdom' for a price, Socrates offered it for free, demanding only intellectual honesty in return."}
                        </p>
                    </div>
                </section>

                {/* Philosophical Deep Dive */}
                <section className="space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="bg-[#FAF7F2] p-3 rounded-2xl">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e6a219" strokeWidth="2">
                                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                            </svg>
                        </div>
                        <h3 className="serif text-2xl font-bold text-charcoal">The Philosophical Lens</h3>
                    </div>

                    <div className="space-y-6">
                        <p className="text-charcoal/70 leading-relaxed font-newsreader text-lg">
                            {quote.deepDive || "To dive deeper into this thought is to realize that wisdom is not a destination but a continuous process of decomposition. By stripping away our false certainties, we create space for genuine understanding. This specific insight suggests that the 'emptiness' of not-knowing is actually the most fertile ground for the soul's growth."}
                        </p>

                        <p className="text-charcoal/70 leading-relaxed font-newsreader text-lg italic border-l-2 border-gold/10 pl-6">
                            "A sword is sharpened by a stone. A mind is sharpened by a question."
                        </p>

                        <p className="text-charcoal/70 leading-relaxed font-newsreader text-lg">
                            When you apply this to your own life today, ask yourself: Where am I building my house on a foundation of 'opinion' rather than 'truth'?
                        </p>
                    </div>
                </section>
            </div>

            {/* Persistent Footer Action */}
            <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#F9F9F7] via-[#F9F9F7] to-transparent max-w-md mx-auto">
                <button
                    onClick={onBack}
                    className="w-full bg-charcoal text-white py-5 rounded-2xl font-bold shadow-xl shadow-charcoal/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                    <span>Continue Journey</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default DeepDiveView;
