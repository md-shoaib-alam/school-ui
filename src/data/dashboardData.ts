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
    title: 'ADMINISTRATION',
    allowedRoles: ['admin'],
    items: [
      {
        id: 'admin-dashboard',
        icon: 'ph-squares-four',
        label: 'Dashboard',
        subItems: [
          { label: 'Overview', targetPage: 'page-overview' },
          { label: 'Analytics', targetPage: 'page-analytics' },
        ],
      },
      {
        id: 'admin-people',
        icon: 'ph-users',
        label: 'People',
        subItems: [
          { label: 'Students', targetPage: 'page-students' },
          { label: 'Teachers', targetPage: 'page-teachers' },
          { label: 'Parents', targetPage: 'page-parents' },
          { label: 'Staff', targetPage: 'page-staff' },
        ],
      },
      {
        id: 'admin-academics',
        icon: 'ph-books',
        label: 'Academics',
        subItems: [
          { label: 'Classes', targetPage: 'page-admin-classes' },
          { label: 'Sections', targetPage: 'page-admin-sections' },
          { label: 'Subjects', targetPage: 'page-admin-subjects' },
          { label: 'Timetable', targetPage: 'page-admin-timetable' },
          { label: 'Exams', targetPage: 'page-admin-exams' },
          { label: 'Marks / Results', targetPage: 'page-admin-results' },
          { label: 'Holiday Management', targetPage: 'page-admin-holidays' },
        ],
      },
      {
        id: 'admin-print',
        icon: 'ph-printer',
        label: 'Print Center',
        subItems: [
          { label: 'Student ID Cards', targetPage: 'page-admin-print-id' },
          { label: 'Admit Card Print', targetPage: 'page-admin-print-admit' },
          { label: 'Transfer Certificates', targetPage: 'page-admin-print-tc' },
        ],
      },
    ],
  },
  {
    title: 'OPERATIONS',
    allowedRoles: ['admin'],
    items: [
      {
        id: 'admin-attendance',
        icon: 'ph-check-circle',
        label: 'Attendance',
        subItems: [
          { label: 'Student Attendance', targetPage: 'page-admin-attendance-student' },
          { label: 'Teacher Attendance', targetPage: 'page-admin-attendance-teacher' },
          { label: 'Attendance Reports', targetPage: 'page-admin-attendance-reports' },
        ],
      },
      {
        id: 'admin-finance',
        icon: 'ph-wallet',
        label: 'Fees & Finance',
        subItems: [
          { label: 'Fee Structure', targetPage: 'page-admin-finance-structure' },
          { label: 'Collect Fees', targetPage: 'page-admin-finance-collect' },
          { label: 'Fee Records', targetPage: 'page-admin-finance-records' },
          { label: 'Pending Dues', targetPage: 'page-admin-finance-pending' },
          { label: 'Fees Concession', targetPage: 'page-admin-finance-concession' },
          { label: 'Expense Management', targetPage: 'page-admin-finance-expense' },
          { label: 'Set Fee Class-wise', targetPage: 'page-admin-finance-classwise' },
          { label: 'Verify Receipt', targetPage: 'page-admin-finance-verify' },
        ],
      },
      {
        id: 'admin-staff-salary',
        icon: 'ph-money',
        label: 'Staff Salary',
        targetPage: 'page-admin-staff-salary',
      },
      {
        id: 'admin-transport',
        icon: 'ph-bus',
        label: 'Transport',
        subItems: [
          { label: 'Routes', targetPage: 'page-admin-transport-routes' },
          { label: 'Vehicles', targetPage: 'page-admin-transport-vehicles' },
          { label: 'Assign Students', targetPage: 'page-admin-transport-assign' },
        ],
      },
    ],
  },
  {
    title: 'MANAGEMENT',
    allowedRoles: ['admin'],
    items: [
      {
        id: 'notice',
        icon: 'ph-megaphone',
        label: 'Notice Board',
        targetPage: 'page-notice',
      },
      {
        id: 'admin-reports',
        icon: 'ph-file-text',
        label: 'Reports',
        subItems: [
          { label: 'Academic Reports', targetPage: 'page-admin-reports-academic' },
          { label: 'Attendance Reports', targetPage: 'page-admin-reports-attendance' },
          { label: 'Financial Reports', targetPage: 'page-admin-reports-financial' },
        ],
      },
      {
        id: 'admin-system',
        icon: 'ph-gear-six',
        label: 'System Admin',
        subItems: [
          { label: 'Session Year Mgmt', targetPage: 'page-admin-session' },
          { label: 'School Website', targetPage: 'page-admin-website' },
          { label: 'Ai Attendance', targetPage: 'page-admin-ai-attendance' },
          { label: 'Mobile App', targetPage: 'page-admin-mobile' },
        ],
      },
    ],
  },
];

