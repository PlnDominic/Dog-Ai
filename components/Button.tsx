import React from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
  showArrow?: boolean;
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  fullWidth = false,
  showArrow = false,
  isLoading = false,
  className = '',
  ...props
}) => {
  const baseStyles = "relative inline-flex items-center justify-center rounded-xl font-bold transition-all active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-primary hover:bg-[#0fd650] text-background-dark shadow-[0_0_20px_rgba(19,236,91,0.3)]",
    secondary: "bg-surface-dark text-white border border-border-dark hover:bg-white/5",
    outline: "bg-transparent border border-border-dark text-white hover:border-primary/50",
    ghost: "bg-transparent text-text-muted hover:text-white"
  };

  const sizes = "h-14 px-6 text-base";

  return (
    <button 
      className={`
        ${baseStyles} 
        ${variants[variant]} 
        ${sizes} 
        ${fullWidth ? 'w-full' : ''} 
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-5 h-5 animate-spin mr-2" />
      ) : null}
      <span className="truncate">{children}</span>
      {showArrow && !isLoading && (
        <ArrowRight className="ml-2 w-5 h-5" />
      )}
    </button>
  );
};