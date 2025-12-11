import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Activity, Calendar, Radar, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';

export const WelcomeScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-dark text-white">
      {/* Hero Image Section */}
      <div className="relative w-full h-[45vh] min-h-[400px] overflow-hidden rounded-b-[2.5rem]">
        <div 
          className="absolute inset-0 bg-center bg-cover bg-no-repeat transform scale-105"
          style={{ 
            backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAtQ9wVrP7-dyslrwu3oY9N92u6i7NcMJOvPMx_cCDJ3MYt_FZwZ5MS6xJZGAXfv5ESr5rVQEBu_dFwPO_HbU4NWzxxuSlM6mK2iL8kMSGC3nlHCKZqAvyHqLR714e864E7-EoDj5tmciyCQZsa-Ilga5EgiTsWheJAFlrQHxlxtMbZuCsKJ9ntMYL5HCHn_448XTJFhtsVjoFDFk6ud0-Nti7YT_b-CKOUm3QCf_eKwYoM4571FJiiVR-Kmn2EXwygQ5DwrneCSrDe")' 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background-dark opacity-95"></div>

        {/* Scanner Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-primary/50 rounded-2xl">
            {/* Corners */}
            <div className="absolute -top-[2px] -left-[2px] w-6 h-6 border-t-4 border-l-4 border-primary rounded-tl-lg"></div>
            <div className="absolute -top-[2px] -right-[2px] w-6 h-6 border-t-4 border-r-4 border-primary rounded-tr-lg"></div>
            <div className="absolute -bottom-[2px] -left-[2px] w-6 h-6 border-b-4 border-l-4 border-primary rounded-bl-lg"></div>
            <div className="absolute -bottom-[2px] -right-[2px] w-6 h-6 border-b-4 border-r-4 border-primary rounded-br-lg"></div>
            
            {/* Scanner Line */}
            <div className="absolute left-0 w-full h-1 bg-primary/80 shadow-[0_0_15px_rgba(19,236,91,0.8)] animate-scan"></div>
            
            {/* Tag */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-background-dark/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-primary/30 flex items-center gap-2">
              <Radar className="w-4 h-4 text-primary" />
              <span className="text-primary text-xs font-bold tracking-wider uppercase">AI Analysis Active</span>
            </div>
          </div>

          {/* Floating Data Points */}
          <div className="absolute top-[32%] left-[12%] flex items-center gap-2 animate-pulse">
            <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(19,236,91,1)]"></div>
            <span className="text-xs text-white/90 font-mono bg-black/40 px-2 py-0.5 rounded">Posture: Relaxed</span>
          </div>
          <div className="absolute bottom-[35%] right-[12%] flex items-center gap-2 animate-pulse delay-700">
            <span className="text-xs text-white/90 font-mono bg-black/40 px-2 py-0.5 rounded">Stress: None</span>
            <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(19,236,91,1)]"></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center px-6 -mt-4 relative z-10">
        <h1 className="text-4xl font-bold leading-tight text-center mb-6">
          Your Dog’s <br/>
          <span className="text-primary">AI Co-Pilot</span>
        </h1>

        {/* Feature Chips */}
        <div className="flex flex-wrap justify-center gap-3 mb-8 w-full">
          {[
            { icon: Brain, label: 'Behavior' },
            { icon: Activity, label: 'Health' },
            { icon: Calendar, label: 'Plans' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-center gap-x-2 rounded-full bg-white/5 border border-white/10 px-4 py-2.5 backdrop-blur-sm">
              <item.icon className="text-primary w-5 h-5" />
              <p className="text-gray-200 text-sm font-medium">{item.label}</p>
            </div>
          ))}
        </div>

        <p className="text-gray-400 text-center mb-8 max-w-sm leading-relaxed">
          Decode your dog's needs with a single photo. Our AI analyzes posture, anxiety signals, and health markers to build a personalized plan.
        </p>

        <div className="flex-grow"></div>

        {/* Social Proof */}
        <div className="flex items-center justify-center gap-3 mb-6 opacity-90">
          <div className="flex -space-x-3">
             {[
               "https://lh3.googleusercontent.com/aida-public/AB6AXuBwbR1r8S5fjjy4IK6rYrzz4jk5m8YtQdggWhZTxBmik5_UN1cdjdCSiwQA-w6m5TJAuQ__-pYzT_h509b7ieOQQGCM34n8tLVwxZYoZ6E3C2BiYO1A-p8-k1yx8esd1xwgSnjpuzM_jDoK0PbHc7pBIIA88qXURu49am0uwDiPFbKRc3ho6RlZ8euEmQ-PCAQ7Lb1w_XKZ7ojrKGTZdI7gfaN2w7mo523P8cpnlxsTez52ThMry6ynlHLeztLu-XIKPI7K0-YYmZkX",
               "https://lh3.googleusercontent.com/aida-public/AB6AXuCAVEn1fRksPs_pqnfYF29smSB_pTYy1uT7JcogVokarP8cO_wY29cx19KuxAUNQqwWoQQebvQ07TLWXPFoSEtb8WfnqOJrb-sMBYI3Nqx8sD7GagwCQao-T7havTVj6Ao5jZTv7bDFBNGCaZ5vKq_5Ro17OuZMynfndPo2VH0wUnWbRe9ZmobwlrTbUtMjA80H3nAq7GGs-Hj8MdhoFll89zm5-DdumieLP981W-zTHajt-VxD-0vQymAukNED0ZX9PpDgVyTf59fC",
               "https://lh3.googleusercontent.com/aida-public/AB6AXuApweJP2gclB74kMOE4WMjoSJcCW0D4ClCNs8bOp0Q2pSqt3TufZsx862pUCso1PtFmvCcjgHNQFu8MyFV3KA4iRAHto7Y4gq1cH2F4Bz7nBa1a3HhLjNXjivaJv71suJUkj0nTGukUL4oqtSJZ4K6ZD7eCpHlVe2A61RnNgzW86kNAZ5lU7SYVORHqeGu4sCRJVgtQsEzZrukaWZAiECHhSFkxcq8OeRdBCM7wIX4awgAXjdaW8uK35F_RlLl-GZBQhgJYdwYMHtp7"
             ].map((url, i) => (
               <div key={i} className="w-8 h-8 rounded-full border-2 border-background-dark bg-gray-300 bg-cover" style={{ backgroundImage: `url("${url}")` }}></div>
             ))}
          </div>
          <span className="text-xs font-medium text-gray-400">Trusted by 10,000+ Dog Parents</span>
        </div>

        <div className="w-full pb-8">
          <Button fullWidth showArrow onClick={() => navigate('/login')}>
            Start Your Journey
          </Button>
        </div>
      </div>
    </div>
  );
};