export const studentNavigationSections: NavSection[] = [
  {
    title: 'DASHBOARD',
    allowedRoles: ['student'],
    items: [
      {
        id: 'student-dashboard',
        icon: 'ph-squares-four',
        label: 'Dashboard',
        subItems: [
          { label: 'Overview', targetPage: 'page-overview' },
          { label: 'Today’s Schedule', targetPage: 'page-student-schedule' },
        ],
      },
    ],
  },
  {
    title: 'ACADEMICS',
    allowedRoles: ['student'],
    items: [
      {
        id: 'student-class',
        icon: 'ph-users-three',
        label: 'My Class',
        subItems: [
          { label: 'Class Details', targetPage: 'page-student-class-details' },
          { label: 'Subjects', targetPage: 'page-student-subjects' },
        ],
      },
      {
        id: 'student-attendance',
        icon: 'ph-check-circle',
        label: 'Attendance',
        subItems: [
          { label: 'My Attendance', targetPage: 'page-student-attendance-my' },
          { label: 'Attendance History', targetPage: 'page-student-attendance-history' },
        ],
      },
      {
        id: 'student-homework',
        icon: 'ph-book-open',
        label: 'Homework',
        subItems: [
          { label: 'Homework List', targetPage: 'page-homework' },
        ],
      },
      {
        id: 'student-results',
        icon: 'ph-chart-bar',
        label: 'Marks / Results',
        subItems: [
          { label: 'Exam Results', targetPage: 'page-student-results-exam' },
          { label: 'Report Card', targetPage: 'page-student-results-report' },
        ],
      },
      {
        id: 'student-timetable',
        icon: 'ph-calendar-blank',
        label: 'Timetable',
        targetPage: 'page-timetable',
      },
    ],
  },
  {
    title: 'COMMUNICATION',
    allowedRoles: ['student'],
    items: [
      {
        id: 'notice',
        icon: 'ph-megaphone',
        label: 'Notice Board',
        targetPage: 'page-notice',
      },
    ],
  },
];

export const teacherNavigationSections: NavSection[] = [
  {
    title: 'ACADEMICS',
    items: [
      {
        id: 'teacher-dashboard',
        icon: 'ph-squares-four',
        label: 'Dashboard',
        subItems: [
          { label: 'Overview', targetPage: 'page-overview' },
          { label: 'Today’s Schedule', targetPage: 'page-today-schedule' },
        ],
      },
      {
        id: 'teacher-classes',
        icon: 'ph-chalkboard-teacher',
        label: 'Classes',
        subItems: [
          { label: 'My Classes', targetPage: 'page-my-classes' },
          { label: 'Student List', targetPage: 'page-students' },
          { label: 'Class Details', targetPage: 'page-class-details' },
        ],
      },
      {
        id: 'teacher-attendance',
        icon: 'ph-check-circle',
        label: 'Attendance',
        subItems: [
          { label: 'Take Attendance', targetPage: 'page-attendance-take' },
          { label: 'Attendance History', targetPage: 'page-attendance-history' },
        ],
      },
      {
        id: 'teacher-homework',
        icon: 'ph-book-open',
        label: 'Homework',
        subItems: [
          { label: 'Add Homework', targetPage: 'page-homework-add' },
          { label: 'Homework List', targetPage: 'page-homework-list' },
        ],
      },
      {
        id: 'teacher-marks',
        icon: 'ph-chart-bar',
        label: 'Marks',
        subItems: [
          { label: 'Enter Marks', targetPage: 'page-marks-enter' },
          { label: 'Marks History', targetPage: 'page-marks-history' },
        ],
      },
      {
        id: 'teacher-timetable',
        icon: 'ph-calendar-blank',
        label: 'Timetable',
        targetPage: 'page-timetable',
      },
    ],
  },
  {
    title: 'MANAGEMENT',
    items: [
      {
        id: 'leave',
        icon: 'ph-calendar-plus',
        label: 'Leave Request',
        subItems: [
          { label: 'Apply Leave', targetPage: 'page-leave-apply' },
          { label: 'Leave History', targetPage: 'page-leave-history' },
        ],
      },
      {
        id: 'reports',
        icon: 'ph-file-text',
        label: 'Reports',
        subItems: [
          { label: 'Student Reports', targetPage: 'page-reports-student' },
          { label: 'Attendance Reports', targetPage: 'page-reports-attendance' },
        ],
      },
    ],
  },
];

