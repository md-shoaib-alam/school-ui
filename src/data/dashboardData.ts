import type { 
  NavSection, 
  ProfileDropdownItem, 
  UserProfile, 
  MetricCard, 
  StudentRecord, 
  NoticeItem, 
  InvoiceRecord, 
  SubscriptionPlan, 
  EnterprisePlan, 
  SchoolSettings,
  PageConfig,
  CourseRecord,
  ClassSchedule,
  SubMenuItem,
  NavItem
} from './types';

// Re-export types for backward compatibility
export type { 
  NavSection, 
  ProfileDropdownItem, 
  UserProfile, 
  MetricCard, 
  StudentRecord, 
  NoticeItem, 
  InvoiceRecord, 
  SubscriptionPlan, 
  EnterprisePlan, 
  SchoolSettings,
  PageConfig,
  CourseRecord,
  ClassSchedule,
  SubMenuItem,
  NavItem
};

// ── Navigation Data ────────────────────────

export const navigationSections: NavSection[] = [
  {
    title: 'Administration',
    allowedRoles: ['admin', 'teacher', 'student'],
    items: [
      {
        id: 'dashboard',
        icon: 'ph-squares-four',
        label: 'Dashboard',
        allowedRoles: ['admin', 'teacher', 'student'],
        subItems: [
          { label: 'Overview', targetPage: 'page-overview' },
          { label: 'Analytics', targetPage: 'page-analytics' },
        ],
      },
      {
        id: 'people',
        icon: 'ph-users',
        label: 'People',
        allowedRoles: ['admin'],
        subItems: [
          { label: 'Students', targetPage: 'page-students' },
          { label: 'Teachers Staff', targetPage: 'page-teachers' },
          { label: 'Parent Portal', targetPage: 'page-parents' },
        ],
      },
      {
        id: 'academics',
        icon: 'ph-books',
        label: 'Academics',
        allowedRoles: ['admin', 'teacher', 'student'],
        subItems: [
          { label: 'Curriculum', targetPage: 'page-curriculum' },
          { label: 'Timetable Manager', targetPage: 'page-timetable' },
          { label: 'Exam Controller', targetPage: 'page-exams' },
          { label: 'Gradebook', targetPage: 'page-gradebook' },
        ],
      },
      {
        id: 'finance',
        icon: 'ph-wallet',
        label: 'Fees & Finance',
        targetPage: 'page-finance',
        allowedRoles: ['admin'],
      },
    ],
  },
  {
    title: 'Communications',
    allowedRoles: ['admin', 'teacher', 'student'],
    items: [
      {
        id: 'notice',
        icon: 'ph-megaphone',
        label: 'Notice Board',
        targetPage: 'page-notice',
        allowedRoles: ['admin', 'teacher', 'student'],
      },
      {
        id: 'messages',
        icon: 'ph-chat-centered-dots',
        label: 'Messages',
        targetPage: 'page-messages',
        allowedRoles: ['admin', 'teacher', 'student'],
      },
    ],
  },
];

// ── Profile Dropdown Items ─────────────────

export const profileDropdownItems: ProfileDropdownItem[] = [
  { icon: 'ph-user-circle', label: 'Edit Profile', targetPage: 'page-profile', allowedRoles: ['admin', 'teacher', 'student'] },
  { icon: 'ph-credit-card', label: 'Subscription', targetPage: 'page-subscription', allowedRoles: ['admin'] },
  { icon: 'ph-sliders', label: 'School Settings', targetPage: 'page-settings', allowedRoles: ['admin'] },
];

// ── Page Registry ──────────────────────────

export const pages: Record<string, PageConfig> = {
  'page-overview': {
    id: 'page-overview',
    title: 'Welcome back',
    subtitle: "Here's what's happening at your school today.",
    breadcrumb: ['Main Menu', 'Dashboard', 'Overview'],
  },
  'page-analytics': {
    id: 'page-analytics',
    title: 'School Analytics',
    subtitle: 'Visualizing school performance and demographic data.',
    breadcrumb: ['Main Menu', 'Dashboard', 'Analytics'],
  },
  'page-students': {
    id: 'page-students',
    title: 'Student Directory',
    subtitle: 'Manage enrollments, profiles, and academic records.',
    breadcrumb: ['Main Menu', 'People', 'Students'],
  },
  // ... rest of pages can be truncated here if needed or kept simple
  'page-teachers': { id: 'page-teachers', title: 'Teaching Staff', subtitle: 'Manage teacher profiles.', breadcrumb: ['Main Menu', 'People', 'Teachers'] },
  'page-curriculum': { id: 'page-curriculum', title: 'Curriculum', subtitle: 'Manage courses.', breadcrumb: ['Main Menu', 'Academics'] },
  'page-timetable': { id: 'page-timetable', title: 'Timetable', subtitle: 'Schedule classes.', breadcrumb: ['Main Menu', 'Academics'] },
  'page-exams': { id: 'page-exams', title: 'Exams', subtitle: 'Plan exams.', breadcrumb: ['Main Menu', 'Academics'] },
  'page-gradebook': { id: 'page-gradebook', title: 'Gradebook', subtitle: 'Track performance.', breadcrumb: ['Main Menu', 'Academics'] },
  'page-finance': { id: 'page-finance', title: 'Finance', subtitle: 'Manage fees.', breadcrumb: ['Main Menu', 'Finance'] },
  'page-notice': { id: 'page-notice', title: 'Notice Board', subtitle: 'Broadcast alerts.', breadcrumb: ['Main Menu', 'Notices'] },
  'page-messages': { id: 'page-messages', title: 'Messages', subtitle: 'Communication hub.', breadcrumb: ['Main Menu', 'Messages'] },
  'page-profile': { id: 'page-profile', title: 'Profile', subtitle: 'Edit info.', breadcrumb: ['Account', 'Profile'] },
  'page-subscription': { id: 'page-subscription', title: 'Subscription', subtitle: 'Manage billing.', breadcrumb: ['Account', 'Billing'] },
  'page-settings': { id: 'page-settings', title: 'Settings', subtitle: 'App preferences.', breadcrumb: ['Account', 'Settings'] },
};
