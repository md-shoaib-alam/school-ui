import { pages } from '../data/dashboardData';

interface TopHeaderProps {
  activePage: string;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export default function TopHeader({ activePage, isDarkMode, onToggleTheme }: TopHeaderProps) {
  const page = pages[activePage];
  const breadcrumb = page?.breadcrumb || ['Main Menu', 'Overview'];

  return (
    <header className="top-header h-20 border-b border-border flex items-center justify-between px-8 bg-[rgba(26,26,28,0.8)] backdrop-blur-[10px] z-10 shrink-0">
      <div className="text-sm text-text-muted">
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
      <div className="flex gap-4 items-center">
        <div
          className="bg-bg-card border border-border text-text-muted w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-all duration-200 relative hover:text-white hover:border-[#555]"
          onClick={onToggleTheme}
        >
          <i className={`ph ${isDarkMode ? 'ph-moon' : 'ph-sun'}`} />
        </div>
        <div className="bg-bg-card border border-border text-text-muted w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-all duration-200 relative hover:text-white hover:border-[#555]">
          <i className="ph ph-bell" />
          <div className="absolute -top-1 -right-1 bg-danger w-2.5 h-2.5 rounded-full border-2 border-bg-main" />
        </div>
        <div className="bg-bg-card border border-border text-text-muted w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-all duration-200 relative hover:text-white hover:border-[#555]">
          <i className="ph ph-gear" />
        </div>
      </div>
    </header>
  );
}
