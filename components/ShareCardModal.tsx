
import React, { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { Quote, WidgetStyle } from '../types';
import QuoteWidget from './QuoteWidget';
import { Icons } from '../constants';

interface ShareCardModalProps {
    quote: Quote;
    onClose: () => void;
    initialStyle?: WidgetStyle;
}

const ShareCardModal: React.FC<ShareCardModalProps> = ({ quote, onClose, initialStyle = 'classic' }) => {
    const [style, setStyle] = useState<WidgetStyle>(initialStyle);
    const [isGenerating, setIsGenerating] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    const handleShare = async () => {
        if (!cardRef.current) return;
        setIsGenerating(true);

        try {
            const dataUrl = await toPng(cardRef.current, {
                cacheBust: true,
                pixelRatio: 3, // High quality
            });

            const blob = await (await fetch(dataUrl)).blob();
            const file = new File([blob], `socratic-${Date.now()}.png`, { type: 'image/png' });

            if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({
                    files: [file],
                    title: 'Socratic Wisdom',
                });
            } else {
                // Fallback: Download
                const link = document.createElement('a');
                link.download = `socratic-${Date.now()}.png`;
                link.href = dataUrl;
                link.click();
            }
        } catch (err) {
            console.error('Error sharing card:', err);
        } finally {
            setIsGenerating(false);
        }
    };

    const styles: { id: WidgetStyle; name: string }[] = [
        { id: 'classic', name: 'Classic' },
        { id: 'dark', name: 'Obsidian' },
        { id: 'glass', name: 'Glass' },
        { id: 'stone', name: 'Stone' },
    ];

    return (
        <div className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 fade-in">
            <div className="bg-[#F9F9F7] w-full max-w-sm rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl animate-in slide-in-from-bottom-8 duration-300">
                <header className="px-8 pt-8 pb-4 flex justify-between items-center">
                    <h3 className="serif text-xl font-bold text-charcoal">Share Card</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-charcoal transition-colors">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </header>

                <div className="flex-grow flex flex-col items-center px-8 py-4">
                    {/* Card Preview Container - This is what will be captured */}
                    <div className="w-full aspect-[4/5] relative mb-8" ref={cardRef}>
                        <QuoteWidget quote={quote} style={style} size="medium" />
                        {/* Branding on card - optional but nice */}
                        <div className="absolute bottom-6 right-8 opacity-30">
                            <p className={`text-[8px] font-black tracking-widest uppercase ${style === 'dark' ? 'text-white' : 'text-charcoal'}`}>Socratic</p>
                        </div>
                    </div>

                    {/* Style Selector */}
                    <div className="flex gap-2 mb-8 bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
                        {styles.map((s) => (
                            <button
                                key={s.id}
                                onClick={() => setStyle(s.id)}
                                className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${style === s.id ? 'bg-gold text-white shadow-md shadow-gold/20' : 'text-gray-400 hover:text-charcoal'
                                    }`}
                            >
                                {s.name}
                            </button>
                        ))}
                    </div>
                </div>

                <footer className="px-8 pb-8 space-y-3">
                    <button
                        onClick={handleShare}
                        disabled={isGenerating}
                        className="w-full bg-charcoal text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-charcoal/20 active:scale-[0.98] transition-all disabled:opacity-50"
                    >
                        {isGenerating ? (
                            <span className="animate-pulse italic">Crafting your card...</span>
                        ) : (
                            <>
                                <Icons.Share className="w-5 h-5" />
                                <span>Share as Image</span>
                            </>
                        )}
                    </button>

                    <button
                        onClick={async () => {
                            await navigator.clipboard.writeText(`"${quote.text}" — ${quote.author}`);
                            alert("Wisdom copied to clipboard.");
                        }}
                        className="w-full py-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-charcoal transition-colors underline underline-offset-4 decoration-gray-200"
                    >
                        Copy Quote as Text
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default ShareCardModal;
