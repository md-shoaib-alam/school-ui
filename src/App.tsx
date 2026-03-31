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
import { pages } from './data/dashboardData';

function App() {
  const [activePage, setActivePage] = useState('page-overview');
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    document.body.classList.toggle('light-mode', !isDarkMode);
  }, [isDarkMode]);

  function renderPage() {
    switch (activePage) {
      case 'page-overview': return <OverviewPage />;
      case 'page-analytics': return <AnalyticsPage />;
      case 'page-students': return <StudentsPage />;
      case 'page-gradebook': return <GradebookPage />;
      case 'page-notice': return <NoticeBoardPage />;
      case 'page-subscription': return <SubscriptionPage />;
      case 'page-profile': return <ProfilePage />;
      case 'page-settings': return <SettingsPage />;
      default: {
        const pageConfig = pages[activePage];
        return pageConfig
          ? <GenericPage title={pageConfig.title} subtitle={pageConfig.subtitle} placeholder={`${pageConfig.title} Module Content`} />
          : <GenericPage title="Page Not Found" subtitle="This page doesn't exist yet." placeholder="Coming Soon" />;
      }
    }
  }

  return (
    <>
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="flex-1 bg-bg-main rounded-3xl flex flex-col overflow-hidden border border-border relative">
        <TopHeader
          activePage={activePage}
          isDarkMode={isDarkMode}
          onToggleTheme={() => setIsDarkMode((p) => !p)}
        />
        <div className="flex-1 overflow-y-auto p-8 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-[#333] [&::-webkit-scrollbar-thumb]:rounded">
          <section className="animate-fade-in" key={activePage}>
            {renderPage()}
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
