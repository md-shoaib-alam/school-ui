export interface SubMenuItem {
  label: string;
  targetPage: string;
  allowedRoles?: string[];
  icon?: string;
}

export interface NavItem {
  id: string;
  icon: string;
  label: string;
  subItems?: SubMenuItem[];
  targetPage?: string;
  allowedRoles?: string[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
  allowedRoles?: string[];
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
  accentBorder?: string;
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

export interface ProfileDropdownItem {
  icon: string;
  label: string;
  targetPage: string;
  isDanger?: boolean;
  allowedRoles?: string[];
}

export interface UserProfile {
  name: string;
  role: string;
  email: string;
  avatar: string;
  status: 'online' | 'away' | 'offline';
}

export interface StudentRecord {
  id: string;
  name: string;
  avatar: string;
  grade: string;
  joinDate: string;
  status: 'Active' | 'Pending' | 'Inactive';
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

export interface CourseRecord {
  id: string;
  name: string;
  instructor: string;
  progress: number;
  grade: string;
}

export interface ClassSchedule {
  id: string;
  time: string;
  subject: string;
  room: string;
  type: string;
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

export interface SchoolSettings {
  schoolName: string;
  contactNumber: string;
  portalUrl: string;
  portalSuffix: string;
  timezones: string[];
  selectedTimezone: string;
}

export interface PageConfig {
  id: string;
  title: string;
  subtitle: string;
  breadcrumb: string[];
}

export interface CurriculumRecord {
  id: string;
  subject: string;
  grade: string;
  completion: number;
  lastUpdated: string;
}

export interface ExamRecord {
  id: string;
  subject: string;
  date: string;
  time: string;
  venue: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
}

export interface FinanceTransaction {
  id: string;
  studentName: string;
  type: 'Tuition' | 'Transport' | 'Library' | 'Admission' | 'Other';
  amount: string;
  date: string;
  status: 'Success' | 'Pending' | 'Failed';
}
