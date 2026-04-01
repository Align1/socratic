
import React, { useState } from 'react';
import { Icons, PRICING } from '../constants';

interface PaywallViewProps {
    onBack: () => void;
    onSubscribe: (tier: 'monthly' | 'yearly') => void;
}

const PaywallView: React.FC<PaywallViewProps> = ({ onBack, onSubscribe }) => {
    const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');

    const features = [
        { title: "Unlimited Wisdom", desc: "No daily limits on new quotes and reflections.", icon: <Icons.Star className="w-5 h-5" /> },
        { title: "Premium Widgets", desc: "Glassmorphism, Dark Mode, and Classic Stone styles.", icon: <Icons.Library className="w-5 h-5" /> },
        { title: "Ancient Themes", desc: "High quality backgrounds of Ancient Greece.", icon: <Icons.Home className="w-5 h-5" /> },
        { title: "Wisdom Reminders", desc: "Notifications that sound like a call to wisdom.", icon: <Icons.Journal className="w-5 h-5" /> },
        { title: "Deep Dives", desc: "Extended analysis and historical context for every quote.", icon: <Icons.Reflect className="w-5 h-5" /> },
    ];

    return (
        <div className="fixed inset-0 z-[200] bg-[#F9F9F7] flex flex-col pt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <button
                onClick={onBack}
                className="absolute top-6 left-6 p-2 rounded-full hover:bg-black/5 transition-colors"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
            </button>

            <div className="flex-grow overflow-y-auto px-8 pb-32">
                <header className="text-center mb-12">
                    <div className="inline-flex items-center justify-center p-3 bg-gold/10 rounded-2xl mb-6">
                        <Icons.Star className="w-8 h-8 text-gold" />
                    </div>
                    <h2 className="serif text-3xl font-bold text-charcoal mb-3">Socrates Pro</h2>
                    <p className="text-gray-500 font-medium tracking-wide text-sm opacity-80 italic">The full path to enlightenment.</p>
                </header>

                <div className="space-y-8 mb-16">
                    {features.map((f, i) => (
                        <div key={i} className="flex gap-4">
                            <div className="flex-shrink-0 mt-1 text-gold/60">
                                {f.icon}
                            </div>
                            <div>
                                <h4 className="font-bold text-charcoal text-[15px]">{f.title}</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="space-y-4">
                    <button
                        onClick={() => setSelectedPlan('yearly')}
                        className={`w-full p-5 rounded-2xl border-2 transition-all flex justify-between items-center ${selectedPlan === 'yearly' ? 'border-gold bg-gold/5 shadow-sm' : 'border-gray-100 bg-white'}`}
                    >
                        <div className="text-left">
                            <div className="flex items-center gap-2">
                                <span className="font-bold text-charcoal">Yearly</span>
                                <span className="bg-gold text-[9px] text-white px-2 py-0.5 rounded-full font-black uppercase tracking-widest">Save 40%</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-1">{PRICING.YEARLY.price} per year</p>
                        </div>
                        <div className="text-right">
                            <span className="text-xl font-bold text-charcoal font-display">{(20.99 / 12).toFixed(2)}</span>
                            <span className="text-[10px] text-gray-400 italic">/mo</span>
                        </div>
                    </button>

                    <button
                        onClick={() => setSelectedPlan('monthly')}
                        className={`w-full p-5 rounded-2xl border-2 transition-all flex justify-between items-center ${selectedPlan === 'monthly' ? 'border-gold bg-gold/5 shadow-sm' : 'border-gray-100 bg-white'}`}
                    >
                        <div className="text-left">
                            <span className="font-bold text-charcoal">Monthly</span>
                            <p className="text-xs text-gray-400 mt-1">Cancel anytime</p>
                        </div>
                        <div className="text-right">
                            <span className="text-xl font-bold text-charcoal font-display">{PRICING.MONTHLY.price}</span>
                            <span className="text-[10px] text-gray-400 italic">/mo</span>
                        </div>
                    </button>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#F9F9F7] via-[#F9F9F7] to-transparent">
                <button
                    onClick={() => {
                        const link = selectedPlan === 'yearly' ? PRICING.YEARLY.lemonLink : PRICING.MONTHLY.lemonLink;
                        window.location.href = link;
                    }}
                    className="w-full bg-charcoal text-white py-5 rounded-2xl font-bold shadow-xl shadow-charcoal/20 active:scale-[0.98] transition-all"
                >
                    Begin Pro Journey
                </button>
                <p className="text-[10px] text-center text-gray-400 mt-4 leading-relaxed px-4">
                    Subscription will be charged to your card. No commitment, cancel anytime in settings.
                </p>
            </div>
        </div>
    );
};

export default PaywallView;
