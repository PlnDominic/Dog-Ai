import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, HelpCircle, Camera, Image, Lightbulb, Sun, Video, PawPrint, ArrowRight } from 'lucide-react';

export const AnalysisUploadScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      startAnalysis();
    }
  };

  const startAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      navigate('/results');
    }, 3000);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark text-white max-w-md mx-auto">
      {/* Loading Overlay */}
      {isAnalyzing && (
        <div className="absolute inset-0 z-50 bg-background-dark/90 backdrop-blur-md flex flex-col items-center justify-center p-8">
           <div className="relative w-24 h-24 mb-8">
             <div className="absolute inset-0 border-4 border-white/10 rounded-full"></div>
             <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
             <div className="absolute inset-0 flex items-center justify-center">
               <PawPrint className="text-primary w-8 h-8 animate-pulse" />
             </div>
           </div>
           <h4 className="text-2xl font-bold mb-3 text-center">Analyzing Signals...</h4>
           <p className="text-text-muted text-center max-w-[240px] leading-relaxed">
             Detecting posture, tail position, and facial cues to generate insights.
           </p>
        </div>
      )}

      {/* Header */}
      <header className="flex items-center px-4 pt-4 pb-4 justify-between sticky top-0 z-10 bg-background-dark/95 backdrop-blur-sm">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10">
          <X className="w-6 h-6" />
        </button>
        <h2 className="text-lg font-bold">New Analysis</h2>
        <button className="text-sm font-semibold text-text-muted hover:text-primary">Help</button>
      </header>

      <div className="flex-1 px-5 pb-24 overflow-y-auto no-scrollbar">
        <div className="pt-2 pb-6 text-center">
          <h3 className="text-3xl font-bold leading-tight mb-3">
            Analyze your dog's<br/>
            <span className="text-primary">behavior & health</span>
          </h3>
          <p className="text-text-muted text-base px-4">
            Upload a photo or video to detect anxiety, health signals, or posture issues.
          </p>
        </div>

        {/* Main Upload Zone */}
        <div className="relative group">
          <input 
            type="file" 
            accept="image/*,video/*" 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
            onChange={handleFileUpload}
          />
          <div className="w-full aspect-[4/3] rounded-3xl border-2 border-dashed border-border-dark bg-[#1a2c20] group-hover:bg-[#1f3526] group-hover:border-primary/50 transition-all flex flex-col items-center justify-center gap-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none"></div>
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Camera className="w-8 h-8 text-primary" />
            </div>
            <div className="text-center space-y-1">
              <p className="text-lg font-bold">Tap to upload media</p>
              <p className="text-text-muted text-sm">Supports JPG, PNG, MP4 (Max 1 min)</p>
            </div>
          </div>
        </div>

        {/* Action Buttons (Native Triggers) */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          {/* Camera Button */}
          <div className="relative">
            <input 
              type="file" 
              accept="image/*" 
              capture="environment"
              id="camera-input"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
              onChange={handleFileUpload}
            />
            <label htmlFor="camera-input" className="flex flex-col items-center justify-center gap-2 p-5 rounded-2xl bg-[#1a2c20] border border-border-dark active:scale-95 transition-all hover:border-primary/30 group cursor-pointer">
              <Camera className="w-7 h-7 text-gray-300 group-hover:text-primary transition-colors" />
              <span className="font-semibold text-sm">Camera</span>
            </label>
          </div>

          {/* Gallery Button */}
          <div className="relative">
             <input 
              type="file" 
              accept="image/*" 
              id="gallery-input"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
              onChange={handleFileUpload}
            />
            <label htmlFor="gallery-input" className="flex flex-col items-center justify-center gap-2 p-5 rounded-2xl bg-[#1a2c20] border border-border-dark active:scale-95 transition-all hover:border-primary/30 group cursor-pointer">
              <Image className="w-7 h-7 text-gray-300 group-hover:text-primary transition-colors" />
              <span className="font-semibold text-sm">Gallery</span>
            </label>
          </div>
        </div>

        {/* Tips Carousel */}
        <div className="mt-8 mb-4">
          <div className="flex items-center gap-2 mb-4 px-1">
            <Lightbulb className="w-5 h-5 text-primary" />
            <span className="text-sm font-bold uppercase tracking-wider">Tips for best results</span>
          </div>
          
          <div className="flex overflow-x-auto gap-3 pb-4 -mx-5 px-5 no-scrollbar snap-x">
            {[
              { icon: Sun, color: 'text-blue-400', bg: 'bg-blue-500/20', text: 'Ensure good lighting so we can see expressions clearly.' },
              { icon: PawPrint, color: 'text-purple-400', bg: 'bg-purple-500/20', text: 'Capture the full body posture, including the tail.' },
              { icon: Video, color: 'text-orange-400', bg: 'bg-orange-500/20', text: 'Videos should be at least 5 seconds long.' },
            ].map((tip, i) => (
              <div key={i} className="min-w-[220px] snap-center p-4 rounded-xl bg-[#1a2c20] border border-border-dark flex flex-col gap-3">
                <div className={`w-9 h-9 rounded-full ${tip.bg} flex items-center justify-center`}>
                  <tip.icon className={`w-5 h-5 ${tip.color}`} />
                </div>
                <p className="text-sm text-gray-300 leading-snug">{tip.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Footer info */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-background-dark border-t border-white/5 pb-8 z-10">
         <p className="flex items-center justify-center gap-2 text-text-muted text-xs mb-3">
           <span className="w-3 h-3 rounded-full border border-current flex items-center justify-center text-[8px]">🔒</span> Media is encrypted and safe.
         </p>
         <button onClick={startAnalysis} className="w-full h-14 bg-primary hover:bg-[#0fd650] text-background-dark text-lg font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]">
           Analyze Media <ArrowRight className="w-5 h-5" />
         </button>
      </div>
    </div>
  );
};