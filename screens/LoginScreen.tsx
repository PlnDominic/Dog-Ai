import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, ScanFace, PawPrint, LogIn } from 'lucide-react';
import { Button } from '../components/Button';

export const LoginScreen: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/setup');
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark text-white max-w-md mx-auto">
      
      {/* Header */}
      <div className="flex flex-col items-center justify-center pt-12 pb-8 px-4">
        <div className="relative mb-6">
          <div className="w-24 h-24 bg-surface-dark rounded-full flex items-center justify-center border border-border-dark shadow-[0_0_20px_rgba(19,236,91,0.15)] overflow-hidden">
             <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDXOQUQh2mchKGAzyxGmocX9pe-u1BGdRyBLh9TBgkLTjWsBR3augdbv_8wkfyZjUSELPXf6DoNwuitQtEWCrNbKQnmhhx63exzduQwOheueHrSQmMYRBEvHDsiciSBojLNUveKcV_mkOJs3ME4jGMQY6E14Q1iwUc3e_Qw3DJ1vILgM0iR0gFX4s8ZUzEIH9Nwa85Zzx3nh69RIGzMKX8J3kWdeRnKXRbLj26STX4r57uHquDssNzwhFmH4goKNRZoxOrNP1dyEHDG")'}}></div>
          </div>
          <div className="absolute -bottom-1 -right-1 bg-primary text-background-dark rounded-full p-1.5 border-4 border-background-dark">
            <PawPrint className="w-4 h-4" fill="currentColor" />
          </div>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-center">DogAI Assistant</h1>
        <p className="text-text-muted text-sm text-center mt-2 font-medium">AI-powered insights for your dog's well-being</p>
      </div>

      {/* Tabs */}
      <div className="px-6 mb-8">
        <div className="flex border-b border-border-dark">
          <button className="flex-1 pb-3 pt-2 text-center border-b-[3px] border-primary text-white font-bold text-sm">
            Log In
          </button>
          <button className="flex-1 pb-3 pt-2 text-center border-b-[3px] border-transparent text-text-muted font-bold text-sm hover:text-white transition-colors">
            Sign Up
          </button>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleLogin} className="flex-1 px-6 flex flex-col gap-5">
        <div className="space-y-2">
          <label className="text-sm font-bold">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted w-5 h-5" />
            <input 
              type="email" 
              placeholder="you@example.com"
              className="w-full h-12 bg-surface-dark border border-border-dark rounded-xl pl-10 pr-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-gray-600"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted w-5 h-5" />
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full h-12 bg-surface-dark border border-border-dark rounded-xl pl-10 pr-10 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-gray-600"
            />
            <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-white">
              <Eye className="w-5 h-5" />
            </button>
          </div>
          <div className="flex justify-end">
            <button type="button" className="text-xs font-medium text-text-muted hover:text-primary transition-colors">
              Forgot Password?
            </button>
          </div>
        </div>

        <Button type="submit" fullWidth className="mt-2 group">
          <span className="flex items-center gap-2">
            Log In <LogIn className="w-5 h-5" />
          </span>
        </Button>

        <div className="flex justify-center py-2">
          <button type="button" className="flex items-center gap-2 text-primary hover:text-[#0fd650] transition-colors">
            <ScanFace className="w-6 h-6" />
            <span className="text-xs font-bold uppercase tracking-wide">Login with Face ID</span>
          </button>
        </div>

        {/* Divider */}
        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-border-dark"></div>
          <span className="flex-shrink-0 mx-4 text-text-muted text-xs font-bold uppercase tracking-wider">Or continue with</span>
          <div className="flex-grow border-t border-border-dark"></div>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button type="button" className="flex items-center justify-center gap-3 h-12 rounded-xl bg-surface-dark border border-border-dark hover:bg-white/5 transition-colors">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3Cjxf5Y8gKOr83IlcVwNBY0wQtUoU76zgQMrGmO_WuwPQy8yzUOKxN2AOuahLc4crcBTkFkptEWsubLE8pgD-XPPbTaGadbwdtXZw5SVqS5SSgxTvRpzd1PcO8zViIWmMc0k36VJ8wH5aGTThvzK3VNolj2J-zJ13Y0Nx0YwyfqMcSxRSiA0SBbSHm0ebF26f-EZGgwnocC8J_KIDAOnJFq-prpZVY4qn_VpW0_t2ctHd3--QLHSrBLTZn9SX0SAkGMKARqkdKuYv" alt="Apple" className="w-5 h-5 invert" />
            <span className="text-sm font-bold">Apple</span>
          </button>
          <button type="button" className="flex items-center justify-center gap-3 h-12 rounded-xl bg-surface-dark border border-border-dark hover:bg-white/5 transition-colors">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBbGsKU3gMFif0rZg-46VIYO_GfUmtcT6Vh50HsHWVHhN7ejDULkEUXqKp_iGTbhNHVdYaMYXwRJgncYQFNVk1AEPtIfpPDAOEiYxZ0TgsyDSciJ944_DSn7rcOQg1t_gxadmCI_AZ9pGUItaWCINOzySR0uEHUbWyfXzbnj1szoZh_8KZcGWA4HquulsZgbKiriKGUZnKcBKmkq-rkIXr_tuUn_1ARejfCkA8SYTiJsV1gHTC3evQKJ7amtxjG1fspiNaDqOXaLlL" alt="Google" className="w-5 h-5" />
            <span className="text-sm font-bold">Google</span>
          </button>
        </div>
      </form>

      <div className="p-6 text-center">
         <p className="text-xs text-text-muted">By continuing, you agree to our <a href="#" className="underline hover:text-primary">Terms</a> and <a href="#" className="underline hover:text-primary">Privacy Policy</a>.</p>
      </div>
    </div>
  );
};