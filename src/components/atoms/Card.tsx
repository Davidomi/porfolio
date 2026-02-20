import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className, 
  padding = true,
  ...props 
}) => {
  return (
    <div
      className={cn(
        'border border-line bg-gradient-to-b from-[rgba(255,255,255,0.05)] to-[rgba(255,255,255,0.02)] rounded-custom shadow-custom overflow-hidden',
        padding && 'p-[22px]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
