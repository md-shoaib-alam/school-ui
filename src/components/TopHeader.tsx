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
    <header className="top-header">
      <div className="breadcrumbs">
        {breadcrumb.map((crumb, i) => {
          const isLast = i === breadcrumb.length - 1;
          return (
            <span key={i}>
              {i > 0 && <span className="separator">/</span>}
              {isLast ? <strong>{crumb}</strong> : crumb}
            </span>
          );
        })}
      </div>
      <div className="header-actions">
        <div className="icon-btn" onClick={onToggleTheme}>
          <i className={`ph ${isDarkMode ? 'ph-moon' : 'ph-sun'}`} />
        </div>
        <div className="icon-btn">
          <i className="ph ph-bell" />
          <div className="badge" />
        </div>
        <div className="icon-btn">
          <i className="ph ph-gear" />
        </div>
      </div>
    </header>
  );
}
