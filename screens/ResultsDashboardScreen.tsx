import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Video, CheckCircle, Brain, Target, Activity, Scan, LayoutDashboard, PawPrint, ArrowRight, Zap } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, Cell } from 'recharts';
import { MOCK_CHART_DATA } from '../constants';

export const ResultsDashboardScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col min-h-screen w-full bg-background-dark text-white max-w-md mx-auto pb-20">
      {/* Header */}
      <div className="flex items-center px-4 pt-6 pb-2 sticky top-0 bg-background-dark/95 backdrop-blur-md z-20">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-white/10">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="flex-1 text-center font-bold text-lg pr-10">Analysis Results</h2>
      </div>

      <div className="flex-1 px-5 pt-4 flex flex-col gap-6 overflow-y-auto no-scrollbar">
        
        {/* Score Ring */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-48 h-48 flex items-center justify-center">
             <svg className="w-full h-full transform -rotate-90">
               <circle className="text-[#1a3825]" strokeWidth="12" stroke="currentColor" fill="transparent" r="88" cx="96" cy="96" />
               <circle 
                 className="text-primary transition-all duration-1000 ease-out" 
                 strokeWidth="12" 
                 strokeDasharray={552.9}
                 strokeDashoffset={66} // approx 88%
                 strokeLinecap="round" 
                 stroke="currentColor" 
                 fill="transparent" 
                 r="88" 
                 cx="96" 
                 cy="96" 
               />
             </svg>
             <div className="absolute flex flex-col items-center">
               <span className="text-5xl font-extrabold tracking-tight">88</span>
               <span className="text-sm font-medium text-text-muted mt-1">Wellness Score</span>
             </div>
          </div>
          <div className="text-center mt-2">
            <h1 className="text-2xl font-bold">Rex is doing great!</h1>
            <p className="text-sm text-text-muted mt-1">Analyzed today at 2:30 PM</p>
          </div>
        </div>

        {/* Video Preview */}
        <div className="w-full relative rounded-2xl overflow-hidden aspect-video shadow-lg group border border-white/5">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBpL9TT0A6L5l17kwWci5x1vQ5JYDrXG-4lBWlNgRUlwBmWICv8bdHgMcRmkUspPyQZCXJwa9709BJT_XKmvAMek-648M1yzI8ktLfQ_JFJxw2sCnh6hE26_NC4rB2w0cC0Sjd2E9geZGbiG_wcgk_mn4lqGEa6leIAPxXY0Uw1x5M3sipqkATqRv_PkgX8Tk2LMp0YcpZss6jeIr_H0LuLqbRco_OqDTNjFsfcb-FE-WIYsZtLqJ6hy2YI9wPwwqgydC77UNMHESVY")' }}
          ></div>
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-all">
            <button className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/50 text-white pl-1 hover:scale-110 transition-transform">
              <Play className="w-6 h-6 fill-white" />
            </button>
          </div>
          <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/60 backdrop-blur-sm rounded text-xs font-bold font-mono">0:15</div>
          <div className="absolute top-3 left-3 px-2.5 py-1 bg-primary text-background-dark rounded-md text-xs font-bold flex items-center gap-1.5 shadow-lg">
            <Video className="w-3 h-3" /> Source
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-card p-4 rounded-2xl flex flex-col gap-3 border border-white/5">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-orange-500/20 text-orange-400">
                <Brain className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-sm">Stress Level</h3>
            </div>
            <div className="mt-auto">
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs text-text-muted">Low</span>
                <span className="font-bold text-xl">12%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[12%] rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="bg-surface-card p-4 rounded-2xl flex flex-col gap-3 border border-white/5">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-red-500/20 text-red-400">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-sm">Aggression</h3>
            </div>
            <div className="mt-auto">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="font-bold text-xl">None</span>
              </div>
              <p className="text-xs text-text-muted">Safe interaction</p>
            </div>
          </div>

          <div className="col-span-2 bg-surface-card p-4 rounded-2xl flex items-center justify-between gap-4 border border-white/5">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400">
                  <Activity className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-sm">Posture Health</h3>
              </div>
              <p className="text-xs text-text-muted mt-1 pl-1">Hips aligned perfectly during movement.</p>
            </div>
            <div className="flex items-center gap-2 bg-primary/20 px-3 py-1.5 rounded-lg border border-primary/20">
              <CheckCircle className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold text-primary">Good</span>
            </div>
          </div>
        </div>

        {/* Weekly Trend Chart */}
        <div className="bg-surface-card p-5 rounded-2xl border border-white/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold">Weekly Mood Trend</h3>
            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">+4% vs last week</span>
          </div>
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_CHART_DATA}>
                <Bar dataKey="mood" radius={[4, 4, 0, 0]}>
                  {MOCK_CHART_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === MOCK_CHART_DATA.length - 1 ? '#13ec5b' : '#374151'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between mt-2 px-1 text-xs text-gray-500 font-medium">
             {MOCK_CHART_DATA.map((d) => <span key={d.day}>{d.day}</span>)}
          </div>
        </div>

        {/* Recommendation */}
        <div className="bg-gradient-to-br from-surface-card to-black p-0.5 rounded-2xl relative overflow-hidden mb-6 shadow-xl">
          <div className="bg-surface-card rounded-[14px] p-5 relative z-10">
            <div className="flex items-start gap-4">
               <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                 <Zap className="w-5 h-5 text-primary" />
               </div>
               <div className="flex-1">
                 <h4 className="font-bold text-sm mb-1">AI Recommendation</h4>
                 <p className="text-gray-400 text-xs leading-relaxed mb-4">
                   Based on high energy levels detected, Rex would benefit from more mental stimulation today.
                 </p>
                 <button onClick={() => navigate('/plan')} className="w-full bg-primary hover:bg-[#0fd650] text-background-dark font-bold text-sm py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
                   View Training Plan <ArrowRight className="w-4 h-4" />
                 </button>
               </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full -mr-10 -mt-10 pointer-events-none"></div>
        </div>
      </div>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full bg-background-dark/80 backdrop-blur-xl border-t border-white/5 pb-6 pt-2 px-6 z-30 max-w-md mx-auto right-0">
        <div className="flex justify-around items-center">
          <button className="flex flex-col items-center gap-1 p-2 text-gray-400 hover:text-white transition-colors">
            <Scan className="w-6 h-6" />
            <span className="text-[10px] font-medium">Scan</span>
          </button>
          <button className="flex flex-col items-center gap-1 p-2 text-primary">
            <LayoutDashboard className="w-6 h-6" />
            <span className="text-[10px] font-medium">Results</span>
          </button>
          <button className="flex flex-col items-center gap-1 p-2 text-gray-400 hover:text-white transition-colors">
            <PawPrint className="w-6 h-6" />
            <span className="text-[10px] font-medium">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
};