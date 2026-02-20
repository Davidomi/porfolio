import React from 'react';
import { cn } from '../../lib/utils';

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'small' | 'mono';
}

export const Typography: React.FC<TypographyProps> = ({ 
  children, 
  className, 
  as: Component = 'p',
  variant = 'body',
  ...props 
}) => {
  const variants = {
    h1: 'text-[44px] leading-[1.05] tracking-[-0.6px] font-bold',
    h2: 'text-[22px] tracking-[-0.2px] font-bold',
    h3: 'text-[16px] font-bold',
    body: 'text-[15px] leading-[1.6] text-muted',
    small: 'text-[13px] leading-[1.6] text-muted',
    mono: 'font-mono tabular-nums',
  };

  return (
    <Component
      className={cn(variants[variant], className)}
      {...props}
    >
      {children}
    </Component>
  );
};
