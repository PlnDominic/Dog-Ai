import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Settings, Sparkles, Check, Lightbulb, Utensils, Moon, Brush, Edit3, Footprints } from 'lucide-react';
import { INITIAL_TASKS } from '../constants';

export const WeeklyPlanScreen: React.FC = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progress = (completedCount / tasks.length) * 100;

  return (
    <div className="flex flex-col min-h-screen w-full bg-background-dark text-white max-w-md mx-auto pb-24">
      {/* App Bar */}
      <div className="sticky top-0 z-30 bg-background-dark/95 backdrop-blur-md p-4 border-b border-white/5">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-white/10">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="text-lg font-bold tracking-tight">Rover's Week 4 Plan</h2>
          <button className="p-2 -mr-2 rounded-full hover:bg-white/10">
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Date Strip */}
      <div className="w-full overflow-x-auto no-scrollbar py-4 pl-4 bg-background-dark">
        <div className="flex gap-3 pr-4">
          <button className="flex flex-col items-center justify-center min-w-[64px] h-[84px] rounded-2xl bg-primary shadow-[0_0_15px_rgba(19,236,91,0.3)] transition-transform hover:scale-105 active:scale-95 text-background-dark">
            <span className="text-xs font-bold uppercase tracking-wider mb-1">Wed</span>
            <span className="text-2xl font-bold">16</span>
            <div className="w-1.5 h-1.5 rounded-full bg-background-dark mt-1"></div>
          </button>
          {[
            { d: 'Thu', n: '17' },
            { d: 'Fri', n: '18' },
            { d: 'Sat', n: '19' },
            { d: 'Sun', n: '20' }
          ].map((day) => (
            <button key={day.d} className="flex flex-col items-center justify-center min-w-[64px] h-[84px] rounded-2xl bg-surface-dark border border-white/5 text-gray-400 hover:bg-white/5 transition-colors">
              <span className="text-xs font-medium uppercase tracking-wider mb-1">{day.d}</span>
              <span className="text-xl font-bold text-white">{day.n}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 flex flex-col gap-6 mt-2">
        {/* AI Insight */}
        <div className="relative overflow-hidden rounded-2xl bg-surface-dark shadow-lg group">
          <div className="absolute inset-0">
             <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9CkWs_8QMxyktKthNZvJcpp320RFnQCHNdyh4YsOGqe4yjAIW5Lnh6Xu4rjOHmsz8Ro6FgVi0VOuAxthsu-9vneyp6uoFlnqdqPAvcXVurOai8Jdeue4iODFeEQ7KiUd9AmUnNTsBz1CakJtycSm6K_X_6vX1KQtLsVlBx0clHB958ULuET6eiagt4j-uk7eif-UEC_fymR9ZF4ZX09v8Q96rmmCwt9zpqOfjxci8gk_Xtc7HK1fCuHiTEl490XUjE4pmepDC3ySQ" alt="bg" className="w-full h-full object-cover opacity-60 mix-blend-overlay" />
             <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent"></div>
          </div>
          <div className="relative z-10 p-5 flex flex-col gap-4">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-primary text-xs font-bold uppercase tracking-wider">AI Analysis</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold leading-tight mb-2">Focus: Anxiety Reduction</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Based on yesterday's tail-tuck signals, we've adjusted today's plan to prioritize confidence-building exercises.
              </p>
            </div>
            <button className="mt-1 w-full h-11 bg-primary hover:bg-[#0fd650] text-background-dark text-sm font-bold rounded-xl transition-colors">
              Read Full Analysis
            </button>
          </div>
        </div>

        {/* Progress */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-end">
            <h3 className="text-lg font-bold">Today's Progress</h3>
            <span className="text-primary font-bold text-sm">{completedCount}/{tasks.length} Completed</span>
          </div>
          <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(19,236,91,0.5)]" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Task Lists */}
        {['morning', 'afternoon', 'evening'].map((period) => (
          <div key={period}>
            <div className="flex items-center gap-2 mb-3 mt-2">
              {period === 'morning' && <span className="text-gray-500">☀️</span>}
              {period === 'afternoon' && <span className="text-gray-500">🌤️</span>}
              {period === 'evening' && <span className="text-gray-500">🌙</span>}
              <h4 className="text-gray-500 uppercase text-xs font-bold tracking-wider">{period} Routine</h4>
            </div>
            
            <div className="flex flex-col gap-3">
              {tasks.filter(t => t.type === period).map((task) => (
                <div 
                  key={task.id} 
                  onClick={() => toggleTask(task.id)}
                  className={`
                    relative group flex items-center p-4 rounded-xl shadow-sm border transition-all cursor-pointer
                    ${task.completed ? 'bg-surface-dark border-white/5 opacity-60' : 'bg-surface-dark border-primary/30'}
                  `}
                >
                  {/* Glow for active tasks */}
                  {!task.completed && (
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-green-600 rounded-xl blur opacity-10 group-hover:opacity-20 transition duration-200"></div>
                  )}

                  <div className={`relative z-10 w-12 h-12 rounded-full flex shrink-0 items-center justify-center mr-4 
                    ${task.completed ? 'bg-primary/10 text-primary' : 'bg-primary text-background-dark'}`}>
                    {task.icon === 'footprints' && <Footprints className="w-5 h-5" />}
                    {task.icon === 'utensils' && <Utensils className="w-5 h-5" />}
                    {task.icon === 'baseball' && <span className="material-symbols-outlined text-xl">sports_baseball</span>}
                    {task.icon === 'bed' && <Moon className="w-5 h-5" />}
                    {task.icon === 'brush' && <Brush className="w-5 h-5" />}
                  </div>

                  <div className="relative z-10 flex-1">
                    <h5 className={`font-bold text-base ${task.completed ? 'line-through text-gray-400' : 'text-white'}`}>{task.title}</h5>
                    <p className="text-text-muted text-sm">{task.description}</p>
                    {task.notes && (
                       <div className="flex items-center gap-1.5 mt-1.5">
                         <Lightbulb className="w-3 h-3 text-primary" />
                         <span className="text-primary text-xs font-medium">{task.notes}</span>
                       </div>
                    )}
                  </div>

                  <div className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all
                    ${task.completed ? 'bg-primary border-primary' : 'border-gray-500 group-hover:border-primary'}`}>
                    {task.completed && <Check className="w-4 h-4 text-background-dark stroke-[4]" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Action */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-background-dark via-background-dark to-transparent z-40 pointer-events-none flex justify-center pb-8 max-w-md mx-auto right-0">
         <button className="pointer-events-auto shadow-lg shadow-primary/20 flex items-center justify-center rounded-full h-12 px-6 bg-surface-dark border border-white/10 text-white gap-2 text-sm font-bold transition hover:bg-white/5 active:scale-95 hover:border-primary/50">
           <Edit3 className="w-4 h-4 text-primary" /> Adjust Schedule
         </button>
      </div>
    </div>
  );
};