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

  function handleToggleTheme() {
    setIsDarkMode((prev) => !prev);
  }

  function renderPage() {
    switch (activePage) {
      case 'page-overview':
        return <OverviewPage />;
      case 'page-analytics':
        return <AnalyticsPage />;
      case 'page-students':
        return <StudentsPage />;
      case 'page-gradebook':
        return <GradebookPage />;
      case 'page-notice':
        return <NoticeBoardPage />;
      case 'page-subscription':
        return <SubscriptionPage />;
      case 'page-profile':
        return <ProfilePage />;
      case 'page-settings':
        return <SettingsPage />;
      default: {
        // For pages without a dedicated component, use GenericPage
        const pageConfig = pages[activePage];
        if (pageConfig) {
          return (
            <GenericPage
              title={pageConfig.title}
              subtitle={pageConfig.subtitle}
              placeholder={`${pageConfig.title} Module Content`}
            />
          );
        }
        return (
          <GenericPage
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
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="main-wrapper">
        <TopHeader
          activePage={activePage}
          isDarkMode={isDarkMode}
          onToggleTheme={handleToggleTheme}
        />
        <div className="content-scroll">
          <section className="page-section active" key={activePage}>
            {renderPage()}
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
