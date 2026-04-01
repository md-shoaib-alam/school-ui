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
        allowedRoles: ['admin', 'teacher'],
        subItems: [
          { label: 'Students', targetPage: 'page-students' },
          { label: 'Teachers Staff', targetPage: 'page-teachers', allowedRoles: ['admin'] },
          { label: 'Parent Portal', targetPage: 'page-parents', allowedRoles: ['admin'] },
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
          { label: 'Homework', targetPage: 'page-homework' },
          { label: 'Assignments', targetPage: 'page-assignments' },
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
  'page-reports-student': { id: 'page-reports-student', title: 'Student Reports', subtitle: 'Comprehensive academic progress reports.', breadcrumb: ['Management', 'Reports', 'Students'] },
  'page-reports-attendance': { id: 'page-reports-attendance', title: 'Attendance Reports', subtitle: 'School-wide attendance analytics.', breadcrumb: ['Management', 'Reports', 'Attendance'] },
  'page-change-password': { id: 'page-change-password', title: 'Change Password', subtitle: 'Update your account security.', breadcrumb: ['Account', 'Security'] },
};
