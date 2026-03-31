import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  isBlurred?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  padding = 'md',
  isBlurred = true,
  className = '',
  ...props
}) => {
  const paddingStyles = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  return (
    <div
      className={`
        bg-card/40 dark:bg-zinc-900/40 border border-white/10 rounded-3xl 
        ${isBlurred ? 'backdrop-blur-xl' : ''} 
        ${paddingStyles[padding]} 
        shadow-xl shadow-black/10 
        transition-all duration-300 hover:border-white/20 hover:shadow-2xl 
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};
