
import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from './firebase';
import Landing from './components/Landing';
import Auth from './components/Auth';
import { BACKGROUND_STYLES, SCENES, POSES, HAIR_COLORS, HAIRSTYLES, SKIN_TONES } from './constants';
import { BackgroundStyleId, GenerationResult, GenerationMode, Gender, AspectRatio, SceneId, PoseId, HairColor, Hairstyle, SkinTone } from './types';
import { generateProductPhoto } from './services/geminiService';

const App: React.FC = () => {
  // Navigation & Auth States
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<'landing' | 'auth' | 'dashboard'>('landing');
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  // Studio States
  const [image, setImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [mode, setMode] = useState<GenerationMode>('studio');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [selectedStyleId, setSelectedStyleId] = useState<BackgroundStyleId>('white');
  const [selectedGender, setSelectedGender] = useState<Gender>('female');
  const [selectedSceneId, setSelectedSceneId] = useState<SceneId>('studio');
  const [selectedPoseId, setSelectedPoseId] = useState<PoseId>('neutral');
  const [selectedHairColor, setSelectedHairColor] = useState<HairColor>('brown');
  const [selectedHairstyle, setSelectedHairstyle] = useState<Hairstyle>('medium');
  const [selectedSkinTone, setSelectedSkinTone] = useState<SkinTone>('medium');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (user) {
        setView('dashboard');
      } else {
        // Return to landing if user logs out or session ends
        setView('landing');
      }
      setIsAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // setView('landing') is handled by the onAuthStateChanged effect
    } catch (err) {
      console.error("Logout error", err);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMimeType(file.type);
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!image) return;
    
    setIsGenerating(true);
    setError(null);
    
    try {
      const selectedStyle = BACKGROUND_STYLES.find(s => s.id === selectedStyleId)!;
      const selectedScene = SCENES.find(s => s.id === selectedSceneId)!;
      const selectedPose = POSES.find(p => p.id === selectedPoseId)!;
      
      const generatedUrl = await generateProductPhoto(image, mimeType, {
        mode,
        aspectRatio,
        stylePrompt: mode === 'studio' ? selectedStyle.prompt : undefined,
        scenePrompt: mode === 'avatar' ? selectedScene.prompt : undefined,
        posePrompt: mode === 'avatar' ? selectedPose.prompt : undefined,
        gender: mode === 'avatar' ? selectedGender : undefined,
        hairColor: mode === 'avatar' ? selectedHairColor : undefined,
        hairstyle: mode === 'avatar' ? selectedHairstyle : undefined,
        skinTone: mode === 'avatar' ? selectedSkinTone : undefined,
      });
      
      if (generatedUrl) {
        setResult({
          originalUrl: image,
          generatedUrl,
          styleLabel: mode === 'studio' ? selectedStyle.label : `${selectedScene.label} • ${selectedPose.label} (${selectedGender})`,
          mode,
          aspectRatio,
          timestamp: Date.now()
        });
      } else {
        throw new Error("No image data received from the AI.");
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong during generation. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setError(null);
  };

  if (isAuthLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Routing Logic
  if (view === 'landing' && !currentUser) {
    return <Landing onGetStarted={() => setView('auth')} onSignIn={() => setView('auth')} />;
  }

  if (view === 'auth' && !currentUser) {
    return <Auth onSuccess={() => setView('dashboard')} onBack={() => setView('landing')} />;
  }

  // Dashboard View
  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 selection:bg-indigo-100">
      <header className="w-full max-w-6xl flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
            <i className="fa-solid fa-wand-magic-sparkles text-white text-lg"></i>
          </div>
          <div>
            <h1 className="text-xl font-black text-gray-900 tracking-tight">Genio Studio</h1>
            <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Premium AI Engine</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-xs font-black text-gray-900">{currentUser?.email?.split('@')[0]}</span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Creator Account</span>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-700 font-bold text-sm rounded-xl hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all group shadow-sm"
          >
            <i className="fa-solid fa-right-from-bracket group-hover:translate-x-0.5 transition-transform"></i>
            Logout
          </button>
        </div>
      </header>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Upload & Controls */}
        <section className="lg:col-span-5 bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8 flex flex-col gap-8 max-h-[85vh] overflow-y-auto custom-scrollbar">
          
          {/* 1. Mode Selection */}
          <div className="flex p-1.5 bg-gray-100/80 rounded-2xl">
            <button 
              onClick={() => setMode('studio')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                mode === 'studio' ? 'bg-white shadow-md text-indigo-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <i className="fa-solid fa-camera-retro mr-2"></i>
              Studio
            </button>
            <button 
              onClick={() => setMode('avatar')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                mode === 'avatar' ? 'bg-white shadow-md text-indigo-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <i className="fa-solid fa-user-tie mr-2"></i>
              Avatar
            </button>
          </div>

          {/* 2. Upload Section */}
          <div>
            <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 mb-3 px-1">
              1. Source Product
            </label>
            {!image ? (
              <div className="mt-1 flex justify-center px-6 pt-10 pb-10 border-2 border-gray-200 border-dashed rounded-3xl hover:border-indigo-400 hover:bg-indigo-50/30 transition-all group cursor-pointer relative">
                <div className="space-y-2 text-center">
                  <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:bg-indigo-100 transition-all">
                    <i className="fa-solid fa-cloud-arrow-up text-gray-400 group-hover:text-indigo-600"></i>
                  </div>
                  <div className="flex text-sm text-gray-600 font-bold justify-center">
                    <span className="text-indigo-600">Click to upload</span>
                    <p className="pl-1">or drag & drop</p>
                  </div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">PNG, JPG up to 10MB</p>
                </div>
                <input 
                  type="file" 
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                  onChange={handleImageUpload}
                  accept="image/*"
                />
              </div>
            ) : (
              <div className="relative rounded-3xl overflow-hidden border border-gray-100 shadow-inner group">
                <img src={image} alt="Original" className="w-full h-40 object-contain bg-gray-50/50" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                   <button 
                    onClick={reset}
                    className="bg-white text-red-600 px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 hover:bg-red-50 transition-colors"
                  >
                    <i className="fa-solid fa-trash-can"></i>
                    Replace
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 3. Aspect Ratio Selection */}
          <div>
            <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 mb-3 px-1">
              2. Dimensions
            </label>
            <div className="flex gap-2">
              {(['1:1', '16:9', '4:3'] as AspectRatio[]).map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  className={`flex-1 py-3 px-3 rounded-xl border-2 font-bold text-xs flex flex-col items-center justify-center gap-2 transition-all ${
                    aspectRatio === ratio 
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700' 
                      : 'border-gray-50 hover:border-gray-100 bg-white text-gray-400'
                  }`}
                >
                  <div className={`border-2 border-current rounded-sm ${
                    ratio === '1:1' ? 'w-4 h-4' : ratio === '16:9' ? 'w-6 h-3.5' : 'w-5 h-4'
                  }`}></div>
                  {ratio}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Configuration */}
          <div className="space-y-4">
            {mode === 'studio' ? (
              <div>
                <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 mb-3 px-1">
                  3. Studio Environment
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {BACKGROUND_STYLES.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setSelectedStyleId(style.id)}
                      className={`flex items-center gap-3 p-3 rounded-2xl border-2 text-left transition-all ${
                        selectedStyleId === style.id 
                          ? 'border-indigo-600 bg-indigo-50/50 shadow-sm' 
                          : 'border-gray-50 hover:border-gray-100 bg-white'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${style.color} shadow-sm border border-gray-100`}>
                        <i className={`fa-solid ${style.icon} text-xs ${style.id === 'dark' ? 'text-white' : 'text-gray-600'}`}></i>
                      </div>
                      <p className={`text-xs font-black uppercase tracking-wider ${selectedStyleId === style.id ? 'text-indigo-900' : 'text-gray-800'}`}>
                        {style.label.split(' ')[0]}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Avatar Core Customization */}
                <div className="space-y-6 bg-gray-50/50 p-6 rounded-3xl border border-gray-100">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600">Model Definition</h4>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2">Gender</label>
                      <div className="flex gap-2">
                        {(['female', 'male'] as Gender[]).map((gender) => (
                          <button
                            key={gender}
                            onClick={() => setSelectedGender(gender)}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 transition-all ${
                              selectedGender === gender 
                                ? 'border-indigo-600 bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                                : 'border-white bg-white text-gray-400'
                            }`}
                          >
                            <i className={`fa-solid ${gender === 'female' ? 'fa-venus' : 'fa-mars'} text-[10px]`}></i>
                            <span className="text-[10px] font-black uppercase">{gender}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2">Skin Tone</label>
                      <div className="flex gap-1.5 flex-wrap">
                        {SKIN_TONES.map((st) => (
                          <button
                            key={st.id}
                            onClick={() => setSelectedSkinTone(st.id)}
                            className={`w-6 h-6 rounded-full border-2 transition-all ${
                              selectedSkinTone === st.id ? 'border-indigo-600 scale-125 shadow-md' : 'border-white'
                            }`}
                            title={st.label}
                          >
                            <div className={`w-full h-full rounded-full ${st.color} border border-black/5`}></div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2">Hair Color</label>
                      <div className="flex gap-1.5 flex-wrap">
                        {HAIR_COLORS.map((hc) => (
                          <button
                            key={hc.id}
                            onClick={() => setSelectedHairColor(hc.id)}
                            className={`w-6 h-6 rounded-full border-2 transition-all ${
                              selectedHairColor === hc.id ? 'border-indigo-600 scale-125 shadow-md' : 'border-white'
                            }`}
                            title={hc.label}
                          >
                            <div className={`w-full h-full rounded-full ${hc.color} border border-black/5`}></div>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                       <label className="block text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2">Style</label>
                       <select 
                        value={selectedHairstyle}
                        onChange={(e) => setSelectedHairstyle(e.target.value as Hairstyle)}
                        className="w-full bg-white border-2 border-white rounded-xl px-2 py-2 text-[10px] font-bold uppercase outline-none focus:border-indigo-600 transition-all shadow-sm"
                       >
                         {HAIRSTYLES.map(hs => <option key={hs.id} value={hs.id}>{hs.label}</option>)}
                       </select>
                    </div>
                  </div>
                </div>

                {/* Scene & Pose */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 mb-3 px-1">4. Location Scene</label>
                    <div className="grid grid-cols-3 gap-2">
                      {SCENES.map((scene) => (
                        <button
                          key={scene.id}
                          onClick={() => setSelectedSceneId(scene.id)}
                          className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all ${
                            selectedSceneId === scene.id 
                              ? 'border-indigo-600 bg-indigo-50/50' 
                              : 'border-gray-50 bg-white hover:border-gray-100'
                          }`}
                        >
                          <i className={`fa-solid ${scene.icon} text-sm ${selectedSceneId === scene.id ? 'text-indigo-600' : 'text-gray-400'}`}></i>
                          <span className={`text-[9px] font-black uppercase text-center leading-none ${selectedSceneId === scene.id ? 'text-indigo-900' : 'text-gray-500'}`}>
                            {scene.label.split(' ')[0]}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 mb-3 px-1">5. Interaction Pose</label>
                    <div className="grid grid-cols-2 gap-2">
                      {POSES.map((pose) => (
                        <button
                          key={pose.id}
                          onClick={() => setSelectedPoseId(pose.id)}
                          className={`flex items-center gap-3 p-3 rounded-2xl border-2 text-left transition-all ${
                            selectedPoseId === pose.id 
                              ? 'border-indigo-600 bg-indigo-50/50 shadow-sm' 
                              : 'border-gray-50 hover:border-gray-100 bg-white'
                          }`}
                        >
                          <i className={`fa-solid ${pose.icon} text-xs ${selectedPoseId === pose.id ? 'text-indigo-600' : 'text-gray-400'}`}></i>
                          <p className={`text-[10px] font-black uppercase leading-none ${selectedPoseId === pose.id ? 'text-indigo-900' : 'text-gray-800'}`}>
                            {pose.label.split(' / ')[0]}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Action Button */}
          <button
            onClick={handleGenerate}
            disabled={!image || isGenerating}
            className={`w-full py-5 px-6 rounded-2xl text-white font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-indigo-200 flex items-center justify-center gap-3 transition-all ${
              !image || isGenerating 
                ? 'bg-gray-200 cursor-not-allowed shadow-none text-gray-400' 
                : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95 transform'
            }`}
          >
            {isGenerating ? (
              <>
                <i className="fa-solid fa-spinner fa-spin"></i>
                Processing
              </>
            ) : (
              <>
                <i className="fa-solid fa-wand-magic-sparkles"></i>
                Generate Pro Photo
              </>
            )}
          </button>

          {error && (
            <div className="p-5 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-xs font-bold flex items-start gap-3 animate-shake">
              <i className="fa-solid fa-circle-exclamation mt-0.5"></i>
              <p>{error}</p>
            </div>
          )}
        </section>

        {/* Right Column: Preview Area */}
        <section className="lg:col-span-7 h-full flex flex-col gap-6">
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-6 min-h-[500px] lg:h-[800px] flex flex-col items-center justify-center relative overflow-hidden group">
            {!result ? (
              <div className="text-center px-10">
                <div className="w-24 h-24 bg-gray-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
                  <i className={`fa-solid ${mode === 'studio' ? 'fa-image' : 'fa-user-astronaut'} text-4xl text-gray-200`}></i>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-3 tracking-tight">
                  {mode === 'studio' ? 'Studio Preview' : 'Avatar Studio'}
                </h3>
                <p className="text-gray-400 mb-6 text-sm font-medium leading-relaxed max-w-sm mx-auto">
                  {mode === 'studio' 
                    ? 'Upload a product to see professional studio environments.' 
                    : `Customize your ${selectedGender} model with ${selectedHairColor} hair in ${SCENES.find(s => s.id === selectedSceneId)?.label.toLowerCase()} settings.`}
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-600 text-[10px] font-black uppercase tracking-widest">
                   {aspectRatio} Target
                </div>
                {isGenerating && (
                  <div className="mt-12 space-y-5">
                    <div className="h-1.5 w-48 bg-gray-100 rounded-full overflow-hidden mx-auto">
                      <div className="h-full bg-indigo-600 animate-[loading_1.5s_ease-in-out_infinite] w-1/3"></div>
                    </div>
                    <p className="text-indigo-600 text-[10px] font-black uppercase tracking-widest animate-pulse">
                      Synthesizing Scene...
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute top-6 left-6 z-10 flex flex-wrap gap-2">
                  <span className="bg-indigo-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.1em] shadow-lg shadow-indigo-100">PRO AI</span>
                  <span className="bg-white/90 backdrop-blur-md text-gray-900 text-[10px] font-black px-4 py-1.5 rounded-full border border-gray-100 shadow-sm uppercase">{result.aspectRatio}</span>
                </div>
                <img 
                  src={result.generatedUrl} 
                  alt="Generated Result" 
                  className={`max-w-full max-h-full object-contain rounded-[2rem] shadow-2xl bg-gray-50 transition-all duration-700 animate-in fade-in zoom-in-95`}
                  style={{
                    aspectRatio: result.aspectRatio.replace(':', '/')
                  }}
                />
                <div className="absolute bottom-6 right-6 flex gap-3">
                  <a 
                    href={result.generatedUrl} 
                    download={`genio-${result.mode}-${result.timestamp}.png`}
                    className="bg-white hover:bg-gray-900 hover:text-white text-gray-900 w-14 h-14 rounded-2xl shadow-2xl transition-all flex items-center justify-center transform hover:scale-105 active:scale-95"
                    title="Download Photo"
                  >
                    <i className="fa-solid fa-download text-xl"></i>
                  </a>
                </div>
              </div>
            )}
          </div>

          {result && (
            <div className="bg-white rounded-[2rem] p-5 border border-gray-100 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl border-2 border-gray-50 overflow-hidden bg-gray-50 flex items-center justify-center shadow-inner">
                  <img src={result.originalUrl} className="w-full h-full object-contain" alt="Original Thumb" />
                </div>
                <div className="max-w-[300px]">
                  <p className="text-sm font-black text-gray-900 truncate leading-none mb-1.5">{result.styleLabel}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-black">
                    {result.mode} MODE &bull; {result.aspectRatio}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setResult(null)}
                className="text-indigo-600 text-xs font-black uppercase tracking-widest hover:text-indigo-700 bg-indigo-50 px-6 py-3 rounded-2xl transition-all"
              >
                New Studio
              </button>
            </div>
          )}
        </section>
      </main>

      <footer className="mt-20 text-gray-400 text-[10px] font-black uppercase tracking-[0.3em]">
        <p>&copy; {new Date().getFullYear()} Genio AI Studio</p>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e5e7eb;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #d1d5db;
        }
      `}} />
    </div>
  );
};

export default App;
