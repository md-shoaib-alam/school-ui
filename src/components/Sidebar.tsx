import { useState, useEffect, useRef } from 'react';
import {
  navigationSections,
  profileDropdownItems,
  currentUser,
} from '../data/dashboardData';
import type { NavItem, SubMenuItem } from '../data/dashboardData';

interface SidebarProps {
  activePage: string;
  onNavigate: (pageId: string) => void;
  userRole?: 'admin' | 'teacher' | 'student';
}

export default function Sidebar({ activePage, onNavigate, userRole = 'admin' }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>('dashboard');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [hoveredNavId, setHoveredNavId] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const profileBtnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        profileBtnRef.current &&
        !profileBtnRef.current.contains(e.target as Node)
      ) {
        setShowProfileDropdown(false);
      }
    }
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  function handleMenuClick(item: NavItem) {
    if (item.subItems) {
      if (collapsed) setCollapsed(false);
      setOpenMenuId((prev) => (prev === item.id ? null : item.id));
    } else if (item.targetPage) {
      onNavigate(item.targetPage);
    }
  }

  function handleSubItemClick(sub: SubMenuItem, e: React.MouseEvent) {
    e.stopPropagation();
    onNavigate(sub.targetPage);
  }

  function handleDropdownItemClick(targetPage: string) {
    onNavigate(targetPage);
    setShowProfileDropdown(false);
  }

  function isNavItemActive(item: NavItem): boolean {
    if (item.targetPage === activePage) return true;
    return item.subItems?.some((sub) => sub.targetPage === activePage) ?? false;
  }

  // Perspective mapping for different roles
  const perspectives = {
    admin: { section: 'Administration', community: 'Communications', home: 'Overview' },
    teacher: { section: 'Teaching Console', community: 'Communications', home: 'Faculty Hub' },
    student: { section: 'My Learning', community: 'Community Hub', home: 'My Dashboard' }
  };

  const p = perspectives[userRole];

  // Filter sections and items based on role NO SIMPLIFICATION
  const filteredSections = navigationSections.map((section) => {
    // Determine new title based on role perspective
    const title = section.title === 'Administration' ? p.section : 
                 section.title === 'Communications' ? p.community : section.title;

    return {
      ...section,
      title,
      items: section.items.filter((item) => {
        if (userRole === 'admin') return true;
        // Limit sections for non-admins
        return ['dashboard', 'academics', 'notice', 'messages'].includes(item.id);
      }).map(item => {
        // Further filter subitems if necessary for specific roles
        if (userRole === 'student' && item.id === 'academics') {
          return {
            ...item,
            subItems: item.subItems?.filter(s => ['page-curriculum', 'page-timetable', 'page-gradebook'].includes(s.targetPage))
          };
        }
        if (userRole === 'teacher' && item.id === 'academics') {
          return {
            ...item,
            subItems: item.subItems?.filter(s => ['page-timetable', 'page-exams', 'page-gradebook'].includes(s.targetPage))
          };
        }
        return item;
      })
    };
  }).filter(s => s.items.length > 0);

  // Filter profile menu items based on role
  const filteredProfileItems = profileDropdownItems.filter(item => {
    if (userRole === 'admin') return true;
    // Non-admins only see profile settings
    return item.targetPage === 'page-profile';
  });

  const c = collapsed; // shorthand

  return (
    <aside
      className={`bg-bg-sidebar rounded-3xl flex flex-col py-6 px-4 relative shadow-[0_10px_30px_rgba(0,0,0,0.5)] shrink-0 z-50 transition-[width] duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${c ? 'w-[88px]' : 'w-[280px]'}`}
      id="sidebar"
    >
      {/* Toggle */}
      <div
        className="bg-bg-hover border border-border text-text-muted w-7 h-7 rounded-full flex items-center justify-center cursor-pointer absolute -right-3.5 top-[34px] text-sm transition-all duration-200 z-[100] hover:bg-[#444] hover:text-white"
        onClick={() => setCollapsed(!collapsed)}
      >
        <i className={`ph-bold ph-caret-left transition-transform duration-300 ${c ? 'rotate-180' : ''}`} />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8 px-2">
        <div className="text-text-main text-2xl flex items-center gap-3 font-bold tracking-tight">
          <i className="ph-fill ph-graduation-cap text-accent text-[32px] drop-shadow-[0_0_8px_var(--color-accent-glow)]" />
          {!c && <span>EduAdmin</span>}
        </div>
      </div>

      {/* Search */}
      <div className="mb-6 px-1">
        <div className={`bg-bg-sidebar border rounded-xl flex items-center gap-3 transition-all duration-200 ${c ? 'p-3 justify-center border-transparent bg-transparent' : 'py-2.5 px-3.5 border-border hover:border-[#555] focus-within:border-[#555]'}`}>
          <i className="ph ph-magnifying-glass text-lg" />
          {!c && (
            <>
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent border-none text-text-main outline-none w-full text-sm placeholder:text-text-muted"
              />
              <div className="bg-bg-card py-1 px-1.5 rounded-md text-[11px] flex gap-1 text-text-muted">
                <i className="ph ph-command" /> S
              </div>
            </>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:w-0">
        {/* Role Specific Home Link */}
        {userRole !== 'admin' && (
          <div className="mb-6">
            <div
              className={`flex items-center rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer hover:bg-white/[0.03] ${activePage === 'page-dashboard' ? 'bg-bg-card text-text-main' : 'text-text-muted'
                } ${c ? 'justify-center p-3.5' : 'gap-3.5 py-3 px-4'}`}
              onClick={() => onNavigate('page-dashboard')}
            >
              <i className="ph ph-house text-xl" />
              {!c && <span>{p.home}</span>}
            </div>
          </div>
        )}

        {filteredSections.map((section) => (
          <div className="mb-6 shrink-0" key={section.title}>
            <div className={`text-[10px] uppercase tracking-wider text-[#666] mb-3 flex items-center ${c ? 'justify-center text-[9px] px-0' : 'justify-between px-4'}`}>
              <span>{section.title}</span>
            </div>
            <ul className="list-none">
              {section.items.map((item) => {
                const hasSubmenu = !!item.subItems;
                const isOpen = openMenuId === item.id;
                const isActive = isNavItemActive(item);
                const isHovered = hoveredNavId === item.id;

                return (
                  <li
                    key={item.id}
                    className="relative mb-1 rounded-xl"
                    onMouseEnter={() => c && hasSubmenu && setHoveredNavId(item.id)}
                    onMouseLeave={() => c && setHoveredNavId(null)}
                  >
                    <div
                      className={`flex items-center rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer active:scale-[0.98] active:bg-white/5 hover:text-text-main hover:bg-white/[0.03] ${c ? 'justify-center p-3.5' : 'gap-3.5 py-3 px-4 justify-between'
                        } ${isActive ? 'bg-bg-card text-text-main' : 'text-text-muted'}`}
                      onClick={() => handleMenuClick(item)}
                    >
                      <div className={`flex items-center ${c ? 'gap-0' : 'gap-3.5'}`}>
                        <i className={`ph ${item.icon} text-xl`} />
                        {!c && <span>{item.label}</span>}
                      </div>
                      {hasSubmenu && !c && (
                        <i className={`ph-bold ph-caret-down text-xs transition-transform duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${isOpen ? 'rotate-180' : ''}`} />
                      )}
                    </div>

                    {/* Submenu — Expanded mode: accordion | Collapsed mode: floating popup */}
                    {hasSubmenu && !c && (
                      <div
                        className="grid relative transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                        style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                      >
                        <ul className={`overflow-hidden pl-9 list-none relative ${isOpen ? 'mt-1.5 mb-0.5' : ''} before:content-[''] before:absolute before:left-[25px] before:-top-4 before:bottom-4 before:border-l before:border-border before:opacity-80`}>
                          {item.subItems!.map((sub) => (
                            <li className="relative mb-0.5" key={sub.targetPage}>
                              <a
                                className={`block relative py-2.5 px-3 no-underline text-[13.5px] rounded-[10px] transition-colors duration-200 cursor-pointer active:scale-[0.98] before:content-[''] before:absolute before:-left-[11px] before:-top-2 before:h-7 before:w-4 before:border-l before:border-b before:border-border before:rounded-bl-lg before:opacity-50 hover:text-white hover:bg-white/[0.02] ${sub.targetPage === activePage
                                    ? 'bg-white/5 text-text-main border border-border'
                                    : 'text-text-muted'
                                  }`}
                                onClick={(e) => handleSubItemClick(sub, e)}
                              >
                                <span className="relative z-[1]">{sub.label}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Collapsed floating submenu */}
                    {hasSubmenu && c && isHovered && (
                      <div className="absolute left-[calc(100%+8px)] top-0 bg-bg-sidebar border border-border rounded-2xl p-2 min-w-[200px] shadow-[0_10px_40px_var(--color-shadow)] z-[100] animate-slide-in after:content-[''] after:absolute after:-left-[15px] after:top-0 after:w-[15px] after:h-full after:bg-transparent">
                        <ul className="list-none flex flex-col gap-0.5">
                          {item.subItems!.map((sub) => (
                            <li key={sub.targetPage}>
                              <a
                                className={`block py-2.5 px-4 no-underline text-[13.5px] rounded-[10px] transition-colors duration-200 cursor-pointer hover:text-white hover:bg-white/[0.02] ${sub.targetPage === activePage
                                    ? 'bg-white/5 text-text-main border border-border'
                                    : 'text-text-muted'
                                  }`}
                                onClick={(e) => handleSubItemClick(sub, e)}
                              >
                                {sub.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer / User Profile */}
      <div className="mt-auto relative">
        {/* Profile Dropdown */}
        <div
          ref={dropdownRef}
          className={`absolute left-0 bg-bg-sidebar border border-border rounded-2xl p-2 shadow-[0_-10px_30px_rgba(0,0,0,0.5)] flex-col gap-1 z-[100] animate-slide-up ${showProfileDropdown ? 'flex' : 'hidden'
            } ${c ? 'w-[200px] left-full bottom-0 ml-3' : 'w-full bottom-[calc(100%+8px)]'}`}
          onClick={(e) => e.stopPropagation()}
        >
          {filteredProfileItems.map((item) => (
            <div
              className="flex items-center gap-3 py-2.5 px-3 text-text-muted no-underline text-[13px] rounded-[10px] transition-all duration-200 cursor-pointer hover:text-text-main hover:bg-bg-hover"
              key={item.targetPage}
              onClick={() => handleDropdownItemClick(item.targetPage)}
            >
              <i className={`ph ${item.icon} text-lg`} />
              <span>{item.label}</span>
            </div>
          ))}
          <div className="h-px bg-border my-1" />
          <div className="flex items-center gap-3 py-2.5 px-3 text-danger no-underline text-[13px] rounded-[10px] transition-all duration-200 cursor-pointer hover:bg-bg-hover">
            <i className="ph ph-sign-out text-lg" />
            <span>Sign Out</span>
          </div>
        </div>

        {/* Profile Button */}
        <div
          className={`bg-transparent border border-transparent rounded-2xl flex items-center gap-3 cursor-pointer transition-all duration-200 hover:bg-bg-card hover:border-border ${c ? 'justify-center py-2.5 px-0' : 'p-2.5'}`}
          ref={profileBtnRef}
          onClick={(e) => {
            e.stopPropagation();
            setShowProfileDropdown(!showProfileDropdown);
          }}
        >
          <div className="relative">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-11 h-11 rounded-[14px] object-cover bg-white border-2 border-border transition-transform duration-200"
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-success border-2 border-bg-sidebar" />
          </div>
          {!c && (
            <>
              <div className="flex-1 flex flex-col gap-0.5">
                <span className="text-white text-sm font-semibold truncate">{userRole === 'admin' ? currentUser.name : userRole.charAt(0).toUpperCase() + userRole.slice(1) + ' User'}</span>
                <span className="text-text-muted text-[11px] uppercase tracking-wide">{userRole}</span>
              </div>
              <i className="ph-bold ph-dots-three-vertical text-[#666] ml-auto" />
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
