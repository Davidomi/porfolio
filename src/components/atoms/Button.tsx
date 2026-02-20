import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'default' | 'icon';
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'outline', size = 'default', ...props }, ref) => {
    const variants = {
      primary: 'bg-accent text-background border-transparent hover:bg-opacity-90',
      outline: 'bg-transparent text-primary border-line hover:translate-y-[-1px] active:translate-y-0',
      ghost: 'bg-transparent text-muted border-none hover:text-primary hover:bg-soft',
    };

    const sizes = {
      default: 'px-3.5 py-2.5 text-[13px]',
      icon: 'p-2',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-full transition-all border',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
