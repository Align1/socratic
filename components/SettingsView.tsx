
import React from 'react';
import { UserSubscription, Quote, WidgetStyle } from '../types';
import { Icons } from '../constants';
import QuoteWidget from './QuoteWidget';

interface SettingsViewProps {
    subscription: UserSubscription;
    quote: Quote;
    onSetWidgetStyle: (style: WidgetStyle) => void;
    onBack: () => void;
    onUpgrade: () => void;
    onResetOnboarding: () => void;
    user?: any;
    onAuth: () => void;
    onSignOut: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({
    subscription,
    quote,
    onSetWidgetStyle,
    onBack,
    onUpgrade,
    onResetOnboarding,
    user,
    onAuth,
    onSignOut
}) => {
    const handleStyleChange = (style: WidgetStyle) => {
        if (subscription.tier === 'free' && style !== 'classic') {
            onUpgrade();
            return;
        }
        onSetWidgetStyle(style);
    };

    const widgetStyles: { id: WidgetStyle; name: string; icon: React.ReactNode }[] = [
        { id: 'classic', name: 'Classic Parchment', icon: <div className="w-4 h-4 rounded-sm bg-white border border-gray-200"></div> },
        { id: 'dark', name: 'Obsidian Night', icon: <div className="w-4 h-4 rounded-sm bg-charcoal"></div> },
        { id: 'glass', name: 'Ethereal Glass', icon: <div className="w-4 h-4 rounded-sm bg-white/30 backdrop-blur-sm border border-white/50"></div> },
        { id: 'stone', name: 'Mount Olympus', icon: <div className="w-4 h-4 rounded-sm bg-[#D1CDC0]"></div> },
    ];

    return (
        <div className="flex flex-col h-full fade-in px-4">
            <header className="flex items-center justify-between mb-8">
                <button onClick={onBack} className="p-2 -ml-2 text-charcoal">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>
                <h2 className="serif text-xl font-bold text-charcoal">Widget Studio</h2>
                <div className="w-10"></div>
            </header>

            <div className="flex-grow overflow-y-auto pb-32 space-y-10">
                {/* Auth Card */}
                <section className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="bg-[#FAF7F2] p-3 rounded-2xl">
                            <Icons.Home className="w-5 h-5 text-gold" />
                        </div>
                        <div>
                            <h3 className="text-gray-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-1">Account</h3>
                            <p className="text-sm font-bold text-charcoal max-w-[140px] truncate">
                                {user ? user.email : "Not Enrolled"}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={user ? onSignOut : onAuth}
                        className="text-[10px] font-black uppercase tracking-widest text-[#D35400] hover:bg-[#D35400]/5 px-4 py-2 rounded-xl transition-all"
                    >
                        {user ? "Sign Out" : "Join Academy"}
                    </button>
                </section>
                {/* Widget Preview - Focused on the Phone Home Screen Widget */}
                <section className="flex flex-col items-center">
                    <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 mb-6">Home Screen Preview</h3>
                    <div className="w-full max-w-[280px]">
                        <QuoteWidget
                            quote={quote}
                            style={subscription.widgetStyle || 'classic'}
                            size="medium"
                        />
                    </div>
                </section>

                {/* Subscription Card */}
                <section className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-50">
                    <div className="flex justify-between items-start mb-4 text-charcoal">
                        <div>
                            <h3 className="text-gray-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-1">Status</h3>
                            <p className="text-2xl font-bold capitalize">{subscription.tier} Journey</p>
                        </div>
                        {subscription.tier === 'pro' ? (
                            <div className="bg-gold/10 p-2 rounded-xl text-gold">
                                <Icons.Star className="w-6 h-6" />
                            </div>
                        ) : (
                            <button
                                onClick={onUpgrade}
                                className="bg-gold text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-gold/20"
                            >
                                Upgrade
                            </button>
                        )}
                    </div>

                    <div className="h-px w-full bg-gray-50 my-6"></div>

                    <div className="flex justify-between text-sm text-charcoal">
                        <span className="text-gray-400">Daily limit usage</span>
                        <span className="font-bold">{subscription.quotesToday} / {subscription.tier === 'pro' ? '∞' : '3'}</span>
                    </div>
                </section>

                {/* Widget Styles Grid */}
                <section className="space-y-4">
                    <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 ml-4">Widget Aesthetics</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {widgetStyles.map((s) => (
                            <button
                                key={s.id}
                                onClick={() => handleStyleChange(s.id)}
                                className={`p-4 rounded-[1.5rem] border-2 transition-all flex flex-col items-center gap-3 relative overflow-hidden ${subscription.widgetStyle === s.id ? 'border-gold bg-gold/5 shadow-sm' : 'border-white bg-white shadow-sm'
                                    }`}
                            >
                                {subscription.tier === 'free' && s.id !== 'classic' && (
                                    <div className="absolute top-2 right-2 text-gray-200">
                                        <Icons.Lock className="w-3 h-3" />
                                    </div>
                                )}
                                <div className="p-3 bg-gray-50 rounded-xl">
                                    {s.icon}
                                </div>
                                <span className={`text-[11px] font-bold ${subscription.widgetStyle === s.id ? 'text-gold' : 'text-charcoal'}`}>
                                    {s.name}
                                </span>
                            </button>
                        ))}
                    </div>
                </section>

                <section className="pt-4">
                    <button
                        onClick={onResetOnboarding}
                        className="w-full py-4 text-xs font-bold text-gray-400 hover:text-red-400 transition-colors uppercase tracking-[0.2em]"
                    >
                        Reset Journey
                    </button>
                </section>
            </div>

            <p className="mt-auto mb-8 text-center text-[10px] text-gray-300 italic">
                "Know thyself, and thou shalt know the universe."
            </p>
        </div>
    );
};

export default SettingsView;
