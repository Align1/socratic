
import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

interface AuthViewProps {
    onBack: () => void;
    onSuccess: () => void;
}

const AuthView: React.FC<AuthViewProps> = ({ onBack, onSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSignUp, setIsSignUp] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            if (isSignUp) {
                const { error } = await supabase.auth.signUp({ email, password });
                if (error) throw error;
                setMessage('Check your email for the confirmation link!');
            } else {
                const { error } = await supabase.auth.signInWithPassword({ email, password });
                if (error) {
                    if (error.message === 'Invalid login credentials') {
                        throw new Error("Credentials unrecognized. Did you mean to Sign Up first?");
                    }
                    if (error.message.includes('Email not confirmed')) {
                        throw new Error("The Academy awaits confirmation. Please check your email.");
                    }
                    throw error;
                }
                onSuccess();
            }
        } catch (error: any) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full fade-in px-8 pt-12">
            <header className="flex items-center mb-12">
                <button onClick={onBack} className="p-2 -ml-2 text-charcoal">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>
                <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-gold ml-4">The Academy</span>
            </header>

            <div className="flex-grow">
                <h2 className="serif text-3xl font-bold text-charcoal mb-4">
                    {isSignUp ? "Join the Academy" : "Return to Discourse"}
                </h2>
                <p className="text-gray-400 text-sm mb-8 italic">
                    {isSignUp
                        ? "Create an account to preserve your wisdom across the ages."
                        : "Continue your journey of self-examination."}
                </p>

                <form onSubmit={handleAuth} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold tracking-widest uppercase text-gray-400 ml-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-white rounded-2xl p-4 text-charcoal border border-gray-100 shadow-sm focus:outline-none focus:ring-1 focus:ring-gold/20"
                            placeholder="seeker@wisdom.com"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold tracking-widest uppercase text-gray-400 ml-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-white rounded-2xl p-4 text-charcoal border border-gray-100 shadow-sm focus:outline-none focus:ring-1 focus:ring-gold/20"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {message && (
                        <p className={`text-xs ml-1 ${message.includes('Check') ? 'text-green-500' : 'text-red-500'}`}>
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-charcoal text-white py-4 rounded-2xl font-bold shadow-lg shadow-charcoal/10 active:scale-[0.98] transition-all disabled:opacity-50"
                    >
                        {loading ? "Approaching the Oracle..." : (isSignUp ? "Sign Up" : "Sign In")}
                    </button>
                </form>
            </div>

            <div className="mt-auto mb-12 text-center">
                <button
                    onClick={() => setIsSignUp(!isSignUp)}
                    className="text-xs text-gray-400 hover:text-gold transition-colors font-medium lowercase tracking-widest"
                >
                    {isSignUp ? "Already a member? Sign In" : "New seeker? Sign Up"}
                </button>
            </div>
        </div>
    );
};

export default AuthView;
