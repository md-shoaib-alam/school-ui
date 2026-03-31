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
}

export default function Sidebar({ activePage, onNavigate }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>('dashboard');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const profileBtnRef = useRef<HTMLDivElement>(null);

  // Close profile dropdown on outside click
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

  // Accordion toggle
  function handleMenuClick(item: NavItem) {
    if (item.subItems) {
      // If collapsed, expand sidebar first
      if (collapsed) {
        setCollapsed(false);
      }
      setOpenMenuId((prev) => (prev === item.id ? null : item.id));
    } else if (item.targetPage) {
      onNavigate(item.targetPage);
    }
  }

  // Sub-item click
  function handleSubItemClick(sub: SubMenuItem, e: React.MouseEvent) {
    e.stopPropagation();
    onNavigate(sub.targetPage);
  }

  // Profile dropdown item click
  function handleDropdownItemClick(targetPage: string) {
    onNavigate(targetPage);
    setShowProfileDropdown(false);
  }

  // Find which parent nav item owns the active page (for highlighting)
  function isNavItemActive(item: NavItem): boolean {
    if (item.targetPage === activePage) return true;
    if (item.subItems) {
      return item.subItems.some((sub) => sub.targetPage === activePage);
    }
    return false;
  }

  function isSubLinkActive(sub: SubMenuItem): boolean {
    return sub.targetPage === activePage;
  }

  return (
    <aside className={`sidebar${collapsed ? ' collapsed' : ''}`} id="sidebar">
      {/* Toggle Button */}
      <div className="toggle-btn" onClick={() => setCollapsed(!collapsed)}>
        <i className="ph-bold ph-caret-left" />
      </div>

      {/* Header */}
      <div className="sidebar-header">
        <div className="logo">
          <i className="ph-fill ph-graduation-cap" />
          <span className="hide-on-collapse">EduAdmin</span>
        </div>
      </div>

      {/* Search */}
      <div className="search-container">
        <div className="search-box">
          <i className="ph ph-magnifying-glass" style={{ fontSize: 18 }} />
          <input
            type="text"
            placeholder="Search..."
            className="hide-on-collapse"
          />
          <div className="shortcut hide-on-collapse">
            <i className="ph ph-command" /> S
          </div>
        </div>
      </div>

      {/* Navigation Sections */}
      {navigationSections.map((section) => (
        <div className="nav-section" key={section.title}>
          <div className="section-title">
            <span>{section.title}</span>
          </div>
          <ul className="nav-list">
            {section.items.map((item) => {
              const hasSubmenu = !!item.subItems;
              const isOpen = openMenuId === item.id;
              const isActive = isNavItemActive(item);

              return (
                <li
                  key={item.id}
                  className={`nav-item${hasSubmenu ? ' has-submenu' : ''}${
                    isOpen ? ' open' : ''
                  }${isActive ? ' active' : ''}`}
                >
                  <div
                    className={`nav-link${!hasSubmenu ? ' standalone-link' : ''}`}
                    onClick={() => handleMenuClick(item)}
                  >
                    <div className="nav-link-left">
                      <i className={`ph ${item.icon}`} />
                      <span className="hide-on-collapse">{item.label}</span>
                    </div>
                    {hasSubmenu && (
                      <i className="ph-bold ph-caret-down chevron hide-on-collapse" />
                    )}
                  </div>

                  {hasSubmenu && (
                    <div className="sub-menu-wrapper">
                      <ul className="sub-menu-inner">
                        {item.subItems!.map((sub) => (
                          <li className="sub-item" key={sub.targetPage}>
                            <a
                              className={`sub-link${
                                isSubLinkActive(sub) ? ' active' : ''
                              }`}
                              onClick={(e) => handleSubItemClick(sub, e)}
                            >
                              <span>{sub.label}</span>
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

      {/* Footer / User Profile */}
      <div className="footer-container">
        {/* Profile Dropdown */}
        <div
          ref={dropdownRef}
          className={`profile-dropdown${showProfileDropdown ? ' show' : ''}`}
          onClick={(e) => e.stopPropagation()}
        >
          {profileDropdownItems.map((item) => (
            <div
              className="dropdown-item"
              key={item.targetPage}
              onClick={() => handleDropdownItemClick(item.targetPage)}
            >
              <i className={`ph ${item.icon}`} />
              <span>{item.label}</span>
            </div>
          ))}
          <div className="dropdown-divider" />
          <div className="dropdown-item" style={{ color: 'var(--danger)' }}>
            <i className="ph ph-sign-out" />
            <span>Sign Out</span>
          </div>
        </div>

        {/* Profile Button */}
        <div
          className="footer"
          ref={profileBtnRef}
          onClick={(e) => {
            e.stopPropagation();
            setShowProfileDropdown(!showProfileDropdown);
          }}
        >
          <div className="footer-avatar-container">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="footer-avatar"
            />
            <div className="status-dot" />
          </div>
          <div className="footer-info hide-on-collapse">
            <span className="footer-name">{currentUser.name}</span>
            <span className="footer-role">{currentUser.role}</span>
          </div>
          <i
            className="ph-bold ph-dots-three-vertical hide-on-collapse"
            style={{ color: '#666', marginLeft: 'auto' }}
          />
        </div>
      </div>
    </aside>
  );
}
