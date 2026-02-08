
import React, { useState } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword 
} from "firebase/auth";
import { auth } from '../firebase';

interface AuthProps {
  onSuccess: () => void;
  onBack: () => void;
}

const Auth: React.FC<AuthProps> = ({ onSuccess, onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        onSuccess();
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        onSuccess();
      }
    } catch (err: any) {
      // Requirements for Authentication behavior:
      if (isLogin) {
        // If credentials are incorrect, show: "Email or password is incorrect"
        setError("Email or password is incorrect");
      } else {
        // If the email already exists, show: "User already exists. Please sign in"
        if (err.code === 'auth/email-already-in-use' || err.message?.includes('email-already-in-use')) {
          setError("User already exists. Please sign in");
        } else {
          setError(err.message || "An error occurred during registration.");
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 font-sans">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 p-10">
        <button 
          onClick={onBack}
          className="mb-8 text-gray-400 hover:text-gray-900 flex items-center gap-2 text-sm font-bold transition-colors"
        >
          <i className="fa-solid fa-arrow-left"></i>
          Back to Home
        </button>

        <div className="mb-10 text-center">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-100 mx-auto mb-6">
            <i className="fa-solid fa-wand-magic-sparkles text-white text-3xl"></i>
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">
            {isLogin ? 'Welcome Back' : 'Create Genio'}
          </h2>
          <p className="text-gray-500 font-medium text-sm">
            {isLogin ? 'Sign in to access your AI studio.' : 'Sign up to start generating pro photos.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2 px-1">Email Address</label>
            <input 
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 outline-none transition-all font-medium text-gray-900"
              placeholder="name@example.com"
            />
          </div>
          <div>
            <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2 px-1">Password</label>
            <input 
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 outline-none transition-all font-medium text-gray-900"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-bold flex items-start gap-3 animate-shake">
              <i className="fa-solid fa-circle-exclamation mt-0.5"></i>
              <p>{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow-2xl shadow-indigo-100 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 ${loading ? 'opacity-70 cursor-not-allowed shadow-none translate-y-0 scale-100' : ''}`}
          >
            {loading ? (
              <i className="fa-solid fa-spinner fa-spin"></i>
            ) : (
              isLogin ? 'Sign In' : 'Sign Up'
            )}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-500 font-semibold">
            {isLogin ? "Don't have an account?" : "Already a user?"}{' '}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-indigo-600 font-black hover:underline px-1"
            >
              {isLogin ? 'Register now' : 'Log in here'}
            </button>
          </p>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
      `}} />
    </div>
  );
};

export default Auth;
