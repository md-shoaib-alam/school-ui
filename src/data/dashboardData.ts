// ─────────────────────────────────────────────
// Dashboard Mock Data — Single Source of Truth
// ─────────────────────────────────────────────

// ── Types ──────────────────────────────────

export interface SubMenuItem {
  label: string;
  targetPage: string;
}

export interface NavItem {
  id: string;
  icon: string;
  label: string;
  subItems?: SubMenuItem[];
  targetPage?: string; // for standalone links (no submenu)
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export interface MetricCard {
  id: string;
  label: string;
  value: string;
  icon: string;
  trend?: {
    direction: 'up' | 'down';
    text: string;
  };
  accentBorder?: string; // optional left-border color
}

export interface StudentRecord {
  id: string;
  name: string;
  avatar: string;
  grade: string;
  joinDate: string;
  status: 'Active' | 'Pending' | 'Inactive';
}

export interface NoticeItem {
  id: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
  postedBy: string;
  timeAgo: string;
}

export interface InvoiceRecord {
  id: string;
  date: string;
  invoiceId: string;
  amount: string;
  status: 'Paid' | 'Pending' | 'Overdue';
}

export interface PlanFeature {
  text: string;
}

export interface SubscriptionPlan {
  name: string;
  price: string;
  period: string;
  isCurrent: boolean;
  features: PlanFeature[];
}

export interface EnterprisePlan {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonColor: string;
}

export interface ProfileDropdownItem {
  icon: string;
  label: string;
  targetPage: string;
  isDanger?: boolean;
}

export interface UserProfile {
  name: string;
  role: string;
  email: string;
  avatar: string;
  status: 'online' | 'away' | 'offline';
}

export interface SchoolSettings {
  schoolName: string;
  contactNumber: string;
  portalUrl: string;
  portalSuffix: string;
  timezones: string[];
  selectedTimezone: string;
}

// ── Navigation Data ────────────────────────

export const navigationSections: NavSection[] = [
  {
    title: 'Administration',
    items: [
      {
        id: 'dashboard',
        icon: 'ph-squares-four',
        label: 'Dashboard',
        subItems: [
          { label: 'Overview', targetPage: 'page-overview' },
          { label: 'Analytics', targetPage: 'page-analytics' },
        ],
      },
      {
        id: 'people',
        icon: 'ph-users',
        label: 'People',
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
      },
    ],
  },
  {
    title: 'Communications',
    items: [
      {
        id: 'notice',
        icon: 'ph-megaphone',
        label: 'Notice Board',
        targetPage: 'page-notice',
      },
      {
        id: 'messages',
        icon: 'ph-chat-centered-dots',
        label: 'Messages',
        targetPage: 'page-messages',
      },
    ],
  },
];

// ── Profile Dropdown Items ─────────────────

export const profileDropdownItems: ProfileDropdownItem[] = [
  { icon: 'ph-user-circle', label: 'Edit Profile', targetPage: 'page-profile' },
  { icon: 'ph-credit-card', label: 'Subscription', targetPage: 'page-subscription' },
  { icon: 'ph-sliders', label: 'School Settings', targetPage: 'page-settings' },
];

// ── User Profile ───────────────────────────

export const currentUser: UserProfile = {
  name: 'Dr. Sarah Connor',
  role: 'School Principal',
  email: 'principal@springfieldhigh.edu',
  avatar: 'https://i.pravatar.cc/150?img=11',
  status: 'online',
};

// ── Overview Page Metrics ──────────────────

export const overviewMetrics: MetricCard[] = [
  {
    id: 'total-students',
    label: 'Total Students',
    value: '2,845',
    icon: 'ph-student',
    trend: { direction: 'up', text: '+12% from last year' },
  },
  {
    id: 'total-staff',
    label: 'Total Staff',
    value: '142',
    icon: 'ph-chalkboard-teacher',
    trend: { direction: 'up', text: '+3 new this month' },
  },
  {
    id: 'avg-attendance',
    label: 'Avg Attendance',
    value: '94.2%',
    icon: 'ph-calendar-check',
    trend: { direction: 'down', text: '-1.1% this week' },
  },
];

// ── Students Page Metrics ──────────────────

export const studentMetrics: MetricCard[] = [
  {
    id: 'active-enrollments',
    label: 'Active Enrollments',
    value: '2,810',
    icon: 'ph-student',
    accentBorder: 'var(--accent)',
  },
  {
    id: 'pending-transfers',
    label: 'Pending Transfers',
    value: '35',
    icon: 'ph-users',
    accentBorder: 'var(--danger)',
  },
];

// ── Student Records ────────────────────────

export const recentStudents: StudentRecord[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    avatar: 'https://i.pravatar.cc/150?img=33',
    grade: '10th Grade',
    joinDate: 'Oct 12, 2024',
    status: 'Active',
  },
  {
    id: '2',
    name: 'Mia Wong',
    avatar: 'https://i.pravatar.cc/150?img=47',
    grade: '8th Grade',
    joinDate: 'Oct 10, 2024',
    status: 'Active',
  },
];

// ── Analytics Page Metrics ─────────────────

export const analyticsMetrics: MetricCard[] = [
  {
    id: 'academic-growth',
    label: 'Academic Growth',
    value: '+8.4%',
    icon: 'ph-trend-up',
    trend: { direction: 'up', text: 'Annual Improvement' },
  },
  {
    id: 'staff-retention',
    label: 'Staff Retention',
    value: '98.2%',
    icon: 'ph-users',
    trend: { direction: 'up', text: 'Exceeding Benchmark' },
  },
];

// ── Gradebook Metrics ──────────────────────

