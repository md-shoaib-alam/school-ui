import type { MetricCard, NoticeItem, CourseRecord, UserProfile, ExamRecord, ClassSchedule, CurriculumRecord } from './types';

export const studentMetrics: MetricCard[] = [
  {
    id: 'my-attendance',
    label: 'My Attendance',
    value: '92.4%',
    icon: 'ph-calendar-check',
    trend: { direction: 'up', text: '+2% from last month' },
  },
  {
    id: 'my-grades',
    label: 'Overall Grade',
    value: 'A-',
    icon: 'ph-graduation-cap',
    trend: { direction: 'up', text: 'Improving' },
  },
  {
    id: 'assignments',
    label: 'Pending Tasks',
    value: '04',
    icon: 'ph-clipboard-text',
    accentBorder: 'var(--danger)',
  },
];

export const studentNotices: NoticeItem[] = [
  {
    id: 's1',
    icon: 'ph-book-open',
    iconBg: 'rgba(99, 102, 241, 0.1)',
    iconColor: 'var(--accent)',
    title: 'Mid-term Exams Schedule Out',
    description: 'The schedule for mid-term exams has been uploaded to the portal.',
    postedBy: 'Academic Cell',
    timeAgo: '1 hour ago',
  },
  {
    id: 's2',
    icon: 'ph-trophy',
    iconBg: 'rgba(245, 158, 11, 0.1)',
    iconColor: '#f59e0b',
    title: 'New Achievement Badge!',
    description: 'Congratulations! You have earned the "Perfect Attendance" badge.',
    postedBy: 'Admin',
    timeAgo: '5 hours ago',
  },
];

export const studentUser: UserProfile = {
  name: 'Noah Anderson',
  role: 'Grade 11 Student',
  email: 'noah.anderson@springfield.edu',
  avatar: 'https://i.pravatar.cc/150?img=12',
  status: 'online',
};

export const studentExams: ExamRecord[] = [
  { id: '1', subject: 'Advanced Mathematics', date: 'Apr 15, 2024', time: '09:00 AM', venue: 'Main Hall', status: 'Upcoming' },
  { id: '2', subject: 'Physics I', date: 'Apr 18, 2024', time: '01:30 PM', venue: 'Lab 1', status: 'Upcoming' },
];

export const studentTimetable: ClassSchedule[] = [
  { id: '1', time: '08:30 AM', subject: 'Mathematics', room: '302', type: 'Lecture' },
  { id: '2', time: '10:00 AM', subject: 'Geography', room: '105', type: 'Discussion' },
];

export const studentCurriculum: CurriculumRecord[] = [
  { id: 'sc1', subject: 'Mathematics', grade: 'Grade 11B', completion: 65, lastUpdated: 'Mar 28, 2024' },
  { id: 'sc2', subject: 'Physics I', grade: 'Grade 11B', completion: 42, lastUpdated: 'Mar 27, 2024' },
  { id: 'sc3', subject: 'English Lit.', grade: 'Grade 11B', completion: 88, lastUpdated: 'Mar 26, 2024' },
];

export const studentGradebook = [
  { subject: 'Mathematics', midTerm: 'A-', final: 'Pending', attendance: '94%' },
  { subject: 'Physics I', midTerm: 'B', final: 'Pending', attendance: '88%' },
  { subject: 'History', midTerm: 'A', final: 'Pending', attendance: '98%' },
];

export const studentCourses: CourseRecord[] = [
  { id: 'c1', name: 'Advanced Mathematics', instructor: 'Dr. Alan Turing', progress: 85, grade: 'A' },
  { id: 'c2', name: 'Physics I', instructor: 'Dr. Richard Feynman', progress: 72, grade: 'B+' },
  { id: 'c3', name: 'Modern History', instructor: 'Prof. Mary Beard', progress: 100, grade: 'A+' },
];
