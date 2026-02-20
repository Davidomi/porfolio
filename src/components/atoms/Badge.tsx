import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'pill' | 'chip';
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  className, 
  variant = 'pill', 
  ...props 
}) => {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 px-3 py-2 rounded-full text-[13px] border transition-all',
        variant === 'pill' ? 'bg-soft border-line text-muted' : 'bg-transparent border-line text-muted',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
