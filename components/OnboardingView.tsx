
import React, { useState, useEffect } from 'react';

interface OnboardingViewProps {
    onComplete: () => void;
}

const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete }) => {
    const [step, setStep] = useState(1);
    const [selectedInterests, setSelectedInterests] = useState<string[]>(['Wisdom', 'Nature']);
    const [isAnimating, setIsAnimating] = useState(false);

    const interests = [
        { name: 'Wisdom', icon: 'light_mode' },
        { name: 'Virtue', icon: 'favorite' },
        { name: 'Logic', icon: 'psychology' },
        { name: 'Nature', icon: 'landscape' },
        { name: 'Politics', icon: 'account_balance' },
        { name: 'The Soul', icon: 'self_improvement' },
        { name: 'Ethics', icon: 'balance' },
        { name: 'History', icon: 'history_edu' },
        { name: 'Metaphysics', icon: 'auto_awesome' },
    ];

    const toggleInterest = (interest: string) => {
        if (selectedInterests.includes(interest)) {
            setSelectedInterests(selectedInterests.filter(i => i !== interest));
        } else {
            setSelectedInterests([...selectedInterests, interest]);
        }
    };

    const nextStep = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setTimeout(() => {
            if (step < 4) {
                setStep(step + 1);
                setIsAnimating(false);
            } else {
                localStorage.setItem('socratic_interests', JSON.stringify(selectedInterests));
                localStorage.setItem('socratic_onboarding_complete', 'true');
                onComplete();
            }
        }, 400);
    };

    const prevStep = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setTimeout(() => {
            if (step > 1) {
                setStep(step - 1);
                setIsAnimating(false);
            }
        }, 400);
    };

    const renderStep = () => {
        const animationClass = isAnimating ? "opacity-0 translate-x-[-20px]" : "opacity-100 translate-x-0";

        switch (step) {
            case 1:
                return (
                    <div className={`flex flex-col flex-grow items-center justify-center w-full max-w-md mx-auto px-6 py-6 transition-all duration-700 ease-out ${animationClass}`}>
                        {/* Content Scroll Area */}
                        <div className="flex-grow flex flex-col items-center justify-center w-full space-y-8 min-h-0">
                            {/* Image / Visual Anchor */}
                            <div className="flex w-full justify-center relative shrink-0">
                                <div className="absolute inset-0 bg-gold/5 blur-[80px] rounded-full scale-125 transform -translate-y-6"></div>
                                <div className="relative w-full aspect-square max-w-[min(260px,50vh)] overflow-hidden rounded-[32px] bg-gradient-to-br from-white to-[#fcfaf5] shadow-[0_24px_48px_-12px_rgba(230,162,25,0.12)] border border-gold/10 animate-float flex items-center justify-center p-6 group">
                                    <div
                                        className="w-full h-full bg-center bg-contain bg-no-repeat grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-105"
                                        style={{ backgroundImage: 'url("/assets/socrates.png")' }}
                                    ></div>
                                    <div className="absolute inset-0 bg-gradient-to-tr from-gold/[0.03] to-transparent pointer-events-none"></div>
                                </div>
                            </div>

                            {/* Typography Section */}
                            <div className="flex flex-col items-center text-center space-y-6 max-w-[300px]">
                                <div className="space-y-2">
                                    <span className="text-[10px] font-black tracking-[0.5em] uppercase text-gold/60 block">Welcome to the Agora</span>
                                    <h1 className="serif text-charcoal text-5xl font-bold tracking-tight leading-none">
                                        Socrates
                                    </h1>
                                </div>
                                <div className="h-[1px] w-12 bg-gold/20"></div>
                                <h2 className="serif text-gray-400 text-lg font-medium italic leading-relaxed">
                                    “The secret of change is to focus all of your energy, not on fighting the old, but on building the new.”
                                </h2>
                            </div>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className={`flex flex-col flex-grow items-center justify-center w-full max-w-md mx-auto px-6 py-6 transition-all duration-700 ease-out ${animationClass}`}>
                        {/* Content Scroll Area */}
                        <div className="flex-grow flex flex-col items-center justify-center w-full space-y-8 min-h-0">
                            {/* Hero Illustration */}
                            <div className="w-full flex justify-center relative shrink-0">
                                <div className="absolute inset-0 bg-gold/5 blur-[80px] rounded-full scale-125"></div>
                                <div className="relative flex items-center justify-center w-full aspect-square max-w-[min(260px,50vh)] rounded-full bg-gradient-to-br from-white to-[#fcfbf7] shadow-[0_24px_48px_-12px_rgba(230,162,25,0.12)] border border-gold/10 overflow-hidden animate-float group">
                                    <div
                                        className="w-full h-full bg-center bg-no-repeat bg-cover opacity-90 group-hover:scale-105 transition-transform duration-1000 grayscale-[0.1]"
                                        style={{ backgroundImage: 'url("/assets/wisdom.png")' }}
                                    ></div>
                                    <div className="absolute inset-0 bg-gradient-to-tr from-gold/[0.05] to-transparent pointer-events-none"></div>
                                </div>
                            </div>
                            {/* Text Content */}
                            <div className="w-full flex flex-col items-center text-center space-y-6 max-w-[300px]">
                                <div className="space-y-2">
                                    <span className="text-[10px] font-black tracking-[0.5em] uppercase text-gold/60 block">Daily Rituals</span>
                                    <h1 className="serif text-charcoal tracking-tight text-5xl font-bold leading-none">
                                        Modern Wisdom
                                    </h1>
                                </div>
                                <div className="h-[1px] w-12 bg-gold/20"></div>
                                <p className="text-gray-400 text-lg font-medium leading-relaxed">
                                    We bridge ancient logic with your daily life through reflection and dialogue.
                                </p>
                            </div>
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className={`flex flex-col flex-grow w-full max-w-md mx-auto px-6 py-6 transition-all duration-700 ease-out overflow-y-auto scrollbar-hide ${animationClass}`}>
                        {/* Header Area */}
                        <div className="flex flex-col items-center text-center mt-4 mb-8 space-y-4">
                            <div className="space-y-2">
                                <span className="text-[10px] font-black tracking-[0.5em] uppercase text-gold/60 block">Curation</span>
                                <h1 className="serif text-4xl font-bold tracking-tight text-charcoal leading-none">
                                    Path of Inquiry
                                </h1>
                            </div>
                            <p className="text-gray-400 text-base font-medium max-w-[280px] leading-relaxed">
                                Select the virtues you wish to meditate upon today.
                            </p>
                        </div>
                        {/* Interest Selection Grid */}
                        <div className="grid grid-cols-2 gap-3 mb-8">
                            {interests.map((interest) => {
                                const isSelected = selectedInterests.includes(interest.name);
                                return (
                                    <button
                                        key={interest.name}
                                        onClick={() => toggleInterest(interest.name)}
                                        className={`group relative flex items-center justify-center gap-x-3 rounded-2xl border-2 py-4 px-3 transition-all duration-500 overflow-hidden ${isSelected
                                            ? 'border-gold bg-gold/[0.03] shadow-[0_12px_24px_-8px_rgba(230,162,25,0.15)] scale-[1.02]'
                                            : 'border-gray-50 bg-white hover:border-gold/20'
                                            }`}
                                    >
                                        {isSelected && (
                                            <div className="absolute inset-0 bg-gradient-to-br from-gold/[0.03] to-transparent pointer-events-none"></div>
                                        )}
                                        <span className={`material-symbols-outlined text-[20px] transition-all duration-500 shrink-0 ${isSelected ? 'text-gold scale-110 fill-current' : 'text-gray-300 group-hover:text-gold/40'}`}>
                                            {interest.icon}
                                        </span>
                                        <span className={`text-[9px] font-black uppercase tracking-[0.2em] transition-colors duration-500 truncate ${isSelected ? 'text-charcoal' : 'text-gray-400 group-hover:text-gray-600'}`}>
                                            {interest.name}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                        {/* Quote Break */}
                        <div className="text-center px-4 opacity-40 group hover:opacity-100 transition-opacity duration-700 pb-8">
                            <div className="h-[1px] w-10 bg-gold/20 mx-auto mb-6 transition-all group-hover:w-16"></div>
                            <p className="serif italic text-gray-500 leading-relaxed text-xs">
                                "Wisdom begins in wonder."
                            </p>
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className={`flex flex-col flex-grow items-center justify-center w-full max-w-md mx-auto px-6 py-6 transition-all duration-700 ease-out overflow-y-auto scrollbar-hide ${animationClass}`}>
                        <div className="w-full flex flex-col items-center justify-center space-y-8 min-h-0 pt-4">
                            <div className="w-24 h-24 shrink-0 relative">
                                <div className="absolute inset-0 bg-gold/10 blur-2xl rounded-full animate-pulse"></div>
                                <div className="relative z-10 w-full h-full rounded-[24px] overflow-hidden shadow-[0_20px_40px_-10px_rgba(230,162,25,0.25)] border border-gold/20">
                                    <img src="/favicon.png" alt="Socratic Icon" className="w-full h-full object-cover" />
                                </div>
                            </div>
                            <div className="flex flex-col items-center text-center space-y-4 max-w-[300px]">
                                <div className="space-y-2">
                                    <span className="text-[10px] font-black tracking-[0.5em] uppercase text-gold/60 block">The Ritual</span>
                                    <h1 className="serif text-charcoal text-4xl font-bold tracking-tight leading-none">
                                        Academy
                                    </h1>
                                </div>
                                <div className="h-[1px] w-12 bg-gold/20"></div>
                                <p className="text-gray-400 text-lg font-medium leading-relaxed">
                                    Add Socratic to your Home Screen for the full experience.
                                </p>
                            </div>

                            <div className="p-6 bg-white/40 backdrop-blur-sm rounded-[32px] border border-gold/10 w-full max-w-[320px] space-y-5 shadow-[0_12px_32px_-4px_rgba(230,162,25,0.05)] mb-8">
                                <div className="flex items-center gap-5 group">
                                    <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-[10px] font-black text-gold shrink-0">1</div>
                                    <p className="text-xs text-charcoal/70 font-medium leading-relaxed">
                                        Tap the <span className="font-black text-charcoal">Share</span> button
                                    </p>
                                </div>
                                <div className="flex items-center gap-5 group">
                                    <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-[10px] font-black text-gold shrink-0">2</div>
                                    <p className="text-xs text-charcoal/70 font-medium leading-relaxed">
                                        Select <span className="font-black text-charcoal">"Add to Home Screen"</span>
                                    </p>
                                </div>
                                <div className="flex items-center gap-5 group">
                                    <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-[10px] font-black text-gold shrink-0">3</div>
                                    <p className="text-xs text-charcoal/70 font-medium leading-relaxed">
                                        Launch the <span className="font-black text-gold">Golden Sigil</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="fixed inset-0 z-[110] bg-white overflow-hidden flex flex-col font-['Inter']">
            <style>
                {`
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                    100% { transform: translateY(0px); }
                }
                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
                `}
            </style>

            {/* Skip Button */}
            <div className="absolute top-0 right-0 p-6 z-[120]">
                <button
                    onClick={() => {
                        localStorage.setItem('socratic_interests', JSON.stringify(['Wisdom', 'Nature']));
                        localStorage.setItem('socratic_onboarding_complete', 'true');
                        onComplete();
                    }}
                    className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-gold transition-all bg-white/60 backdrop-blur-md px-3 py-2 rounded-full border border-gold/5 shadow-sm"
                >
                    Dismiss
                </button>
            </div>

            {/* Main Carousel Wrapper */}
            <div className="flex-grow flex flex-col justify-center relative overflow-hidden min-h-0">
                {renderStep()}
            </div>

            {/* Sticky Navigation Footer */}
            <div className="p-6 pb-10 bg-white/90 backdrop-blur-xl relative z-10 border-t border-gold/5 shadow-[0_-8px_32px_-12px_rgba(230,162,25,0.05)]">
                {/* Wisdom Path Indicator */}
                <div className="flex items-center justify-center gap-1.5 mb-8">
                    {[1, 2, 3, 4].map((i) => (
                        <div
                            key={i}
                            className={`h-[4px] transition-all duration-700 rounded-full ${step === i ? 'w-8 bg-gold' : 'w-3 bg-gray-100'}`}
                        />
                    ))}
                </div>

                {/* Main Action Call */}
                <div className="flex flex-col items-center gap-4">
                    <button
                        onClick={nextStep}
                        className="w-full h-14 bg-charcoal text-white rounded-2xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all shadow-xl shadow-charcoal/20 relative overflow-hidden group shrink-0"
                    >
                        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                        <span className="text-[11px] font-black uppercase tracking-[0.4em] translate-x-[2px] text-white/90 group-hover:text-white transition-colors">
                            {step === 4 ? "Enter Academy" : "Proceed"}
                        </span>
                        <svg className="w-4 h-4 text-gold transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </button>

                    {step > 1 && (
                        <button
                            onClick={prevStep}
                            className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-charcoal transition-all px-6 py-2 rounded-full border border-gray-50 hover:border-gray-100 bg-gray-50/50"
                        >
                            Return
                        </button>
                    )}
                </div>
            </div>

            {/* Ambient Background Glows - Triple Layered */}
            <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-gold/[0.05] rounded-full blur-[140px] -translate-y-1/2 translate-x-1/2 pointer-events-none z-0"></div>
            <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-gold/[0.04] rounded-full blur-[140px] translate-y-1/2 -translate-x-1/2 pointer-events-none z-0"></div>
            <div className="fixed top-1/2 left-1/2 w-[400px] h-[400px] bg-gold/[0.02] rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"></div>
        </div>
    );
};

export default OnboardingView;
