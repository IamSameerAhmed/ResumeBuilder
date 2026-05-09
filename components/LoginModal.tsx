import React, { useState } from 'react';
import { X, Facebook, Mail, Lock, ArrowRight } from 'lucide-react';
import { storage } from '../utils/storage';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (provider: string, isAdmin: boolean) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [loading, setLoading] = useState(false);
  // Default to 'email' view now
  const [view, setView] = useState<'email' | 'social'>('email');
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSocialLogin = (provider: string, isAdmin = false) => {
    if (isAdmin || provider === 'admin') {
        setLoading(true);
        onLogin(provider, true);
        return;
    }

    if (storage.isApiEnabled()) {
        setLoading(true);
        if (provider === 'google') window.location.href = 'http://localhost:3001/api/auth/google';
        else if (provider === 'facebook') window.location.href = 'http://localhost:3001/api/auth/facebook';
    } else {
        if (confirm("Mock Mode: Simulate Login?")) {
            setLoading(true);
            onLogin(provider, false);
        }
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
      e.preventDefault();
      setError('');
      setLoading(true);
      
      try {
          if (storage.isApiEnabled()) {
             await storage.loginLocal(email, password);
             window.location.reload(); 
          } else {
             // Fallback for demo/mock mode just to show it works visually
             setError("Please enable API Mode in the footer 'Developer & API Setup' to use real Email Login.");
             setLoading(false);
          }
      } catch (err: any) {
          setError(err.message || 'Login failed. Check your email and password.');
          setLoading(false);
      }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative animate-fade-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
        >
          <X size={24} />
        </button>

        <div className="p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Welcome Back</h2>
          <p className="text-gray-500 mb-6 text-center">Sign in to access your dashboard.</p>

          {view === 'email' ? (
              <>
                <form onSubmit={handleEmailLogin} className="space-y-4">
                    {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center border border-red-100">{error}</div>}
                    
                    <div>
                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-2.5 text-gray-400" size={18} />
                            <input 
                              type="email" required
                              value={email} onChange={e => setEmail(e.target.value)}
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                              placeholder="admin@invoicify.com"
                            />
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-2.5 text-gray-400" size={18} />
                            <input 
                              type="password" required
                              value={password} onChange={e => setPassword(e.target.value)}
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                              placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-all flex justify-center items-center gap-2 shadow-sm hover:shadow-md">
                        {loading ? 'Signing in...' : 'Sign In'} <ArrowRight size={18} />
                    </button>
                </form>

                <div className="my-6 flex items-center gap-4">
                    <div className="h-px bg-gray-200 flex-grow"></div>
                    <span className="text-xs text-gray-400 font-medium uppercase">Or continue with</span>
                    <div className="h-px bg-gray-200 flex-grow"></div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <button onClick={() => handleSocialLogin('google')} type="button" className="flex items-center justify-center gap-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded-lg transition-all text-sm">
                        <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-4 h-4" alt="G" />
                        Google
                    </button>
                    <button onClick={() => handleSocialLogin('facebook')} type="button" className="flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#166fe5] text-white font-medium py-2 px-4 rounded-lg transition-all text-sm">
                        <Facebook size={16} fill="currentColor" />
                        Facebook
                    </button>
                </div>
                 
                 <div className="text-center mt-4">
                    <button onClick={() => handleSocialLogin('admin', true)} className="text-xs text-blue-500 hover:text-blue-700 font-semibold">
                        Demo Admin Login
                    </button>
                </div>
              </>
          ) : (
             // Keep this block just in case, but default is email now
             <div className="space-y-4">
                <button onClick={() => setView('email')} className="w-full flex items-center justify-center gap-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-4 rounded-xl transition-all">
                    <Mail size={20} />
                    <span>Continue with Email</span>
                </button>
             </div>
          )}

          <div className="mt-8 text-xs text-gray-400 text-center">
             By continuing, you agree to Invoicify's Terms of Service and Privacy Policy.
          </div>
        </div>
      </div>
    </div>
  );
};