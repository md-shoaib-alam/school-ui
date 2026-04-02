import { useState, useEffect, useRef } from 'react';
import {
  navigationSections,
  teacherNavigationSections,
  studentNavigationSections,
  superAdminNavigationSections,
  profileDropdownItems,
} from '../data/dashboardData';
import { adminUser as currentUser } from '../data/adminData';
import type { NavItem, SubMenuItem } from '../data/types';

interface SidebarProps {
  activePage: string;
  onNavigate: (pageId: string) => void;
  user: {
    name: string;
    avatar?: string;
    role: string;
  };
  isMobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ activePage, onNavigate, user, isMobileOpen, onClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(
    user.role === 'teacher' ? 'teacher-dashboard' :
      user.role === 'student' ? 'student-dashboard' :
        user.role === 'super-admin' ? 'super-admin-dashboard' :
          'admin-dashboard'
  );
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [hoveredNavId, setHoveredNavId] = useState<string | null>(null);
  const [hoveredItemTop, setHoveredItemTop] = useState(0);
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
      if (window.innerWidth < 1024) onClose();
    }
  }

  function handleSubItemClick(sub: SubMenuItem, e: React.MouseEvent) {
    e.stopPropagation();
    onNavigate(sub.targetPage);
    if (window.innerWidth < 1024) onClose();
  }

  function handleDropdownItemClick(targetPage: string) {
    onNavigate(targetPage);
    setShowProfileDropdown(false);
    if (window.innerWidth < 1024) onClose();
  }

  function isNavItemActive(item: NavItem): boolean {
    if (item.targetPage === activePage) return true;
    return item.subItems?.some((sub) => sub.targetPage === activePage) ?? false;
  }

  const c = collapsed; // shorthand

  const sourceSections =
    user.role === 'teacher' ? teacherNavigationSections :
      user.role === 'student' ? studentNavigationSections :
        user.role === 'super-admin' ? superAdminNavigationSections :
          navigationSections;

  const filteredSections = sourceSections.filter(section =>
    !section.allowedRoles || section.allowedRoles.includes(user.role)
  ).map(section => ({
    ...section,
    items: section.items
      .filter(item => !item.allowedRoles || item.allowedRoles.includes(user.role))
      .map(item => ({
        ...item,
        subItems: item.subItems?.filter(sub => !sub.allowedRoles || sub.allowedRoles.includes(user.role))
      }))
  })).filter(section => section.items.length > 0);

  const filteredProfileItems = profileDropdownItems.filter(item =>
    !item.allowedRoles || item.allowedRoles.includes(user.role)
  );

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-[4px] z-[999] lg:hidden animate-fade-in"
          onClick={onClose}
        />
      )}

      <aside
        className={`bg-bg-sidebar lg:rounded-3xl lg:border lg:border-border flex flex-col py-6 px-4 fixed lg:relative inset-y-0 left-0 shrink-0 z-[1000] transition-all duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${c ? 'w-[88px]' : 'w-[280px]'} ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        id="sidebar"
      >
        {/* Toggle */}
        <div
          className="hidden lg:flex bg-bg-hover border border-border text-text-muted w-7 h-7 rounded-full items-center justify-center cursor-pointer absolute -right-3.5 top-[34px] text-sm transition-all duration-200 z-[100] hover:bg-[#444] hover:text-white"
          onClick={() => setCollapsed(!collapsed)}
        >
          <i className={`ph-bold ph-caret-left transition-transform duration-300 ${c ? 'rotate-180' : ''}`} />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-8 px-2">
          <div className="text-text-main text-2xl flex items-center gap-3 font-normal tracking-tight">
            <i className="ph-fill ph-graduation-cap text-accent text-[32px] drop-shadow-[0_0_8px_var(--color-accent-glow)]" />
            {((!c) || isMobileOpen) && <span>EduAdmin</span>}
          </div>
          <div className="lg:hidden text-text-muted cursor-pointer hover:text-white transition-colors" onClick={onClose}>
            <i className="ph-bold ph-x text-xl" />
          </div>
        </div>

        {/* Search */}
        <div className="mb-6 px-1 shrink-0">
          <div className={`bg-bg-sidebar border rounded-xl flex items-center gap-3 transition-all duration-200 ${c ? 'p-3 justify-center border-transparent bg-transparent' : 'py-2.5 px-3.5 border-border hover:border-[#555] focus-within:border-[#555]'}`}>
            <i className="ph ph-magnifying-glass text-lg text-text-muted" />
            {!c && (
              <>
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent border-none text-text-main outline-none w-full text-sm placeholder:text-text-muted"
                />
                <div className="bg-bg-card py-1 px-1.5 rounded-md text-[11px] flex gap-1 text-text-muted shrink-0">
                  <i className="ph ph-command" /> S
                </div>
              </>
            )}
          </div>
        </div>

        {/* Navigation — Scrollable */}
        <div className={`flex-1 pr-2 mb-4 overflow-y-auto scroll-smooth ${c ? 'overflow-x-visible [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden' : 'overflow-x-hidden [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-white/10 [&::-webkit-scrollbar-thumb]:rounded-full'}`}>
          {filteredSections.map((section) => (
            <div className="mb-6 shrink-0" key={section.title}>
              <div className={`text-[10px] uppercase tracking-wider text-[#666] mb-3 flex items-center ${c ? 'justify-center px-0' : 'justify-between px-4'}`}>
                <span className={`transition-all duration-300 ${c ? 'text-[8px] whitespace-nowrap' : ''}`}>
                  {section.title}
                </span>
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
                      onMouseEnter={(e) => {
                        if (c) {
                          const rect = e.currentTarget.getBoundingClientRect();
                          setHoveredItemTop(rect.top);
                          setHoveredNavId(item.id);
                        }
                      }}
                      onMouseLeave={() => c && setHoveredNavId(null)}
                    >
                      <div
                        className={`flex items-center rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer active:scale-[0.98] active:bg-bg-hover hover:text-text-main hover:bg-bg-hover ${c ? 'justify-center p-3.5' : 'gap-3.5 py-3 px-4 justify-between'
                          } ${isActive ? 'bg-bg-card text-text-main shadow-sm' : 'text-text-muted'}`}
                        onClick={() => handleMenuClick(item)}
                      >
                        <div className={`flex items-center ${c ? 'gap-0' : 'gap-3.5'}`}>
                          <i className={`ph ${item.icon} text-[20px]`} />
                          {!c && <span>{item.label}</span>}
                        </div>
                        {hasSubmenu && !c && (
                          <i className={`ph-bold ph-caret-down text-xs transition-transform duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${isOpen ? 'rotate-180' : ''}`} />
                        )}
                      </div>

                      {/* Submenu — Expanded mode: accordion */}
                      {hasSubmenu && !c && (
                        <div
                          className="grid relative transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                          style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                        >
                          <ul className={`overflow-hidden pl-9 list-none relative ${isOpen ? 'mt-1.5 mb-0.5' : ''} before:content-[''] before:absolute before:left-[25px] before:-top-4 before:bottom-4 before:border-l before:border-border before:opacity-80`}>
                            {item.subItems!.map((sub) => (
                              <li className="relative mb-0.5" key={sub.targetPage}>
                                <a
                                  className={`flex items-center gap-2.5 relative py-2.5 px-3 no-underline text-[13.5px] rounded-[10px] transition-colors duration-200 cursor-pointer active:scale-[0.98] before:content-[''] before:absolute before:-left-[11px] before:-top-2 before:h-7 before:w-4 before:border-l before:border-b before:border-border before:rounded-bl-lg before:opacity-50 hover:text-text-main hover:bg-bg-hover ${sub.targetPage === activePage
                                    ? 'bg-bg-card text-text-main border border-border shadow-sm'
                                    : 'text-text-muted'
                                    }`}
                                  onClick={(e) => handleSubItemClick(sub, e)}
                                >
                                  {sub.icon && <i className={`ph ${sub.icon} text-base opacity-70`} />}
                                  <span className="relative z-[1]">{sub.label}</span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Collapsed floating submenu — INSIDE the <li> so hover stays connected */}
                      {hasSubmenu && c && isHovered && (
                        <div
                          className="fixed bg-bg-sidebar border border-border rounded-2xl p-2 min-w-[200px] shadow-[0_10px_40px_rgba(0,0,0,0.5)] z-[5000] animate-slide-in after:content-[''] after:absolute after:-left-[20px] after:top-0 after:w-[20px] after:h-full after:bg-transparent"
                          style={{ top: `${hoveredItemTop - 14}px`, left: '78px' }}
                        >
                          <ul className="list-none flex flex-col gap-0.5">
                            {item.subItems!.map((sub) => (
                              <li key={sub.targetPage}>
                                <a
                                  className={`block py-2.5 px-4 no-underline text-[13.5px] rounded-[10px] transition-colors duration-200 cursor-pointer hover:text-text-main hover:bg-bg-hover ${sub.targetPage === activePage
                                    ? 'bg-bg-card text-text-main border border-border shadow-sm'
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

                      {/* Collapsed tooltip for items without submenu */}
                      {!hasSubmenu && c && isHovered && (
                        <div
                          className="fixed bg-bg-sidebar border border-border rounded-2xl py-2.5 px-4 shadow-[0_10px_40px_rgba(0,0,0,0.5)] z-[5000] animate-slide-in whitespace-nowrap after:content-[''] after:absolute after:-left-[20px] after:top-0 after:w-[20px] after:h-full after:bg-transparent"
                          style={{ top: `${hoveredItemTop}px`, left: '78px' }}
                        >
                          <span className="text-text-main text-[14px]">{item.label}</span>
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
        <div className="mt-auto relative shrink-0">
          {/* Profile Dropdown */}
          <div
            ref={dropdownRef}
            className={`absolute left-0 bg-bg-sidebar border border-border rounded-2xl p-2 shadow-[0_-10px_30px_rgba(0,0,0,0.5)] flex-col gap-1 z-[5100] animate-slide-up ${showProfileDropdown ? 'flex' : 'hidden'
              } ${c ? 'fixed w-[200px] left-[96px] bottom-[24px]' : 'w-full bottom-[calc(100%+8px)]'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-3 py-2 mb-1 border-b border-white/5">
              <div className="text-white text-[11px] font-normal uppercase tracking-widest leading-none mb-1">{user.name}</div>
              <div className="text-text-muted text-[9px] font-normal tracking-tight">{user.role} Account</div>
            </div>
            {filteredProfileItems.map((item) => (
              <div
                className="flex items-center gap-3 py-2.5 px-3 text-text-muted no-underline text-[13px] rounded-[10px] transition-all duration-200 cursor-pointer hover:text-text-main hover:bg-white/[0.04]"
                key={item.targetPage}
                onClick={() => handleDropdownItemClick(item.targetPage)}
              >
                <i className={`ph ${item.icon} text-lg`} />
                <span>{item.label}</span>
              </div>
            ))}
            <div className="h-px bg-white/5 my-1" />
            <div className="flex items-center gap-3 py-2.5 px-3 text-danger/80 no-underline text-[13px] rounded-[10px] transition-all duration-200 cursor-pointer hover:text-danger hover:bg-danger/5">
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
            <div className="relative shrink-0">
              <img
                src={user.avatar || currentUser.avatar}
                alt={user.name}
                className="w-11 h-11 rounded-[14px] object-cover bg-white border-2 border-border transition-transform duration-200"
              />
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-success border-2 border-bg-sidebar" />
            </div>
            {!c && (
              <>
                <div className="flex-1 flex flex-col gap-0.5 overflow-hidden">
                  <span className="text-white text-sm font-normal tracking-tight truncate">{user.name}</span>
                  <span className="text-text-muted text-[11px] uppercase font-normal tracking-wide truncate">{user.role}</span>
                </div>
                <i className="ph-bold ph-dots-three-vertical text-[#666] ml-auto" />
              </>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
