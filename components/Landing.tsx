
import React from 'react';

interface LandingProps {
  onGetStarted: () => void;
  onSignIn: () => void;
}

const Landing: React.FC<LandingProps> = ({ onGetStarted, onSignIn }) => {
  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-indigo-100 selection:text-indigo-700">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <i className="fa-solid fa-wand-magic-sparkles text-white text-xl"></i>
              </div>
              <span className="text-2xl font-black tracking-tighter">Genio</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-600">
              <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
              <a href="#examples" className="hover:text-indigo-600 transition-colors">Examples</a>
              <a href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</a>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={onSignIn}
                className="text-sm font-bold text-gray-700 hover:text-indigo-600 transition-colors px-4 py-2"
              >
                Sign In
              </button>
              <button 
                onClick={onGetStarted}
                className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        {/* Decorative Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] pointer-events-none -z-10">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-[120px] opacity-60 animate-pulse"></div>
          <div className="absolute top-40 right-1/4 w-[400px] h-[400px] bg-violet-50 rounded-full blur-[100px] opacity-40"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-widest mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Next-Gen AI Photo Studio
          </div>
          <h1 className="text-6xl sm:text-8xl font-black text-gray-900 tracking-tighter leading-[0.9] mb-8">
            The studio that fits <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-[length:200%_auto] animate-[gradient_4s_linear_infinite]">in your browser.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-gray-500 font-medium leading-relaxed mb-12">
            Generate high-end product photography and lifestyle shots using AI. 
            No cameras, no lights, just Genio.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <button 
              onClick={onGetStarted}
              className="w-full sm:w-auto px-10 py-5 bg-gray-900 text-white rounded-2xl font-black text-lg shadow-2xl shadow-gray-200 hover:bg-gray-800 hover:-translate-y-1 transition-all active:scale-95"
            >
              Start Creating for Free
            </button>
            <button className="w-full sm:w-auto px-10 py-5 bg-white border border-gray-200 text-gray-900 rounded-2xl font-black text-lg hover:bg-gray-50 transition-all">
              Watch Demo
            </button>
          </div>

          {/* Feature Preview Grid */}
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-indigo-50 transition-all group">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                <i className="fa-solid fa-camera-retro text-indigo-600 group-hover:text-white transition-colors"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Studio Mode</h3>
              <p className="text-gray-500 leading-relaxed">Swap backgrounds instantly with hyper-realistic textures like marble, slate, or wood.</p>
            </div>
            <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-indigo-50 transition-all group">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                <i className="fa-solid fa-user-astronaut text-indigo-600 group-hover:text-white transition-colors"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Avatar Integration</h3>
              <p className="text-gray-500 leading-relaxed">Place your products on realistic human models. Customize hair, skin, and poses.</p>
            </div>
            <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-indigo-50 transition-all group">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                <i className="fa-solid fa-bolt-lightning text-indigo-600 group-hover:text-white transition-colors"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Instant Lighting</h3>
              <p className="text-gray-500 leading-relaxed">AI matches lighting and shadows perfectly to the environment for seamless results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-10">Trusted by modern ecommerce teams</p>
          <div className="flex flex-wrap justify-center gap-12 grayscale opacity-40">
             <span className="text-2xl font-black">VELOCITY</span>
             <span className="text-2xl font-black">LUMEN</span>
             <span className="text-2xl font-black">PRISM</span>
             <span className="text-2xl font-black">AURA</span>
             <span className="text-2xl font-black">ECHO</span>
          </div>
        </div>
      </section>

      <footer className="py-12 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500 font-medium">
          &copy; {new Date().getFullYear()} Genio. All rights reserved. Built with Gemini AI.
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
      `}} />
    </div>
  );
};

export default Landing;