export const superAdminNavigationSections: NavSection[] = [
  {
    title: 'PLATFORM OVERVIEW',
    allowedRoles: ['super-admin'],
    items: [
      {
        id: 'super-admin-dashboard',
        icon: 'ph-chart-pie',
        label: 'Dashboard',
        subItems: [
          { label: 'Overview', targetPage: 'page-super-overview' },
          { label: 'System Stats', targetPage: 'page-system-stats' },
        ],
      },
    ],
  },
  {
    title: 'SCHOOLS MANAGEMENT',
    allowedRoles: ['super-admin'],
    items: [
      {
        id: 'sa-schools',
        icon: 'ph-buildings',
        label: 'Schools',
        subItems: [
          { label: 'All Schools', targetPage: 'page-sa-all-schools' },
          { label: 'Add School', targetPage: 'page-sa-add-school' },
          { label: 'School Details', targetPage: 'page-sa-school-details' },
        ],
      },
      {
        id: 'sa-users',
        icon: 'ph-users',
        label: 'Users',
        subItems: [
          { label: 'All Admins', targetPage: 'page-sa-all-admins' },
          { label: 'All Teachers', targetPage: 'page-sa-all-teachers' },
          { label: 'All Students', targetPage: 'page-sa-all-students' },
        ],
      },
    ],
  },
  {
    title: 'SUBSCRIPTIONS',
    allowedRoles: ['super-admin'],
    items: [
      {
        id: 'sa-plans',
        icon: 'ph-package',
        label: 'Plans',
        subItems: [
          { label: 'All Plans', targetPage: 'page-sa-all-plans' },
          { label: 'Create Plan', targetPage: 'page-sa-create-plan' },
        ],
      },
      {
        id: 'sa-billing',
        icon: 'ph-credit-card',
        label: 'Billing',
        subItems: [
          { label: 'Payments', targetPage: 'page-sa-payments' },
          { label: 'Transactions', targetPage: 'page-sa-transactions' },
          { label: 'Invoices', targetPage: 'page-sa-invoices' },
        ],
      },
    ],
  },
  {
    title: 'SYSTEM CONTROL',
    allowedRoles: ['super-admin'],
    items: [
      {
        id: 'sa-reports',
        icon: 'ph-notebook',
        label: 'Reports',
        subItems: [
          { label: 'Revenue Reports', targetPage: 'page-sa-revenue-reports' },
          { label: 'Usage Reports', targetPage: 'page-sa-usage-reports' },
        ],
      },
      {
        id: 'sa-app-web-mgmt',
        icon: 'ph-device-mobile',
        label: 'App & Web Mgmt',
        subItems: [
          { label: 'Website Templates', targetPage: 'page-sa-web-templates', icon: 'ph-browser' },
          { label: 'Mobile App Config', targetPage: 'page-sa-mobile-config', icon: 'ph-app-window' },
          { label: 'School Branding', targetPage: 'page-sa-school-branding', icon: 'ph-palette' },
        ],
      },
      {
        id: 'sa-settings',
        icon: 'ph-gear',
        label: 'Platform Settings',
        subItems: [
          { label: 'Platform Settings', targetPage: 'page-sa-platform-settings' },
          { label: 'Roles & Permissions', targetPage: 'page-sa-roles-permissions' },
        ],
      },
    ],
  },
  {
    title: 'SUPPORT',
    allowedRoles: ['super-admin'],
    items: [
      {
        id: 'sa-tickets',
        icon: 'ph-ticket',
        label: 'Support Tickets',
        targetPage: 'page-sa-tickets',
      },
      {
        id: 'sa-contact',
        icon: 'ph-hand-waving',
        label: 'Contact Requests',
        targetPage: 'page-sa-contact-requests',
      },
    ],
  },
];

