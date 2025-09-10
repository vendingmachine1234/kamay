
import React, { useState } from 'react';
import { XMarkIcon, GoogleIcon, AppleIcon } from '../icons';

interface AuthModalProps {
    onClose: () => void;
    onLogin: (email: string) => Promise<void>;
    onSignup: (name: string, email: string) => Promise<void>;
}

const SocialButton: React.FC<{ icon: React.ReactNode; provider: string }> = ({ icon, provider }) => (
    <button className="w-full flex items-center justify-center gap-3 py-2.5 border rounded-md hover:bg-gray-50 transition-colors">
        {icon}
        <span className="text-sm font-medium text-gray-700">Continue with {provider}</span>
    </button>
);

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLogin, onSignup }) => {
    const [isLoginView, setIsLoginView] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (isLoginView) {
            if (!email || !password) {
                setError("Please fill in all fields.");
                return;
            }
        } else {
            if (!name || !email || !password) {
                setError("Please fill in all fields.");
                return;
            }
        }
        
        setIsLoading(true);

        try {
            if (isLoginView) {
                await onLogin(email);
            } else {
                await onSignup(name, email);
            }
        } catch (err) {
            console.error("Auth error:", err);
            setError("Login failed. Please check your credentials and try again.");
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 font-sans">
            <div className="bg-white rounded-xl shadow-2xl p-8 m-4 max-w-md w-full relative transform transition-all duration-300 ease-out scale-95 animate-modal-pop-in">
                 <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                    <XMarkIcon className="w-6 h-6" />
                </button>

                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800">{isLoginView ? 'Welcome Back' : 'Create an Account'}</h2>
                    <p className="text-gray-500 text-sm mt-1">{isLoginView ? 'Sign in to continue' : 'to start your journey'}</p>
                </div>
                
                <div className="mt-6 space-y-3">
                    <SocialButton icon={<GoogleIcon className="w-5 h-5" />} provider="Google" />
                    <SocialButton icon={<AppleIcon className="w-5 h-5" />} provider="Apple" />
                </div>

                <div className="flex items-center my-6">
                    <div className="flex-grow border-t border-gray-200"></div>
                    <span className="flex-shrink mx-4 text-xs text-gray-400 uppercase">Or</span>
                    <div className="flex-grow border-t border-gray-200"></div>
                </div>

                <form onSubmit={handleSubmit}>
                    {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}
                    <div className="space-y-4">
                        {!isLoginView && (
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
                            </div>
                        )}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
                        </div>
                        <div>
                            <label htmlFor="password"  className="block text-sm font-medium text-gray-700">Password</label>
                            <input type="password" id="password" value={password} onChange={e => setPassword(e.target.value)} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
                        </div>
                    </div>
                    
                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className="mt-6 w-full bg-primary text-white font-bold py-2.5 px-4 rounded-lg hover:bg-primary-dark transition-colors duration-300 flex justify-center items-center h-[42px] disabled:bg-primary/70 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                             <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : (
                            isLoginView ? 'Sign In' : 'Create Account'
                        )}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm">
                    <p className="text-gray-600">
                        {isLoginView ? "Don't have an account?" : "Already have an account?"}
                        <button type="button" onClick={() => { setIsLoginView(!isLoginView); setError(null); }} className="font-medium text-primary hover:underline ml-1">
                            {isLoginView ? 'Sign Up' : 'Sign In'}
                        </button>
                    </p>
                </div>
            </div>
             <style>{`
                @keyframes modal-pop-in {
                    from {
                        opacity: 0;
                        transform: scale(0.9);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                .animate-modal-pop-in {
                    animation: modal-pop-in 0.2s cubic-bezier(0.165, 0.84, 0.44, 1) forwards;
                }
            `}</style>
        </div>
    )
}

export default AuthModal;
