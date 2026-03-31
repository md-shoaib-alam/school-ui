import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import OverviewPage from './pages/OverviewPage';
import AnalyticsPage from './pages/AnalyticsPage';
import StudentsPage from './pages/StudentsPage';
import GradebookPage from './pages/GradebookPage';
import NoticeBoardPage from './pages/NoticeBoardPage';
import SubscriptionPage from './pages/SubscriptionPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import GenericPage from './pages/GenericPage';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import { pages, currentUser as defaultAdmin } from './data/dashboardData';
import { SignInPage } from './components/ui/sign-in';
import type { UserRole } from './components/ui/sign-in';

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
  };

  if (!user) {
    return (
      <SignInPage 
        onSignIn={handleSignIn}
        heroImageSrc="https://images.unsplash.com/photo-1523050853063-bd42da23c4a1?q=80&w=2070&auto=format&fit=crop"
        testimonials={[
          {
            avatarSrc: "https://i.pravatar.cc/150?img=32",
            name: "Dr. James Wilson",
            handle: "@jwilson_edu",
            text: "This dashboard has streamlined our entire grading process. Simply revolutionary!"
          },
          {
            avatarSrc: "https://i.pravatar.cc/150?img=44",
            name: "Sarah Jenkins",
            handle: "@sjenkins_teach",
            text: "The student management features are top-notch. Highly recommended for any large institution."
          }
        ]}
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
      case 'page-overview': return <OverviewPage />;
      case 'page-analytics': return <AnalyticsPage />;
      case 'page-students': return <StudentsPage />;
      case 'page-gradebook': return <GradebookPage />;
      case 'page-notice': return <NoticeBoardPage />;
      case 'page-subscription': return <SubscriptionPage />;
      case 'page-profile': return <ProfilePage />;
      case 'page-settings': return <SettingsPage />;
      default: {
        const pageConfig = pages[currentRequestedPage];
        return pageConfig
          ? <GenericPage title={pageConfig.title} subtitle={pageConfig.subtitle} placeholder={`${pageConfig.title} Module Content`} />
          : <GenericPage title="Page Not Found" subtitle="This page doesn't exist yet." placeholder="Coming Soon" />;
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
