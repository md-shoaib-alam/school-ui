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
          { label: 'Pending Fees', targetPage: 'page-admin-finance-pending' },
        ],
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
    title: 'COMMUNICATION',
    allowedRoles: ['admin'],
    items: [
      {
        id: 'notice',
        icon: 'ph-megaphone',
        label: 'Notice Board',
        targetPage: 'page-notice',
      },
      {
        id: 'circulars',
        icon: 'ph-newspaper',
        label: 'Circulars',
        targetPage: 'page-circulars',
      },
    ],
  },
  {
    title: 'MANAGEMENT',
    allowedRoles: ['admin'],
    items: [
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
      {
        id: 'circulars',
        icon: 'ph-newspaper',
        label: 'Circulars',
        targetPage: 'page-circulars',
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
    title: 'COMMUNICATION',
    items: [
      {
        id: 'notice',
        icon: 'ph-megaphone',
        label: 'Notice Board',
        targetPage: 'page-notice',
      },
      {
        id: 'circulars',
        icon: 'ph-newspaper',
        label: 'Circulars',
        targetPage: 'page-circulars',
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
        id: 'sa-settings',
        icon: 'ph-gear',
        label: 'Settings',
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
  {
    title: 'ACCOUNT',
    allowedRoles: ['super-admin'],
    items: [
      {
        id: 'sa-profile',
        icon: 'ph-user-circle',
        label: 'Profile',
        targetPage: 'page-profile',
      },
      {
        id: 'sa-password',
        icon: 'ph-key',
        label: 'Change Password',
        targetPage: 'page-change-password',
      },
    ],
  },
];

// ── Profile Dropdown Items ─────────────────

export const profileDropdownItems: ProfileDropdownItem[] = [
  { icon: 'ph-user-circle', label: 'Edit Profile', targetPage: 'page-profile', allowedRoles: ['admin', 'teacher', 'student'] },
  { icon: 'ph-key', label: 'Change Password', targetPage: 'page-change-password', allowedRoles: ['admin', 'teacher', 'student'] },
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
  'page-homework': { id: 'page-homework', title: 'Homework', subtitle: 'Manage student homework.', breadcrumb: ['Main Menu', 'Academics', 'Homework'] },
  'page-assignments': { id: 'page-assignments', title: 'Assignments', subtitle: 'Manage course assignments.', breadcrumb: ['Main Menu', 'Academics', 'Assignments'] },
  'page-my-classes': { id: 'page-my-classes', title: 'My Classes', subtitle: 'View and manage your assigned classes.', breadcrumb: ['Academics', 'Classes', 'My Classes'] },
  'page-attendance': { id: 'page-attendance', title: 'Attendance', subtitle: 'Mark and track student attendance.', breadcrumb: ['Academics', 'Classes', 'Attendance'] },
  'page-marks': { id: 'page-marks', title: 'Marks Entry', subtitle: 'Enter and manage student marks.', breadcrumb: ['Academics', 'Classes', 'Marks'] },
  'page-leave-request': { id: 'page-leave-request', title: 'Leave Request', subtitle: 'Apply for and track leave requests.', breadcrumb: ['Management', 'Leave Request'] },
  'page-today-schedule': { id: 'page-today-schedule', title: "Today's Schedule", subtitle: 'Your daily classes and activities.', breadcrumb: ['Dashboard', 'Schedule'] },
  'page-class-details': { id: 'page-class-details', title: 'Class Details', subtitle: 'In-depth view of class performance and members.', breadcrumb: ['Academics', 'Classes', 'Details'] },
  'page-attendance-take': { id: 'page-attendance-take', title: 'Mark Attendance', subtitle: 'Mark attendance for current period.', breadcrumb: ['Academics', 'Attendance', 'Mark'] },
  'page-attendance-history': { id: 'page-attendance-history', title: 'Attendance History', subtitle: 'Review past attendance records.', breadcrumb: ['Academics', 'Attendance', 'History'] },
  'page-homework-add': { id: 'page-homework-add', title: 'Add Homework', subtitle: 'Create new assignments for students.', breadcrumb: ['Academics', 'Homework', 'Add'] },
  'page-homework-list': { id: 'page-homework-list', title: 'Homework List', subtitle: 'Manage existing homework assignments.', breadcrumb: ['Academics', 'Homework', 'List'] },
  'page-marks-enter': { id: 'page-marks-enter', title: 'Enter Marks', subtitle: 'Grading and marks entry sheet.', breadcrumb: ['Academics', 'Marks', 'Entry'] },
  'page-marks-history': { id: 'page-marks-history', title: 'Marks History', subtitle: 'Track historical performance data.', breadcrumb: ['Academics', 'Marks', 'History'] },
  'page-circulars': { id: 'page-circulars', title: 'Circulars', subtitle: 'Official school notifications and circulars.', breadcrumb: ['Communication', 'Circulars'] },
  'page-leave-apply': { id: 'page-leave-apply', title: 'Apply Leave', subtitle: 'Submit new leave application.', breadcrumb: ['Management', 'Leave Request', 'Apply'] },
  'page-leave-history': { id: 'page-leave-history', title: 'Leave History', subtitle: 'Status of your leave applications.', breadcrumb: ['Management', 'Leave Request', 'History'] },
  'page-admin-classes': { id: 'page-admin-classes', title: 'Class Management', subtitle: 'Global configuration of classes and sections.', breadcrumb: ['Academics', 'Classes'] },
  'page-admin-sections': { id: 'page-admin-sections', title: 'Sections List', subtitle: 'Manage academic sections and rooms.', breadcrumb: ['Academics', 'Sections'] },
  'page-admin-subjects': { id: 'page-admin-subjects', title: 'Subjects Directory', subtitle: 'Global curriculum and subject tracking.', breadcrumb: ['Academics', 'Subjects'] },
  'page-admin-timetable': { id: 'page-admin-timetable', title: 'Master Timetable', subtitle: 'Overall school schedule management.', breadcrumb: ['Academics', 'Timetable'] },
  'page-admin-exams': { id: 'page-admin-exams', title: 'Exam Controller', subtitle: 'Institutional exam planning and schedules.', breadcrumb: ['Academics', 'Exams'] },
  'page-admin-results': { id: 'page-admin-results', title: 'Academic Results', subtitle: 'School-wide result sheets and transcripts.', breadcrumb: ['Academics', 'Results'] },
  'page-admin-attendance-student': { id: 'page-admin-attendance-student', title: 'Student Attendance Logs', subtitle: 'Global student attendance tracking.', breadcrumb: ['Operations', 'Attendance', 'Students'] },
  'page-admin-attendance-teacher': { id: 'page-admin-attendance-teacher', title: 'Teacher Attendance Logs', subtitle: 'Faculty and staff attendance tracking.', breadcrumb: ['Operations', 'Attendance', 'Teachers'] },
  'page-admin-attendance-reports': { id: 'page-admin-attendance-reports', title: 'Attendance Reports', subtitle: 'School-wide attendance analytics.', breadcrumb: ['Operations', 'Attendance', 'Reports'] },
  'page-admin-finance-structure': { id: 'page-admin-finance-structure', title: 'Fee Structure', subtitle: 'Define and manage fee components.', breadcrumb: ['Operations', 'Finance', 'Structure'] },
  'page-admin-finance-collect': { id: 'page-admin-finance-collect', title: 'Collect Fees', subtitle: 'Process new fee payments.', breadcrumb: ['Operations', 'Finance', 'Collect'] },
  'page-admin-finance-records': { id: 'page-admin-finance-records', title: 'Fee Records', subtitle: 'Transaction history and receipts.', breadcrumb: ['Operations', 'Finance', 'Records'] },
  'page-admin-finance-pending': { id: 'page-admin-finance-pending', title: 'Pending Dues', subtitle: 'Track and alert overdue fees.', breadcrumb: ['Operations', 'Finance', 'Pending'] },
  'page-admin-transport-routes': { id: 'page-admin-transport-routes', title: 'Transport Routes', subtitle: 'Manage school bus routes and stops.', breadcrumb: ['Operations', 'Transport', 'Routes'] },
  'page-admin-transport-vehicles': { id: 'page-admin-transport-vehicles', title: 'Vehicle Fleet', subtitle: 'Tracking and maintenance of school vehicles.', breadcrumb: ['Operations', 'Transport', 'Vehicles'] },
  'page-admin-transport-assign': { id: 'page-admin-transport-assign', title: 'Passenger List', subtitle: 'Assign students to specific routes.', breadcrumb: ['Operations', 'Transport', 'Assignments'] },
  'page-admin-reports-academic': { id: 'page-admin-reports-academic', title: 'Academic Reports', subtitle: 'Institutional performance metrics.', breadcrumb: ['Management', 'Reports', 'Academic'] },
  'page-admin-reports-attendance': { id: 'page-admin-reports-attendance', title: 'Attendance Reports', subtitle: 'Cross-functional attendance analysis.', breadcrumb: ['Management', 'Reports', 'Attendance'] },
  'page-admin-reports-financial': { id: 'page-admin-reports-financial', title: 'Financial Reports', subtitle: 'Revenue and collection analytics.', breadcrumb: ['Management', 'Reports', 'Financial'] },
  'page-staff': { id: 'page-staff', title: 'Staff Directory', subtitle: 'Manage administrative and support staff profiles.', breadcrumb: ['People', 'Staff'] },
  'page-student-schedule': { id: 'page-student-schedule', title: "My Today's Schedule", subtitle: 'Your daily classes and extracurricular activities.', breadcrumb: ['Dashboard', 'Schedule'] },
  'page-student-class-details': { id: 'page-student-class-details', title: 'Class Information', subtitle: 'Overview of your class and classmates.', breadcrumb: ['My Class', 'Details'] },
  'page-student-subjects': { id: 'page-student-subjects', title: 'My Subjects', subtitle: 'View your enrolled subjects and course materials.', breadcrumb: ['My Class', 'Subjects'] },
  'page-student-attendance-my': { id: 'page-student-attendance-my', title: 'My Attendance', subtitle: 'Track your daily attendance status.', breadcrumb: ['Attendance', 'My Status'] },
  'page-student-attendance-history': { id: 'page-student-attendance-history', title: 'Attendance Logs', subtitle: 'View your historical attendance records.', breadcrumb: ['Attendance', 'History'] },
  'page-student-results-exam': { id: 'page-student-results-exam', title: 'Examination Results', subtitle: 'Recent exam marks and performance data.', breadcrumb: ['Marks', 'Exam Results'] },
  'page-student-results-report': { id: 'page-student-results-report', title: 'Personal Report Card', subtitle: 'Download and view your term-end reports.', breadcrumb: ['Marks', 'Report Card'] },
  'page-super-overview': { id: 'page-super-overview', title: 'Platform Hub', subtitle: 'Global administration and system health overview.', breadcrumb: ['Platform', 'Dashboard', 'Overview'] },
  'page-system-stats': { id: 'page-system-stats', title: 'System Analytics', subtitle: 'In-depth server and infrastructure performance data.', breadcrumb: ['Platform', 'Dashboard', 'System Stats'] },
  'page-sa-all-schools': { id: 'page-sa-all-schools', title: 'Institute Directory', subtitle: 'Comprehensive list of all schools on the platform.', breadcrumb: ['Management', 'Schools', 'All Schools'] },
  'page-sa-add-school': { id: 'page-sa-add-school', title: 'Onboard School', subtitle: 'Register and configure a new educational institute.', breadcrumb: ['Management', 'Schools', 'Add School'] },
  'page-sa-school-details': { id: 'page-sa-school-details', title: 'School Dossier', subtitle: 'Detailed view of school configuration and usage.', breadcrumb: ['Management', 'Schools', 'Details'] },
  'page-sa-all-admins': { id: 'page-sa-all-admins', title: 'Admin Registry', subtitle: 'Global school administrators management.', breadcrumb: ['Management', 'Users', 'All Admins'] },
  'page-sa-all-teachers': { id: 'page-sa-all-teachers', title: 'Faculty Directory', subtitle: 'Global list of teachers across all institutes.', breadcrumb: ['Management', 'Users', 'All Teachers'] },
  'page-sa-all-students': { id: 'page-sa-all-students', title: 'Student Database', subtitle: 'Global student records management.', breadcrumb: ['Management', 'Users', 'All Students'] },
  'page-sa-all-plans': { id: 'page-sa-all-plans', title: 'Subscription Plans', subtitle: 'Manage available platform tiers and pricing.', breadcrumb: ['Subscriptions', 'Plans', 'All Plans'] },
  'page-sa-create-plan': { id: 'page-sa-create-plan', title: 'New Plan', subtitle: 'Design and launch a new subscription tier.', breadcrumb: ['Subscriptions', 'Plans', 'Create'] },
  'page-sa-payments': { id: 'page-sa-payments', title: 'Payment Stream', subtitle: 'Real-time incoming payment processing logs.', breadcrumb: ['Subscriptions', 'Billing', 'Payments'] },
  'page-sa-transactions': { id: 'page-sa-transactions', title: 'Ledger', subtitle: 'Global financial transaction history.', breadcrumb: ['Subscriptions', 'Billing', 'Transactions'] },
  'page-sa-invoices': { id: 'page-sa-invoices', title: 'Invoice Archive', subtitle: 'Generated billing documents for institutes.', breadcrumb: ['Subscriptions', 'Billing', 'Invoices'] },
  'page-sa-revenue-reports': { id: 'page-sa-revenue-reports', title: 'Revenue Analysis', subtitle: 'Global financial performance and growth metrics.', breadcrumb: ['System Control', 'Reports', 'Revenue'] },
  'page-sa-usage-reports': { id: 'page-sa-usage-reports', title: 'Platform Usage', subtitle: 'User engagement and feature adoption trends.', breadcrumb: ['System Control', 'Reports', 'Usage'] },
  'page-sa-platform-settings': { id: 'page-sa-platform-settings', title: 'System Config', subtitle: 'Core platform parameters and global settings.', breadcrumb: ['System Control', 'Settings', 'Platform Settings'] },
  'page-sa-roles-permissions': { id: 'page-sa-roles-permissions', title: 'Access Control', subtitle: 'Define global roles and permission hierarchies.', breadcrumb: ['System Control', 'Settings', 'Roles & Permissions'] },
  'page-sa-tickets': { id: 'page-sa-tickets', title: 'Support Hub', subtitle: 'Active institute and user support tickets.', breadcrumb: ['Support', 'Tickets'] },
  'page-sa-contact-requests': { id: 'page-sa-contact-requests', title: 'Partnership Leads', subtitle: 'Inquiries from new schools and partners.', breadcrumb: ['Support', 'Contact Requests'] },
};
