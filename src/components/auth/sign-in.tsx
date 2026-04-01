import React, { useState } from 'react';
import { Eye, EyeOff, ShieldCheck, GraduationCap, UserCircle, Mail, Lock } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

// --- HELPER COMPONENTS (ICONS) ---

const GoogleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s12-5.373 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-2.641-.21-5.236-.611-7.743z" />
        <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
        <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
        <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.022 35.026 44 30.038 44 24c0-2.641-.21-5.236-.611-7.743z" />
    </svg>
);


// --- TYPE DEFINITIONS ---

export type UserRole = 'admin' | 'teacher' | 'student' | 'super-admin';

interface SignInPageProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  heroImageSrc?: string;
  onSignIn?: (data: { email: string; role: UserRole }) => void;
  onGoogleSignIn?: () => void;
  onResetPassword?: () => void;
  onCreateAccount?: () => void;
}

// --- MAIN COMPONENT ---

export const SignInPage: React.FC<SignInPageProps> = ({
  title = <span className="font-light text-foreground tracking-tighter">Welcome</span>,
  description = "Access your account and continue your journey with us",
  heroImageSrc,
  onSignIn,
  onGoogleSignIn,
  onResetPassword,
  onCreateAccount,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    onSignIn?.({ email, role: selectedRole });
  };

  return (
    <div className="h-[100dvh] flex flex-col md:flex-row font-inter w-full overflow-hidden bg-background text-foreground">
      {/* Left column: hero image */}
      {heroImageSrc && (
        <section className="hidden md:block flex-1 relative p-10">
          <div className="animate-slide-right animate-delay-300 absolute inset-10 rounded-[2.5rem] bg-cover bg-center border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.3)]" style={{ backgroundImage: `url(${heroImageSrc})` }}></div>
        </section>
      )}

      {/* Right column: sign-in form */}
      <section className="flex-1 flex items-center justify-center p-8 overflow-y-auto h-full">
        <div className="w-full max-w-md text-left">
          <div className="flex flex-col gap-6">
            <h1 className="animate-element animate-delay-100 text-4xl md:text-5xl font-semibold leading-tight">{title}</h1>
            <p className="animate-element animate-delay-200 text-muted-foreground">{description}</p>

            {/* Role Selection Buttons (Horizontal Scroll on Mobile) */}
            <div className="animate-element animate-delay-250 flex sm:grid sm:grid-cols-3 gap-3 p-1 rounded-2xl bg-foreground/5 border border-border overflow-x-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
              <Button 
                variant={selectedRole === 'admin' ? 'primary' : 'ghost'}
                onClick={() => setSelectedRole('admin')}
                className="py-3 px-8 sm:px-4 shrink-0 sm:shrink"
                leftIcon={<ShieldCheck className="w-4 h-4" />}
              >
                Admin
              </Button>
              <Button 
                variant={selectedRole === 'teacher' ? 'primary' : 'ghost'}
                onClick={() => setSelectedRole('teacher')}
                className="py-3 px-8 sm:px-4 shrink-0 sm:shrink"
                leftIcon={<UserCircle className="w-4 h-4" />}
              >
                Teacher
              </Button>
              <Button 
                variant={selectedRole === 'student' ? 'primary' : 'ghost'}
                onClick={() => setSelectedRole('student')}
                className="py-3 px-8 sm:px-4 shrink-0 sm:shrink"
                leftIcon={<GraduationCap className="w-4 h-4" />}
              >
                Student
              </Button>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="animate-element animate-delay-300">
                <Input 
                  name="email"
                  type="email"
                  label="Email Address"
                  placeholder={`Enter your ${selectedRole} email address`}
                  leftIcon={<Mail className="w-4 h-4" />}
                  required
                />
              </div>

              <div className="animate-element animate-delay-400">
                <Input 
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  label="Password"
                  placeholder="Enter your password"
                  leftIcon={<Lock className="w-4 h-4" />}
                  rightIcon={
                    <button type="button" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  }
                  required
                />
              </div>

              <div className="animate-element animate-delay-500 flex items-center justify-between text-sm">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" name="rememberMe" className="custom-checkbox" />
                  <span className="text-foreground/90 font-medium">Keep me signed in</span>
                </label>
                <a href="#" onClick={(e) => { e.preventDefault(); onResetPassword?.(); }} className="hover:underline text-violet-400 font-medium transition-colors">Reset password</a>
              </div>

              <Button 
                type="submit" 
                size="lg"
                className="w-full animate-element animate-delay-600"
              >
                Sign In as {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}
              </Button>
            </form>

            <div className="animate-element animate-delay-700 relative flex items-center justify-center">
              <span className="w-full border-t border-border"></span>
              <span className="px-4 text-sm text-muted-foreground bg-background absolute">Or continue with</span>
            </div>

            <button type="button" onClick={onGoogleSignIn} className="animate-element animate-delay-800 w-full flex items-center justify-center gap-3 border border-border rounded-2xl py-4 hover:bg-secondary transition-colors">
                <GoogleIcon />
                Continue with Google
            </button>

            <p className="animate-element animate-delay-900 text-center text-sm text-muted-foreground">
              New to our platform? <a href="#" onClick={(e) => { e.preventDefault(); onCreateAccount?.(); }} className="text-violet-400 hover:underline transition-colors">Create Account</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
