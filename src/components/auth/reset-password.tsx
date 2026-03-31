import React, { useState } from 'react';
import { ArrowLeft, Mail, RefreshCw, CheckCircle2 } from 'lucide-react';

// --- TYPE DEFINITIONS ---

interface ResetPasswordPageProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  heroImageSrc?: string;
  onResetPassword?: (email: string) => void;
  onBackToSignIn?: () => void;
}

import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

// --- TYPE DEFINITIONS ---

interface ResetPasswordPageProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  heroImageSrc?: string;
  onResetPassword?: (email: string) => void;
  onBackToSignIn?: () => void;
}

// --- MAIN COMPONENT ---

export const ResetPasswordPage: React.FC<ResetPasswordPageProps> = ({
  title = <span className="font-light text-foreground tracking-tighter">Reset Password</span>,
  description = "Enter your email address and we'll send you instructions to reset your password.",
  heroImageSrc = "https://images.unsplash.com/photo-1642615835477-d303d7dc9ee9?w=2160&q=80",
  onResetPassword,
  onBackToSignIn,
}) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onResetPassword?.(email);
    setIsSubmitted(true);
  };

  return (
    <div className="h-[100dvh] flex flex-col md:flex-row font-inter w-full overflow-hidden bg-background text-foreground">
      {/* Left column: hero image */}
      {heroImageSrc && (
        <section className="hidden md:block flex-1 relative p-10">
          <div className="animate-slide-right animate-delay-300 absolute inset-10 rounded-[2.5rem] bg-cover bg-center border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.3)]" style={{ backgroundImage: `url(${heroImageSrc})` }}>
            <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/10 to-transparent rounded-[2.5rem]" />
          </div>
        </section>
      )}

      {/* Right column: reset form */}
      <section className="flex-1 flex items-center justify-center p-8 overflow-y-auto h-full">
        <div className="w-full max-w-md">
          <div className="flex flex-col gap-8">
            <Button 
              variant="ghost"
              onClick={onBackToSignIn}
              className="gap-2 text-muted-foreground hover:text-foreground w-fit group px-0"
              leftIcon={<ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />}
            >
              Back to Sign In
            </Button>

            {!isSubmitted ? (
              <>
                <div className="space-y-4">
                  <h1 className="animate-element animate-delay-100 text-4xl md:text-5xl font-semibold leading-tight">{title}</h1>
                  <p className="animate-element animate-delay-200 text-muted-foreground">{description}</p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="animate-element animate-delay-300">
                    <Input 
                      type="email" 
                      label="Email Address"
                      placeholder="Enter your email address" 
                      leftIcon={<Mail className="w-5 h-5" />}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required 
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg"
                    className="w-full animate-element animate-delay-400"
                    leftIcon={<RefreshCw className="w-5 h-5" />}
                  >
                    Send Reset Link
                  </Button>
                </form>
              </>
            ) : (
              <div className="animate-element space-y-6 text-center py-8">
                <div className="flex justify-center">
                  <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                  </div>
                </div>
                <div className="space-y-3">
                  <h2 className="text-3xl font-semibold">Check your email</h2>
                  <p className="text-muted-foreground">
                    We've sent a password reset link to <span className="text-foreground font-medium">{email}</span>.
                  </p>
                </div>
                <Button 
                  variant="ghost"
                  onClick={() => setIsSubmitted(false)}
                  className="text-violet-400 hover:underline px-0"
                >
                  Didn't receive the email? Try again
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
