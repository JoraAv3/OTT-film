import React from 'react';
import { cn } from '@/shared/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'outline' | 'filled' | 'accent';
  size?: 'xs' | 'sm';
  className?: string;
}

export const Badge = ({ children, variant = 'outline', size = 'sm', className }: BadgeProps) => {
  const variants = {
    outline: 'border border-gray-500 text-gray-300',
    filled: 'bg-white/20 text-white border-transparent',
    accent: 'bg-accent text-white border-transparent',
  };

  const sizes = {
    xs: 'px-1 py-0 text-[10px]',
    sm: 'px-1.5 py-0.5 text-xs',
  };

  return (
    <span className={cn(
      "inline-flex items-center justify-center rounded font-bold uppercase tracking-wider",
      variants[variant],
      sizes[size],
      className
    )}>
      {children}
    </span>
  );
};
