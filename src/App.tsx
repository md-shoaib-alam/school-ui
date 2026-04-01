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
import Finance from './pages/admin/Finance';
import AdminTeachers from './pages/admin/Teachers';
import AdminParents from './pages/admin/Parents';
import AdminStaff from './pages/admin/Staff';
import AdminClasses from './pages/admin/Classes';
import AdminSections from './pages/admin/Sections';
import AdminSubjects from './pages/admin/Subjects';
import AdminTimetable from './pages/admin/Timetable';

// Shared Pages
import Profile from './pages/shared/Profile';
import Settings from './pages/shared/Settings';
import Generic from './pages/shared/Generic';

// Role Dashboards
import StudentDashboard from './pages/student/Dashboard';
import TeacherDashboard from './pages/teacher/Dashboard';

// Teacher Specific Pages
import TeacherCurriculum from './pages/teacher/Curriculum';
import TeacherTimetable from './pages/teacher/Timetable';
import TeacherExams from './pages/teacher/Exams';
import TeacherGradebook from './pages/teacher/Gradebook';
import TeacherAssignments from './pages/teacher/Assignments';
import TeacherHomework from './pages/teacher/Homework';
import TeacherStudents from './pages/teacher/Students';
import TeacherNotices from './pages/teacher/Notices';
import TeacherProfile from './pages/teacher/Profile';
import TeacherMyClasses from './pages/teacher/MyClasses';
import TeacherAttendance from './pages/teacher/Attendance';
import TeacherMarks from './pages/teacher/MarksEntry';
import TeacherLeaveRequest from './pages/teacher/LeaveRequest';

// Student Specific Pages
import StudentCurriculum from './pages/student/Curriculum';
import StudentTimetable from './pages/student/Timetable';
import StudentExams from './pages/student/Exams';
import StudentGradebook from './pages/student/Gradebook';

import { pages } from './data/dashboardData';
import { adminUser as defaultAdmin } from './data/adminData';

interface User {
  email: string;
  role: UserRole;
  name: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activePage, setActivePage] = useState('page-overview');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [authView, setAuthView] = useState<'signin' | 'reset'>('signin');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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
        return <StudentDashboard />;
      }
      if (user?.role === 'teacher') {
        return <TeacherDashboard />;
      }
    }

    switch (currentRequestedPage) {
      case 'page-overview': return <Overview />;
      case 'page-analytics': return <Analytics />;
      case 'page-students': {
        if (user?.role === 'teacher') return <TeacherStudents />;
        return <Students />;
      }
      case 'page-gradebook': {
        if (user?.role === 'teacher') return <TeacherGradebook />;
        if (user?.role === 'student') return <StudentGradebook />;
        return <Gradebook />;
      }
      case 'page-curriculum': {
        if (user?.role === 'teacher') return <TeacherCurriculum />;
        if (user?.role === 'student') return <StudentCurriculum />;
        return <Generic title="Curriculum" subtitle="Institutional View" placeholder="Curriculum Placeholder" />;
      }
      case 'page-timetable': {
        if (user?.role === 'teacher') return <TeacherTimetable />;
        if (user?.role === 'student') return <StudentTimetable />;
        return <Generic title="Timetable" subtitle="Institutional View" placeholder="Timetable Placeholder" />;
      }
      case 'page-exams': {
        if (user?.role === 'teacher') return <TeacherExams />;
        if (user?.role === 'student') return <StudentExams />;
        return <Generic title="Exams" subtitle="Institutional View" placeholder="Exams Placeholder" />;
      }
      case 'page-homework': {
        if (user?.role === 'teacher') return <TeacherHomework />;
        return <Generic title="Homework" subtitle="Coursework Hub" placeholder="Homework Module Content" />;
      }
      case 'page-assignments': {
        if (user?.role === 'teacher') return <TeacherAssignments />;
        return <Generic title="Assignments" subtitle="Coursework Hub" placeholder="Assignments Module Content" />;
      }
      case 'page-finance': return <Finance />;
      case 'page-teachers': return <AdminTeachers />;
      case 'page-parents': return <AdminParents />;
      case 'page-staff': return <AdminStaff />;
      case 'page-admin-classes': return <AdminClasses />;
      case 'page-admin-sections': return <AdminSections />;
      case 'page-admin-subjects': return <AdminSubjects />;
      case 'page-admin-timetable': return <AdminTimetable />;
      case 'page-notice': {
        if (user?.role === 'teacher') return <TeacherNotices />;
        return <Notices />;
      }
      case 'page-subscription': return <Subscription />;
      case 'page-profile': {
        if (user?.role === 'teacher') return <TeacherProfile />;
        return <Profile />;
      }
      case 'page-my-classes': return <TeacherMyClasses />;
      case 'page-attendance':
      case 'page-attendance-take': return <TeacherAttendance />;
      case 'page-marks':
      case 'page-marks-enter': return <TeacherMarks />;
      case 'page-leave-request':
      case 'page-leave-apply': return <TeacherLeaveRequest />;
      case 'page-homework-list': return <TeacherHomework />;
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
    <div className="flex h-screen w-full bg-bg-outer overflow-hidden p-0 lg:px-0.5 lg:pt-1 lg:pb-8 gap-0 lg:gap-2 font-sans text-text-main antialiased selection:bg-accent/30">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        user={user}
        isMobileOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <main className="flex-1 min-w-0 bg-bg-main lg:rounded-3xl flex flex-col overflow-hidden lg:border border-border relative">
        <TopHeader
          activePage={activePage}
          isDarkMode={isDarkMode}
          onToggleTheme={() => setIsDarkMode((p) => !p)}
          user={user}
          onLogout={handleLogout}
          onOpenSidebar={() => setIsSidebarOpen(true)}
        />
        <div className="flex-1 overflow-y-auto p-4 lg:px-5 lg:pt-4 lg:pb-4 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-[#333] [&::-webkit-scrollbar-thumb]:rounded relative">
          <section className="animate-fade-in" key={activePage}>
            {renderPage()}
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
