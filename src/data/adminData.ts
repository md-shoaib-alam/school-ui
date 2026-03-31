import type { MetricCard, UserProfile, StudentRecord, NoticeItem, InvoiceRecord, FinanceTransaction, CurriculumRecord, ExamRecord } from './types';

export const adminMetrics: MetricCard[] = [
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

export const adminUser: UserProfile = {
  name: 'Dr. Sarah Connor',
  role: 'School Principal',
  email: 'principal@springfieldhigh.edu',
  avatar: 'https://i.pravatar.cc/150?img=11',
  status: 'online',
};

export const adminNotices: NoticeItem[] = [
  {
    id: 'a1',
    icon: 'ph-info',
    iconBg: 'var(--accent-glow)',
    iconColor: 'var(--accent)',
    title: 'Annual Sports Day 2024',
    description: 'The annual sports day has been scheduled for next Friday. All classes will remain suspended.',
    postedBy: 'Administration',
    timeAgo: '2 hours ago',
  },
];

// ... rest of student metrics ...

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

// ... analytics and gradebook metrics ...

export const currentPlan = {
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

export const enterprisePlan = {
  title: 'Enterprise Custom',
  subtitle: 'For large school districts.',
  buttonText: 'Contact Sales',
  buttonColor: '#f59e0b',
};

export const subscriptionDaysRemaining = 22;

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

export const schoolSettings = {
  schoolName: 'Springfield High School',
  contactNumber: '+1 (555) 012-3456',
  portalUrl: 'springfield.edu',
  portalSuffix: '.eduadmin.com',
  timezones: ['(GMT-05:00) Eastern Time', '(GMT-08:00) Pacific Time'],
  selectedTimezone: '(GMT-05:00) Eastern Time',
};

export const financeMetrics: MetricCard[] = [
  {
    id: 'monthly-revenue',
    label: 'Monthly Revenue',
    value: '$142,850',
    icon: 'ph-currency-dollar',
    trend: { direction: 'up', text: '+8.4% from last month' },
  },
  {
    id: 'pending-fees',
    label: 'Pending Fees',
    value: '$24,400',
    icon: 'ph-clock-countdown',
    accentBorder: 'var(--danger)',
  },
  {
    id: 'operational-costs',
    label: 'Op. Expenses',
    value: '$68,200',
    icon: 'ph-trend-up',
    trend: { direction: 'down', text: '-2% reduction' },
  },
  {
    id: 'net-profit',
    label: 'Total Net Profit',
    value: '$74,650',
    icon: 'ph-wallet',
    trend: { direction: 'up', text: 'On track for Q1' },
  },
];

export const feeBreakdown = [
  { category: 'Tuition Fees', collected: '$98,000', pending: '$12,000', percentage: 89 },
  { category: 'Admission Fees', collected: '$24,500', pending: '$4,200', percentage: 85 },
  { category: 'Transport Fees', collected: '$12,850', pending: '$6,400', percentage: 66 },
  { category: 'Lab & Activity Fees', collected: '$7,500', pending: '$1,800', percentage: 80 },
];

export const expenseCategories = [
  { name: 'Staff Salaries', amount: '$42,000', color: 'var(--accent)' },
  { name: 'Maintenance', amount: '$12,500', color: '#f59e0b' },
  { name: 'Utilities', amount: '$8,200', color: '#10b981' },
  { name: 'Other', amount: '$5,500', color: '#6366f1' },
];

export const recentTransactions: FinanceTransaction[] = [
  { id: 'tx1', studentName: 'Emma Wilson', type: 'Tuition', amount: '$1,200', date: 'Mar 31, 2024', status: 'Success' },
  { id: 'tx2', studentName: 'Noah Davis', type: 'Tuition', amount: '$1,200', date: 'Mar 30, 2024', status: 'Success' },
  { id: 'tx3', studentName: 'Liam Smith', type: 'Transport', amount: '$150', date: 'Mar 30, 2024', status: 'Pending' },
  { id: 'tx4', studentName: 'Ava Miller', type: 'Admission', amount: '$2,500', date: 'Mar 29, 2024', status: 'Success' },
  { id: 'tx5', studentName: 'James Wilson', type: 'Library', amount: '$45', date: 'Mar 28, 2024', status: 'Success' },
  { id: 'tx6', studentName: 'Sophia Chen', type: 'Tuition', amount: '$1,200', date: 'Mar 28, 2024', status: 'Failed' },
  { id: 'tx7', studentName: 'Ethan Hunt', type: 'Other', amount: '$300', date: 'Mar 27, 2024', status: 'Success' },
  { id: 'tx8', studentName: 'Mia Wong', type: 'Tuition', amount: '$1,200', date: 'Mar 27, 2024', status: 'Pending' },
];

export const adminCurriculum: CurriculumRecord[] = [
  { id: 'ac1', subject: 'Total Courses', grade: 'All Grades', completion: 62, lastUpdated: 'Mar 31, 2024' },
  { id: 'ac2', subject: 'Math Dept.', grade: 'Grades 9-12', completion: 85, lastUpdated: 'Mar 30, 2024' },
  { id: 'ac3', subject: 'Science Dept.', grade: 'Grades 9-12', completion: 44, lastUpdated: 'Mar 29, 2024' },
];

export const adminExams: ExamRecord[] = [
  { id: 'ae1', subject: 'Session Final Exams', date: 'May 10, 2024', time: 'Multi-session', venue: 'Whole School', status: 'Upcoming' },
  { id: 'ae2', subject: 'Teacher Evaluations', date: 'Apr 20, 2024', time: '02:00 PM', venue: 'Admin Block', status: 'Upcoming' },
];

// Generate 55 Students for testing
export const recentStudents: StudentRecord[] = Array.from({ length: 55 }, (_, i) => ({
  id: `${i + 1}`,
  name: [
    'Emma Wilson', 'Liam Smith', 'Olivia Brown', 'Noah Davis', 'Ava Miller', 
    'James Wilson', 'Sophia Moore', 'Benjamin Taylor', 'Isabella Anderson', 'Lucas Thomas',
    'Mia Jackson', 'Alexander White', 'Charlotte Harris', 'Ethan Martin', 'Amelia Thompson',
    'Mason Garcia', 'Harper Martinez', 'Elijah Robinson', 'Evelyn Clark', 'Oliver Rodriguez',
    'Abigail Lewis', 'Jacob Lee', 'Emily Walker', 'Logan Hall', 'Elizabeth Allen',
    'Sebastian King', 'Sofia Wright', 'Jack Scott', 'Avery Green', 'Owen Baker',
    'Scarlett Adams', 'Theodore Nelson', 'Victoria Hill', 'Samuel Ramirez', 'Madison Campbell',
    'Henry Mitchell', 'Layla Roberts', 'Joseph Carter', 'Chloe Phillips', 'Jackson Evans',
    'Grace Turner', 'Daniel Torres', 'Zoey Parker', 'David Collins', 'Penelope Edwards',
    'Carter Stewart', 'Riley Flores', 'Wyatt Morris', 'Lily Nguyen', 'Jayden Murphy',
    'Nora Rivera', 'Gabriel Cook', 'Hazel Rogers', 'Julian Morgan', 'Ellie Peterson'
  ][i % 55],
  avatar: `https://i.pravatar.cc/150?img=${(i % 70) + 1}`,
  grade: `${(i % 6) + 7}th Grade`,
  joinDate: ['Oct 12, 2023', 'Nov 05, 2023', 'Jan 15, 2024', 'Feb 20, 2024', 'Mar 10, 2024'][i % 5],
  status: i % 10 === 0 ? 'Pending' : (i % 15 === 0 ? 'Inactive' : 'Active'),
}));
