import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  wrapperClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, leftIcon, rightIcon, wrapperClassName = '', className = '', ...props }, ref) => {
    return (
      <div className={`space-y-2 flex flex-col w-full ${wrapperClassName}`}>
        {label && (
          <label className="text-sm font-medium text-muted-foreground ml-1">
            {label}
          </label>
        )}
        <div className="relative group rounded-2xl border border-border bg-foreground/5 backdrop-blur-sm transition-all duration-300 focus-within:border-primary/50 focus-within:bg-primary/5">
          {leftIcon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center text-muted-foreground group-focus-within:text-primary transition-colors">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={`w-full bg-transparent text-sm p-4 ${leftIcon ? 'pl-12' : ''} ${rightIcon ? 'pr-12' : ''} rounded-2xl focus:outline-none placeholder:text-muted-foreground/60 transition-all ${className}`}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center text-muted-foreground group-focus-within:text-primary transition-colors">
              {rightIcon}
            </div>
          )}
        </div>
        {error && (
          <p className="text-xs text-destructive mt-1 ml-1 animate-slide-up">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
