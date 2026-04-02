import { pages } from '../data/dashboardData';
import { gooeyToast } from 'goey-toast';

interface TopHeaderProps {
  activePage: string;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  user?: {
    name: string;
    role: string;
  } | null;
  onLogout?: () => void;
  onOpenSidebar: () => void;
}

export default function TopHeader({ activePage, isDarkMode, onToggleTheme, user, onLogout, onOpenSidebar }: TopHeaderProps) {
  const page = pages[activePage];
  const breadcrumb = page?.breadcrumb || (activePage === 'page-dashboard' ? ['Main Menu', 'My Dashboard'] : ['Main Menu', 'Overview']);

  return (
    <header className="top-header h-20 border-b border-border flex items-center justify-between px-6 lg:px-8 bg-[rgba(26,26,28,0.8)] backdrop-blur-[10px] z-10 shrink-0">
      <div className="flex items-center gap-4">
        {/* Mobile Toggle */}
        <div 
          className="lg:hidden text-text-muted cursor-pointer p-2 hover:text-white transition-colors"
          onClick={onOpenSidebar}
        >
          <i className="ph-bold ph-list text-2xl" />
        </div>
        
        <div className="text-sm text-text-muted hidden sm:block">
          {breadcrumb.map((crumb, i) => {
            const isLast = i === breadcrumb.length - 1;
            return (
              <span key={i}>
                {i > 0 && <span className="mx-2 text-[#444]">/</span>}
                {isLast ? <strong className="text-text-main font-medium">{crumb}</strong> : crumb}
              </span>
            );
          })}
        </div>
      </div>
      <div className="flex gap-4 items-center">
        {/* User Greeting (Desktop) */}
        {user && (
          <div className="hidden md:flex flex-col items-end mr-4 whitespace-nowrap">
            <span className="text-[10px] text-text-muted uppercase tracking-[0.1em] font-bold">{user.role}</span>
            <span className="text-sm text-text-main font-semibold">Hello, {user.name.split(' ')[0]}</span>
          </div>
        )}

        <div className="flex items-center gap-3">
          <div 
            className="bg-bg-card border border-border text-text-muted w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-all duration-200 relative hover:text-white hover:border-[#555]"
            onClick={() => {
              onToggleTheme();
              gooeyToast.success(`Theme Changed`);
            }}
            title="Toggle Theme"
          >
            <i className={`ph ${isDarkMode ? 'ph-moon' : 'ph-sun'} text-lg`} />
          </div>
          
          <div 
            className="bg-bg-card border border-border text-text-muted w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-all duration-200 relative hover:text-white hover:border-[#555]"
            onClick={() => gooeyToast.info('New Alert')}
          >
            <i className="ph ph-bell text-lg" />
            <div className="absolute top-2.5 right-2.5 bg-danger w-2 h-2 rounded-full border-2 border-bg-main shadow-[0_0_8px_rgba(239,71,111,0.5)]" />
          </div>

          <div 
            className="bg-bg-card border border-border text-text-muted w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-all duration-200 relative hover:text-danger hover:border-danger/50"
            onClick={() => {
              onLogout?.();
              gooeyToast.success('Session Ended');
            }}
            title="Logout"
          >
            <i className="ph ph-sign-out text-lg" />
          </div>
        </div>
      </div>
    </header>
  );
}
