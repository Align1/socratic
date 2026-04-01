
import React from 'react';

interface TempleStreakProps {
    streak: number;
}

const TempleStreak: React.FC<TempleStreakProps> = ({ streak }) => {
    // A Socratic streak builds a Greek temple
    const getTempleState = (s: number) => {
        if (s <= 0) return 'foundation';
        if (s <= 2) return 'steps';
        if (s <= 5) return 'columns';
        if (s <= 9) return 'roof';
        return 'complete';
    };

    const state = getTempleState(streak);

    return (
        <div className="flex flex-col items-center gap-6 py-8 animate-in fade-in duration-1000">
            <div className="relative w-48 h-32 flex flex-col items-center justify-end">
                {/* Glow effect for high streaks */}
                {streak >= 10 && (
                    <div className="absolute inset-0 bg-gold/20 blur-3xl rounded-full animate-pulse"></div>
                )}

                {/* Roof (Level 4: 6-9 days) */}
                {(state === 'roof' || state === 'complete') && (
                    <div className="w-40 h-0 border-l-[80px] border-l-transparent border-r-[80px] border-r-transparent border-bottom-[30px] border-b-[#D1CDC0] mb-[-2px] relative z-30 transition-all duration-1000 transform translate-y-0 opacity-100 scale-100">
                        <div className="absolute top-[10px] left-[-30px] w-[60px] h-[10px] bg-[#C4C0B4] transform rotate-[-20deg]"></div>
                    </div>
                )}

                {/* Columns (Level 3: 3-5 days) */}
                {(state === 'columns' || state === 'roof' || state === 'complete') && (
                    <div className="flex gap-4 mb-[-2px] relative z-20">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="w-3 h-16 bg-gradient-to-b from-[#D1CDC0] to-[#B8B4A8] rounded-t-sm shadow-sm transition-all duration-700 delay-[200ms]"></div>
                        ))}
                    </div>
                )}

                {/* Base / Steps (Level 2: 1-2 days) */}
                {(state === 'steps' || state === 'columns' || state === 'roof' || state === 'complete') && (
                    <div className="flex flex-col items-center relative z-10">
                        <div className="w-44 h-3 bg-[#B8B4A8] rounded-sm mb-[-1px]"></div>
                        <div className="w-48 h-4 bg-[#A39F94] rounded-sm"></div>
                    </div>
                )}

                {/* Foundation (Level 1: 0 days) */}
                {state === 'foundation' && (
                    <div className="w-32 h-2 bg-gray-200 rounded-full opacity-50 italic text-[10px] text-center text-gray-400">
                        The first stone is yet to be laid...
                    </div>
                )}
            </div>

            <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                    <span className="text-3xl font-black text-charcoal tracking-tighter">{streak}</span>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gold mt-2">Day Streak</span>
                </div>
                <p className="text-[10px] text-gray-400 font-medium italic">
                    {streak === 0 ? "Begin your examination today." :
                        streak < 3 ? "The foundation is set." :
                            streak < 6 ? "The columns of wisdom rise." :
                                streak < 10 ? "The temple takes form." :
                                    "You have reached the inner sanctum."}
                </p>
            </div>
        </div>
    );
};

export default TempleStreak;