export const profileDropdownItems: ProfileDropdownItem[] = [
  { icon: 'ph-user-circle', label: 'Edit Profile', targetPage: 'page-profile', allowedRoles: ['admin', 'teacher', 'student'] },
  { icon: 'ph-key', label: 'Change Password', targetPage: 'page-change-password', allowedRoles: ['admin', 'teacher', 'student'] },
  { icon: 'ph-credit-card', label: 'Subscription', targetPage: 'page-subscription', allowedRoles: ['admin'] },
  { icon: 'ph-sliders', label: 'School Settings', targetPage: 'page-settings', allowedRoles: ['admin'] },
];

export const pages: Record<string, PageConfig> = {
  'page-overview': { id: 'page-overview', title: 'Welcome back', subtitle: "Here's what's happening at your school today.", breadcrumb: ['Main Menu', 'Dashboard', 'Overview'] },
  'page-analytics': { id: 'page-analytics', title: 'School Analytics', subtitle: 'Visualizing school performance and demographic data.', breadcrumb: ['Main Menu', 'Dashboard', 'Analytics'] },
  'page-students': { id: 'page-students', title: 'Student Directory', subtitle: 'Manage enrollments, profiles, and academic records.', breadcrumb: ['Main Menu', 'People', 'Students'] },
  'page-teachers': { id: 'page-teachers', title: 'Teaching Staff', subtitle: 'Manage teacher profiles.', breadcrumb: ['Main Menu', 'People', 'Teachers'] },
  'page-parents': { id: 'page-parents', title: 'Parents', subtitle: 'Manage parent profiles.', breadcrumb: ['Main Menu', 'People'] },
  'page-staff': { id: 'page-staff', title: 'Administrative Staff', subtitle: 'Manage staff profiles.', breadcrumb: ['Main Menu', 'People'] },
  'page-admin-classes': { id: 'page-admin-classes', title: 'Class Management', subtitle: 'Global configuration of classes.', breadcrumb: ['Academics', 'Classes'] },
  'page-admin-sections': { id: 'page-admin-sections', title: 'Sections List', subtitle: 'Manage academic sections.', breadcrumb: ['Academics', 'Sections'] },
  'page-admin-subjects': { id: 'page-admin-subjects', title: 'Subjects Directory', subtitle: 'Global curriculum.', breadcrumb: ['Academics', 'Subjects'] },
  'page-admin-timetable': { id: 'page-admin-timetable', title: 'Timetable', subtitle: 'School schedule.', breadcrumb: ['Academics', 'Timetable'] },
  'page-admin-exams': { id: 'page-admin-exams', title: 'Exams', subtitle: 'Exam controller.', breadcrumb: ['Academics', 'Exams'] },
  'page-admin-results': { id: 'page-admin-results', title: 'Marks / Results', subtitle: 'Academic leads.', breadcrumb: ['Academics', 'Results'] },
  'page-admin-holidays': { id: 'page-admin-holidays', title: 'Holidays', subtitle: 'Planned breaks.', breadcrumb: ['Academics', 'Holidays'] },
  'page-admin-print-id': { id: 'page-admin-print-id', title: 'ID Cards', subtitle: 'Printing center.', breadcrumb: ['Print Center', 'ID Cards'] },
  'page-admin-print-admit': { id: 'page-admin-print-admit', title: 'Admit Cards', subtitle: 'Exam entry cards.', breadcrumb: ['Print Center', 'Admit Cards'] },
  'page-admin-print-tc': { id: 'page-admin-print-tc', title: 'Transfers', subtitle: 'Student TC issuance.', breadcrumb: ['Print Center', 'TCs'] },
  'page-admin-attendance-student': { id: 'page-admin-attendance-student', title: 'Student Attendance', subtitle: 'Daily logs.', breadcrumb: ['Operations', 'Attendance'] },
  'page-admin-attendance-teacher': { id: 'page-admin-attendance-teacher', title: 'Teacher Attendance', subtitle: 'Staff logs.', breadcrumb: ['Operations', 'Attendance'] },
  'page-admin-attendance-reports': { id: 'page-admin-attendance-reports', title: 'Attendance Reports', subtitle: 'Analytics.', breadcrumb: ['Operations', 'Attendance'] },
  'page-admin-finance-structure': { id: 'page-admin-finance-structure', title: 'Fee Structure', subtitle: 'Rules.', breadcrumb: ['Operations', 'Finance'] },
  'page-admin-finance-collect': { id: 'page-admin-finance-collect', title: 'Collections', subtitle: 'New payments.', breadcrumb: ['Operations', 'Finance'] },
  'page-admin-finance-records': { id: 'page-admin-finance-records', title: 'Records', subtitle: 'History.', breadcrumb: ['Operations', 'Finance'] },
  'page-admin-finance-pending': { id: 'page-admin-finance-pending', title: 'Overdue', subtitle: 'Unpaid dues.', breadcrumb: ['Operations', 'Finance'] },
  'page-admin-finance-concession': { id: 'page-admin-finance-concession', title: 'Concessions', subtitle: 'Scholarships.', breadcrumb: ['Operations', 'Finance'] },
  'page-admin-finance-expense': { id: 'page-admin-finance-expense', title: 'Expenses', subtitle: 'Outgoings.', breadcrumb: ['Operations', 'Finance'] },
  'page-admin-finance-classwise': { id: 'page-admin-finance-classwise', title: 'Fee Matrix', subtitle: 'By class.', breadcrumb: ['Operations', 'Finance'] },
  'page-admin-finance-verify': { id: 'page-admin-finance-verify', title: 'Verify', subtitle: 'Audit.', breadcrumb: ['Operations', 'Finance'] },
  'page-admin-staff-salary': { id: 'page-admin-staff-salary', title: 'Salaries', subtitle: 'Payroll.', breadcrumb: ['Operations', 'People'] },
  'page-admin-transport-routes': { id: 'page-admin-transport-routes', title: 'Routes', subtitle: 'Bus paths.', breadcrumb: ['Operations', 'Transport'] },
  'page-admin-transport-vehicles': { id: 'page-admin-transport-vehicles', title: 'Fleet', subtitle: 'Maintenance.', breadcrumb: ['Operations', 'Transport'] },
  'page-admin-transport-assign': { id: 'page-admin-transport-assign', title: 'Assignments', subtitle: 'Users.', breadcrumb: ['Operations', 'Transport'] },
  'page-admin-session': { id: 'page-admin-session', title: 'Sessions', subtitle: 'Year mgmt.', breadcrumb: ['System', 'Session'] },
  'page-admin-website': { id: 'page-admin-website', title: 'Website', subtitle: 'Portal CMS.', breadcrumb: ['System', 'Website'] },
  'page-admin-ai-attendance': { id: 'page-admin-ai-attendance', title: 'AI Logs', subtitle: 'Smart logs.', breadcrumb: ['System', 'AI'] },
  'page-admin-reports-academic': { id: 'page-admin-reports-academic', title: 'Academic Reports', subtitle: 'Growth.', breadcrumb: ['Reports', 'Academic'] },
  'page-admin-reports-attendance': { id: 'page-admin-reports-attendance', title: 'Attendance Stats', subtitle: 'Presence.', breadcrumb: ['Reports', 'Attendance'] },
  'page-admin-reports-financial': { id: 'page-admin-reports-financial', title: 'Finance Stats', subtitle: 'P&L.', breadcrumb: ['Reports', 'Financial'] },
  'page-notice': { id: 'page-notice', title: 'Notice Board', subtitle: 'Broadcast.', breadcrumb: ['Communications'] },
  'page-profile': { id: 'page-profile', title: 'Profile', subtitle: 'Edit.', breadcrumb: ['Account'] },
  'page-settings': { id: 'page-settings', title: 'Settings', subtitle: 'Global.', breadcrumb: ['Account'] },
  'page-subscription': { id: 'page-subscription', title: 'Subscription', subtitle: 'Billing.', breadcrumb: ['Account'] },
  'page-super-overview': { id: 'page-super-overview', title: 'Super Hub', subtitle: 'Global control.', breadcrumb: ['Super Admin'] },
  'page-system-stats': { id: 'page-system-stats', title: 'System Stats', subtitle: 'Health.', breadcrumb: ['Super Admin'] },
  'page-sa-all-schools': { id: 'page-sa-all-schools', title: 'All Schools', subtitle: 'Directory.', breadcrumb: ['Super Admin'] },
  'page-sa-add-school': { id: 'page-sa-add-school', title: 'New School', subtitle: 'Onboard.', breadcrumb: ['Super Admin'] },
  'page-sa-all-admins': { id: 'page-sa-all-admins', title: 'Admins', subtitle: 'Users.', breadcrumb: ['Super Admin'] },
  'page-sa-all-teachers': { id: 'page-sa-all-teachers', title: 'Teachers', subtitle: 'Faculty.', breadcrumb: ['Super Admin'] },
  'page-sa-all-students': { id: 'page-sa-all-students', title: 'Students', subtitle: 'Users.', breadcrumb: ['Super Admin'] },
  'page-sa-all-plans': { id: 'page-sa-all-plans', title: 'Plans', subtitle: 'Pricing.', breadcrumb: ['Super Admin'] },
  'page-sa-create-plan': { id: 'page-sa-create-plan', title: 'Create Plan', subtitle: 'Tiers.', breadcrumb: ['Super Admin'] },
  'page-sa-payments': { id: 'page-sa-payments', title: 'Payments', subtitle: 'Logs.', breadcrumb: ['Super Admin'] },
  'page-sa-transactions': { id: 'page-sa-transactions', title: 'Ledger', subtitle: 'Global.', breadcrumb: ['Super Admin'] },
  'page-sa-invoices': { id: 'page-sa-invoices', title: 'Invoices', subtitle: 'Archive.', breadcrumb: ['Super Admin'] },
  'page-sa-revenue-reports': { id: 'page-sa-revenue-reports', title: 'Revenue', subtitle: 'Global.', breadcrumb: ['Super Admin'] },
  'page-sa-usage-reports': { id: 'page-sa-usage-reports', title: 'Usage', subtitle: 'Trends.', breadcrumb: ['Super Admin'] },
  'page-sa-platform-settings': { id: 'page-sa-platform-settings', title: 'System Config', subtitle: 'Core.', breadcrumb: ['Super Admin'] },
  'page-sa-roles-permissions': { id: 'page-sa-roles-permissions', title: 'Access Control', subtitle: 'RBAC.', breadcrumb: ['Super Admin'] },
  'page-sa-tickets': { id: 'page-sa-tickets', title: 'Tickets', subtitle: 'Support.', breadcrumb: ['Super Admin'] },
  'page-sa-contact-requests': { id: 'page-sa-contact-requests', title: 'Inquiries', subtitle: 'Leads.', breadcrumb: ['Super Admin'] },
  'page-admin-mobile': { id: 'page-admin-mobile', title: 'Mobile App', subtitle: 'School apps (Coming Soon).', breadcrumb: ['System', 'Mobile'] },
  'page-sa-web-templates': { id: 'page-sa-web-templates', title: 'Website Templates', subtitle: 'Global templates for school portals.', breadcrumb: ['Super Admin', 'Web'] },
  'page-sa-mobile-config': { id: 'page-sa-mobile-config', title: 'Mobile Config', subtitle: 'Global school app settings.', breadcrumb: ['Super Admin', 'Mobile'] },
};
