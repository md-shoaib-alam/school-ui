import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';

// Auth
import { SignInPage } from './components/auth/sign-in';
import { ResetPasswordPage } from './components/auth/reset-password';
import type { UserRole } from './components/auth/sign-in';

// Admin Pages
import Overview from './pages/admin/Overview';
import Analytics from './pages/admin/Analytics';
import Students from './pages/admin/Students';
import Gradebook from './pages/admin/Gradebook';
import Notices from './pages/admin/Notices';
import Subscription from './pages/admin/Subscription';

// Shared Pages
import Profile from './pages/shared/Profile';
import Settings from './pages/shared/Settings';
import Generic from './pages/shared/Generic';

// Role Dashboards
import StudentDashboard from './pages/student/Dashboard';
import TeacherDashboard from './pages/teacher/Dashboard';

import { pages, currentUser as defaultAdmin } from './data/dashboardData';

interface User {
  email: string;
  role: UserRole;
  name: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activePage, setActivePage] = useState('page-overview');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isEmptyState, setIsEmptyState] = useState(false);
  const [authView, setAuthView] = useState<'signin' | 'reset'>('signin');

  useEffect(() => {
    document.body.classList.toggle('light-mode', !isDarkMode);
  }, [isDarkMode]);

  const handleSignIn = (data: { email: string; role: UserRole }) => {
    // Mock login logic
    const mockUser: User = {
      email: data.email,
      role: data.role,
      name: data.role === 'admin' ? defaultAdmin.name : data.role.charAt(0).toUpperCase() + data.role.slice(1) + ' User'
    };
    setUser(mockUser);
    
    // Set default page based on role
    if (data.role === 'student' || data.role === 'teacher') {
      setActivePage('page-dashboard');
    } else {
      setActivePage('page-overview');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setActivePage('page-overview');
    setAuthView('signin');
  };

  if (!user) {
    return authView === 'signin' ? (
      <SignInPage 
        onSignIn={handleSignIn}
        onResetPassword={() => setAuthView('reset')}
        heroImageSrc="https://images.unsplash.com/photo-1642615835477-d303d7dc9ee9?w=2160&q=80"
      />
    ) : (
      <ResetPasswordPage 
        onBackToSignIn={() => setAuthView('signin')}
      />
    );
  }

  function renderPage() {
    // If it's a student/teacher, treat 'page-overview' as 'page-dashboard'
    const currentRequestedPage = (activePage === 'page-overview' && user?.role !== 'admin') 
      ? 'page-dashboard' 
      : activePage;

    // Check for empty data state if specifically on dashboard
    if (currentRequestedPage === 'page-dashboard') {
      if (user?.role === 'student') {
        return <StudentDashboard isEmpty={isEmptyState} />;
      }
      if (user?.role === 'teacher') {
        return <TeacherDashboard isEmpty={isEmptyState} />;
      }
    }

    switch (currentRequestedPage) {
      case 'page-overview': return <Overview />;
      case 'page-analytics': return <Analytics />;
      case 'page-students': return <Students />;
      case 'page-gradebook': return <Gradebook />;
      case 'page-notice': return <Notices />;
      case 'page-subscription': return <Subscription />;
      case 'page-profile': return <Profile />;
      case 'page-settings': return <Settings />;
      default: {
        const pageConfig = pages[currentRequestedPage];
        if (pageConfig) {
          return (
            <Generic 
              title={pageConfig.title} 
              subtitle={pageConfig.subtitle} 
              placeholder={`${pageConfig.title} Module Content`} 
            />
          );
        }
        return (
          <Generic 
            title="Page Not Found" 
            subtitle="This page doesn't exist yet." 
            placeholder="Coming Soon" 
          />
        );
      }
    }
  }

  return (
    <>
      <Sidebar 
        activePage={activePage} 
        onNavigate={setActivePage} 
        userRole={user.role} 
      />
      <main className="flex-1 bg-bg-main rounded-3xl flex flex-col overflow-hidden border border-border relative">
        <TopHeader
          activePage={activePage}
          isDarkMode={isDarkMode}
          onToggleTheme={() => setIsDarkMode((p) => !p)}
          user={user}
          onLogout={handleLogout}
        />
        <div className="flex-1 overflow-y-auto p-8 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-[#333] [&::-webkit-scrollbar-thumb]:rounded relative">
          
          {/* Toggle for Mocking Empty Data State (For demonstration) */}
          <div className="absolute top-4 right-8 z-10 flex items-center gap-2 bg-card/50 backdrop-blur p-2 rounded-lg border border-border">
             <span className="text-xs text-muted-foreground">Mock Empty Data</span>
             <input 
                type="checkbox" 
                checked={isEmptyState} 
                onChange={(e) => setIsEmptyState(e.target.checked)} 
                className="w-4 h-4 cursor-pointer"
             />
          </div>

          <section className="animate-fade-in" key={activePage + isEmptyState}>
            {renderPage()}
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
