
import React from 'react';
import { Quote } from '../types';

interface QuoteWidgetProps {
    quote: Quote;
    style: 'classic' | 'dark' | 'glass' | 'stone';
    size?: 'small' | 'medium' | 'large';
}

const QuoteWidget: React.FC<QuoteWidgetProps> = ({ quote, style, size = 'medium' }) => {
    // Optical Sizing Logic: Short quotes should be larger and bolder
    const getFontSize = () => {
        const length = quote.text.length;
        if (size === 'small') return length > 60 ? 'text-[13px]' : 'text-[15px]';
        if (size === 'large') return length > 100 ? 'text-2xl' : 'text-4xl';

        // Medium (Default)
        if (length < 30) return 'text-[28px]';
        if (length < 60) return 'text-[24px]';
        return 'text-[20px]';
    };

    const getStyleConfig = () => {
        switch (style) {
            case 'dark':
                return {
                    container: 'bg-gradient-to-br from-[#1C1C1E] via-[#121212] to-[#0A0A0A] text-white border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.3)]',
                    accent: 'text-gold',
                    innerBezel: 'after:absolute after:inset-0 after:rounded-[2.5rem] after:border-t after:border-white/[0.05] after:pointer-events-none',
                    glow: 'bg-gold/5 blur-[80px]'
                };
            case 'glass':
                return {
                    container: 'bg-white/40 backdrop-blur-2xl border-white/30 text-[#2D2D2D] shadow-[0_10px_30px_rgba(0,0,0,0.05)]',
                    accent: 'text-gold',
                    innerBezel: 'after:absolute after:inset-0 after:rounded-[2.5rem] after:bg-gradient-to-br after:from-white/20 after:to-transparent after:pointer-events-none',
                    glow: 'bg-gold/10 blur-[60px]'
                };
            case 'stone':
                return {
                    container: 'bg-[#E5E2D9] text-[#4A4439] border-[#D1CDC0] shadow-[0_15px_35px_rgba(0,0,0,0.08),inset_0_-2px_4px_rgba(0,0,0,0.1),inset_0_2px_4px_rgba(255,255,255,0.5)]',
                    accent: 'text-[#8E8671]',
                    innerBezel: '', // Text itself will have a chiseled shadow
                    glow: 'bg-white/40 blur-[40px]'
                };
            default: // classic
                return {
                    container: 'bg-[#FCFAF7] text-charcoal border-[#F2EDE4] shadow-[0_10px_30px_rgba(0,0,0,0.04)]',
                    accent: 'text-gold',
                    innerBezel: 'after:absolute after:inset-x-8 after:top-8 after:bottom-8 after:border after:border-gold/10 after:rounded-xl after:pointer-events-none',
                    glow: 'bg-gold/[0.02] blur-[40px]'
                };
        }
    };

    const config = getStyleConfig();

    return (
        <div className={`
            relative rounded-[2.5rem] border transition-all duration-700 
            flex flex-col justify-center items-center text-center overflow-hidden
            active:scale-[0.98] cursor-pointer group
            ${config.container}
            ${size === 'small' ? 'p-6 aspect-square' : size === 'large' ? 'p-10 min-h-[400px]' : 'p-8 aspect-[4/5]'}
            ${config.innerBezel}
        `}>
            {/* Ambient Background Aura */}
            <div className={`absolute -top-24 -left-24 w-64 h-64 rounded-full pointer-events-none ${config.glow}`}></div>
            <div className={`absolute -bottom-24 -right-24 w-64 h-64 rounded-full pointer-events-none ${config.glow}`}></div>

            {/* Micro-Texture Layer (Stone Only) */}
            {style === 'stone' && (
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-multiply" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"n\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\".65\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23n)\"/%3E%3C/svg%3E')" }}></div>
            )}

            <div className="relative z-10 w-full space-y-7">
                {/* Decorative Icon */}
                <div className="flex justify-center mb-2">
                    <div className={`w-8 h-[1px] ${style === 'dark' ? 'bg-white/10' : 'bg-gold/20'}`}></div>
                </div>

                {/* Quote Text avec Optical Sizing */}
                <h1 className={`
                    serif italic font-medium leading-[1.15] px-2 transition-all duration-500
                    ${getFontSize()}
                    ${style === 'stone' ? 'shadow-[0_1px_1px_rgba(255,255,255,0.6)]' : ''}
                    hover:scale-[1.01]
                `}>
                    "{quote.text}"
                </h1>

                {/* Footnote / Author */}
                <div className="flex flex-col items-center gap-4">
                    <div className={`h-[1px] w-12 ${style === 'dark' ? 'bg-white/10' : 'bg-gold/20'}`}></div>
                    <div className="space-y-1">
                        <span className={`serif italic font-black tracking-[0.2em] uppercase ${size === 'small' ? 'text-[8px]' : 'text-[10px]'} ${config.accent}`}>
                            — {quote.author}
                        </span>
                        {style === 'stone' && (
                            <div className="h-[2px] w-6 bg-charcoal/5 rounded-full mx-auto mt-2"></div>
                        )}
                    </div>
                </div>
            </div>

            {/* Premium Branding (Bottom) */}
            <div className={`absolute bottom-6 flex items-center gap-2 opacity-20 group-hover:opacity-40 transition-opacity`}>
                <div className={`w-1 h-1 rounded-full ${style === 'dark' ? 'bg-white' : 'bg-gold'}`}></div>
                <span className={`text-[8px] font-black tracking-widest uppercase ${style === 'dark' ? 'text-white' : 'text-charcoal'}`}>Socratic</span>
                <div className={`w-1 h-1 rounded-full ${style === 'dark' ? 'bg-white' : 'bg-gold'}`}></div>
            </div>
        </div>
    );
};

export default QuoteWidget;