export const gradebookMetrics: MetricCard[] = [
  {
    id: 'avg-gpa',
    label: 'Average GPA',
    value: '3.64',
    icon: 'ph-chart-bar',
  },
  {
    id: 'top-performers',
    label: 'Top Performers',
    value: '124',
    icon: 'ph-trophy',
  },
];

// ── Notice Board ───────────────────────────

export const notices: NoticeItem[] = [
  {
    id: '1',
    icon: 'ph-info',
    iconBg: 'var(--accent-glow)',
    iconColor: 'var(--accent)',
    title: 'Annual Sports Day 2024',
    description:
      'The annual sports day has been scheduled for next Friday. All classes will remain suspended for regular studies.',
    postedBy: 'Administration',
    timeAgo: '2 hours ago',
  },
  {
    id: '2',
    icon: 'ph-warning-circle',
    iconBg: 'rgba(239, 71, 111, 0.1)',
    iconColor: 'var(--danger)',
    title: 'Parent-Teacher Meeting (PTM)',
    description:
      'Grade 8-12 PTM is mandatory this Saturday. Please ensure attendance at the school auditorium.',
    postedBy: 'Principal Office',
    timeAgo: 'Yesterday',
  },
];

// ── Subscription Data ──────────────────────

export const currentPlan: SubscriptionPlan = {
  name: 'EduAdmin Professional',
  price: '$299',
  period: '/ month',
  isCurrent: true,
  features: [
    { text: 'Up to 5,000 Students' },
    { text: 'Unlimited Staff Accounts' },
    { text: 'Automated Gradebooks' },
    { text: '24/7 Priority Support' },
  ],
};

export const enterprisePlan: EnterprisePlan = {
  title: 'Enterprise Custom',
  subtitle: 'For large school districts.',
  buttonText: 'Contact Sales',
  buttonColor: '#f59e0b',
};

export const subscriptionDaysRemaining = 22;

// ── Invoice Data ───────────────────────────

export const invoices: InvoiceRecord[] = [
  {
    id: '1',
    date: 'Mar 12, 2024',
    invoiceId: '#EDU-8829-1',
    amount: '$299.00',
    status: 'Paid',
  },
  {
    id: '2',
    date: 'Feb 12, 2024',
    invoiceId: '#EDU-8829-0',
    amount: '$299.00',
    status: 'Paid',
  },
];

// ── School Settings ────────────────────────

export const schoolSettings: SchoolSettings = {
  schoolName: 'Springfield High School',
  contactNumber: '+1 (555) 012-3456',
  portalUrl: 'springfield.edu',
  portalSuffix: '.eduadmin.com',
  timezones: ['(GMT-05:00) Eastern Time', '(GMT-08:00) Pacific Time'],
  selectedTimezone: '(GMT-05:00) Eastern Time',
};

// ── Page Registry ──────────────────────────

export interface PageConfig {
  id: string;
  title: string;
  subtitle: string;
  breadcrumb: string[];
}

export const pages: Record<string, PageConfig> = {
  'page-overview': {
    id: 'page-overview',
    title: 'Welcome back, Sarah',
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
  'page-teachers': {
    id: 'page-teachers',
    title: 'Teaching Staff',
    subtitle: 'Manage teacher profiles, schedules, and assignments.',
    breadcrumb: ['Main Menu', 'People', 'Teachers Staff'],
  },
  'page-parents': {
    id: 'page-parents',
    title: 'Parent Portal',
    subtitle: 'Parent communication and access management.',
    breadcrumb: ['Main Menu', 'People', 'Parent Portal'],
  },
  'page-curriculum': {
    id: 'page-curriculum',
    title: 'Academic Curriculum',
    subtitle: 'Manage course structures and syllabus for the current session.',
    breadcrumb: ['Main Menu', 'Academics', 'Curriculum'],
  },
  'page-timetable': {
    id: 'page-timetable',
    title: 'Weekly Timetable',
    subtitle: 'Schedule classes, lab sessions, and auditorium bookings.',
    breadcrumb: ['Main Menu', 'Academics', 'Timetable Manager'],
  },
  'page-exams': {
    id: 'page-exams',
    title: 'Exam Controller',
    subtitle: 'Plan mid-term and final examinations.',
    breadcrumb: ['Main Menu', 'Academics', 'Exam Controller'],
  },
  'page-gradebook': {
    id: 'page-gradebook',
    title: 'Digital Gradebook',
    subtitle: 'Track student performance metrics and generate reports.',
    breadcrumb: ['Main Menu', 'Academics', 'Gradebook'],
  },
  'page-finance': {
    id: 'page-finance',
    title: 'Financial Hub',
    subtitle: 'Fee collection, payroll, and school expenses.',
    breadcrumb: ['Main Menu', 'Fees & Finance'],
  },
  'page-notice': {
    id: 'page-notice',
    title: 'Digital Notice Board',
    subtitle: 'Broadcast announcements to staff, students, and parents.',
    breadcrumb: ['Main Menu', 'Notice Board'],
  },
  'page-messages': {
    id: 'page-messages',
    title: 'Messages',
    subtitle: 'Internal messaging and communication hub.',
    breadcrumb: ['Main Menu', 'Messages'],
  },
  'page-profile': {
    id: 'page-profile',
    title: 'Admin Profile',
    subtitle: 'Manage your personal information and account security.',
    breadcrumb: ['Account', 'Edit Profile'],
  },
  'page-subscription': {
    id: 'page-subscription',
    title: 'Manage Subscription',
    subtitle: 'Upgrade your plan or manage billing preferences.',
    breadcrumb: ['Account', 'Subscription'],
  },
  'page-settings': {
    id: 'page-settings',
    title: 'School Settings',
    subtitle: 'Configure institutional branding and global preferences.',
    breadcrumb: ['Account', 'School Settings'],
  },
};
