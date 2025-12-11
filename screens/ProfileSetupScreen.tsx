import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, Plus, ChevronDown, CheckCircle, Dog } from 'lucide-react';
import { Button } from '../components/Button';

export const ProfileSetupScreen: React.FC = () => {
  const navigate = useNavigate();
  const [energyLevel, setEnergyLevel] = useState('Medium');
  const [gender, setGender] = useState('Male');
  const [neutered, setNeutered] = useState(true);

  return (
    <div className="flex flex-col min-h-screen bg-background-dark text-white max-w-md mx-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background-dark/95 backdrop-blur-sm p-4 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-white/10">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex flex-col items-center">
          <h2 className="text-lg font-bold">New Profile</h2>
          <div className="flex gap-1 mt-1">
            <div className="w-8 h-1 bg-primary rounded-full"></div>
            <div className="w-2 h-1 bg-surface-dark rounded-full"></div>
            <div className="w-2 h-1 bg-surface-dark rounded-full"></div>
          </div>
        </div>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 px-5 pb-24 overflow-y-auto no-scrollbar">
        {/* Photo Upload */}
        <div className="flex flex-col items-center py-6 gap-6">
          <div className="relative group cursor-pointer">
            <div className="w-32 h-32 rounded-full border-4 border-surface-dark overflow-hidden shadow-[0_0_20px_rgba(19,236,91,0.15)] bg-surface-dark">
              <div 
                className="w-full h-full bg-cover bg-center transition-opacity hover:opacity-80"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBl3X2-B0ILwNf39XL9OPFwe5rdV_a7MNtfRtpnnIZY4f-WqHjm54wXta5LegfWbfltkAwaz4fnuBvhwKyBD-eFA0blOlRHFpMOXwPCmackIz0sptqziPibZpFUoVjO7LZaXysu04gRUiJgYXn-1ww-wKDSgT9MYOgTa3iKJZ9ikdaBZ8DLJ9wAv2L1aHPdpN_fL23oei_6O7cLbi-GLxglKnbvAXTIxxs1mrHtQTvcGwkVAiwGfy3N-wxT5cEEvQxzxHgejPzcafmE")' }}
              ></div>
            </div>
            <div className="absolute bottom-0 right-0 bg-primary text-background-dark p-2 rounded-full border-4 border-background-dark shadow-lg">
              <Plus className="w-5 h-5 stroke-[3]" />
            </div>
          </div>
          
          <div className="text-center w-full">
            <h3 className="text-xl font-bold mb-3">Upload Photo</h3>
            <div className="bg-surface-dark/50 border border-border-dark/50 p-3 rounded-xl flex items-start gap-3 text-left">
              <Dog className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <p className="text-xs text-text-muted leading-relaxed">
                A clear face photo helps our AI detect early health signals and mood indicators!
              </p>
            </div>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-5">
          <h3 className="text-xl font-bold border-b border-border-dark/50 pb-2">Details</h3>
          
          <div className="space-y-2">
            <label className="text-sm font-medium ml-1">Dog's Name</label>
            <input 
              type="text" 
              placeholder="e.g. Buddy"
              className="w-full h-14 bg-surface-dark border border-border-dark rounded-xl px-4 text-white placeholder:text-text-muted/60 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium ml-1">Breed</label>
            <div className="relative">
              <select className="w-full h-14 bg-surface-dark border border-border-dark rounded-xl px-4 text-white appearance-none focus:border-primary focus:ring-1 focus:ring-primary outline-none">
                <option>Search breed...</option>
                <option>Golden Retriever</option>
                <option>Labrador</option>
                <option>Poodle</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted w-5 h-5 pointer-events-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium ml-1">Age</label>
              <div className="relative">
                <input 
                  type="number" 
                  placeholder="0"
                  className="w-full h-14 bg-surface-dark border border-border-dark rounded-xl px-4 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted text-sm">years</span>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium ml-1">Gender</label>
              <div className="flex bg-surface-dark rounded-xl border border-border-dark p-1 h-14">
                <button 
                  onClick={() => setGender('Male')}
                  className={`flex-1 rounded-lg text-sm font-medium transition-all ${gender === 'Male' ? 'bg-primary text-background-dark shadow-sm' : 'text-text-muted hover:text-white'}`}
                >
                  Male
                </button>
                <button 
                  onClick={() => setGender('Female')}
                  className={`flex-1 rounded-lg text-sm font-medium transition-all ${gender === 'Female' ? 'bg-primary text-background-dark shadow-sm' : 'text-text-muted hover:text-white'}`}
                >
                  Female
                </button>
              </div>
            </div>
          </div>

          <div className="h-px bg-border-dark/50 w-full my-4"></div>

          <h3 className="text-xl font-bold">Quick Health Check</h3>
          
          <div className="space-y-3">
            <label className="text-sm font-medium ml-1">Typical Energy Level</label>
            <div className="flex gap-2">
              {['Low', 'Medium', 'High'].map((level) => (
                <button
                  key={level}
                  onClick={() => setEnergyLevel(level)}
                  className={`flex-1 h-12 rounded-xl border text-sm font-medium transition-all flex items-center justify-center
                    ${energyLevel === level 
                      ? 'bg-primary/20 border-primary text-primary' 
                      : 'bg-surface-dark border-border-dark text-text-muted hover:bg-surface-dark/80'}`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-surface-dark rounded-xl border border-border-dark">
            <div className="flex flex-col gap-0.5">
              <span className="text-base font-medium">Neutered / Spayed?</span>
              <span className="text-xs text-text-muted">Helps us adjust diet plans</span>
            </div>
            <button 
              onClick={() => setNeutered(!neutered)}
              className={`w-12 h-7 rounded-full transition-colors relative ${neutered ? 'bg-primary' : 'bg-border-dark'}`}
            >
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${neutered ? 'left-6' : 'left-1'}`}></div>
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-dark via-background-dark to-transparent max-w-md mx-auto z-20">
        <Button fullWidth showArrow onClick={() => navigate('/upload')}>
          Meet Buddy & Start Analysis
        </Button>
      </div>
    </div>
  );
};