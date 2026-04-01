import type { MetricCard, NoticeItem, ClassSchedule, UserProfile, CurriculumRecord, ExamRecord } from './types';

export const teacherMetrics: MetricCard[] = [
  {
    id: 'active-classes',
    label: 'Active Classes',
    value: '06',
    icon: 'ph-chalkboard-teacher',
  },
  {
    id: 'total-students-managed',
    label: 'Total Students',
    value: '224',
    icon: 'ph-student',
  },
  {
    id: 'exam-results-pending',
    label: 'Exams to Grade',
    value: '42',
    icon: 'ph-files',
    accentBorder: 'var(--danger)',
  },
];

export const teacherNotices: NoticeItem[] = [
  {
    id: 't1',
    icon: 'ph-user-list',
    iconBg: 'rgba(99, 102, 241, 0.1)',
    iconColor: 'var(--accent)',
    title: 'Faculty Meeting at 4 PM',
    description: 'Mandatory faculty meeting regarding the new curriculum standards.',
    postedBy: 'Dean Office',
    timeAgo: '30 mins ago',
  },
  {
    id: 't2',
    icon: 'ph-clipboard-text',
    iconBg: 'rgba(239, 71, 111, 0.1)',
    iconColor: 'var(--danger)',
    title: 'Grade Submission Deadline',
    description: 'Please ensure all internal assessment grades are submitted.',
    postedBy: 'Registrar',
    timeAgo: '4 hours ago',
  },
];

export const teacherUser: UserProfile = {
  name: 'Prof. Julian Brooks',
  role: 'Mathematics Dept.',
  email: 'j.brooks@springfieldhr.com',
  avatar: 'https://i.pravatar.cc/150?img=60',
  status: 'online',
};

export const teacherCurriculum: CurriculumRecord[] = [
  { id: 'cur1', subject: 'Advanced Mathematics', grade: 'Grade 12A', completion: 74, lastUpdated: 'Mar 25, 2024' },
  { id: 'cur2', subject: 'Calculus I', grade: 'Grade 11B', completion: 45, lastUpdated: 'Mar 22, 2024' },
  { id: 'cur3', subject: 'Probability & Statistics', grade: 'Grade 12C', completion: 90, lastUpdated: 'Mar 20, 2024' },
];

export const teacherTimetable: ClassSchedule[] = [
  { id: 'tt1', time: '09:00 AM - 10:15 AM', subject: 'Advanced Math (Sec A)', room: 'Room 302', type: 'Lecture' },
  { id: 'tt2', time: '10:30 AM - 11:45 AM', subject: 'Calculus I (Sec B)', room: 'Lab 4', type: 'Practical' },
  { id: 'tt3', time: '01:00 PM - 02:15 PM', subject: 'Statistics (Sec C)', room: 'Room 105', type: 'Discussion' },
  { id: 'tt4', time: '02:30 PM - 03:45 PM', subject: 'Linear Algebra (Sec A)', room: 'Main Hall', type: 'Lecture' },
];

export const teacherExams: ExamRecord[] = [
  { id: 'ex1', subject: 'Mathematics Mid-term', date: 'Apr 15, 2024', time: '09:00 AM', venue: 'Main Auditorium', status: 'Upcoming' },
  { id: 'ex2', subject: 'Calculus Quiz 3', date: 'Apr 02, 2024', time: '11:15 AM', venue: 'Room 302', status: 'Upcoming' },
  { id: 'ex3', subject: 'Project Submission', date: 'Apr 10, 2024', time: '11:59 PM', venue: 'Online Portal', status: 'Upcoming' },
];

export const teacherGradebook = [
  { studentId: '1', name: 'Emma Wilson', grade: 'A', attendance: '98%', performance: 'Exemplary', lastExam: '94/100' },
  { studentId: '2', name: 'Noah Davis', grade: 'B+', attendance: '85%', performance: 'Steady', lastExam: '82/100' },
  { studentId: '3', name: 'Liam Smith', grade: 'A-', attendance: '92%', performance: 'Good', lastExam: '88/100' },
  { studentId: '4', name: 'Ava Miller', grade: 'A', attendance: '95%', performance: 'Very Good', lastExam: '91/100' },
];

export const teacherClasses: ClassSchedule[] = [
  { id: 'cl2', time: '11:15 AM', subject: 'Calculus I (Section B)', room: 'Lab 1', type: 'Practical' },
  { id: 'cl3', time: '02:00 PM', subject: 'Mathematics Seminar', room: 'Seminar Hall', type: 'Seminar' },
];

export const teacherAttendance = [
  { id: 'att1', studentId: '1', name: 'Emma Wilson', status: 'Present', date: '2024-04-01', class: 'Grade 12A - Math' },
  { id: 'att2', studentId: '2', name: 'Noah Davis', status: 'Late', date: '2024-04-01', class: 'Grade 12A - Math' },
  { id: 'att3', studentId: '3', name: 'Liam Smith', status: 'Absent', date: '2024-04-01', class: 'Grade 12A - Math' },
  { id: 'att4', studentId: '4', name: 'Ava Miller', status: 'Present', date: '2024-04-01', class: 'Grade 12A - Math' },
  { id: 'att5', studentId: '5', name: 'James Brown', status: 'Present', date: '2024-04-01', class: 'Grade 12A - Math' },
  { id: 'att6', studentId: '6', name: 'Sophia Garcia', status: 'Late', date: '2024-04-01', class: 'Grade 12A - Math' },
];

export const teacherAssignments = [
  { id: 'asgn1', title: 'Calculus Exercises Set 4', subject: 'Calculus I', dueDate: 'Apr 05, 2024', status: 'Pending Review', submissions: 18, total: 24 },
  { id: 'asgn2', title: 'Probability Theory Quiz', subject: 'Statistics', dueDate: 'Apr 08, 2024', status: 'Active', submissions: 0, total: 30 },
  { id: 'asgn3', title: 'Mid-term Project Proposal', subject: 'Advanced Math', dueDate: 'Apr 12, 2024', status: 'Draft', submissions: 0, total: 22 },
];

export const teacherStudentList = [
  { id: 's1', name: 'Emma Wilson', email: 'emma.w@school.com', grade: '12A', performance: 'Excellent', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: 's2', name: 'Noah Davis', email: 'noah.d@school.com', grade: '12A', performance: 'Good', avatar: 'https://i.pravatar.cc/150?img=2' },
  { id: 's3', name: 'Liam Smith', email: 'liam.s@school.com', grade: '12A', performance: 'Average', avatar: 'https://i.pravatar.cc/150?img=3' },
  { id: 's4', name: 'Ava Miller', email: 'ava.m@school.com', grade: '12A', performance: 'Good', avatar: 'https://i.pravatar.cc/150?img=4' },
  { id: 's5', name: 'James Brown', email: 'james.b@school.com', grade: '12A', performance: 'Excellent', avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 's6', name: 'Sophia Garcia', email: 'sophia.g@school.com', grade: '12A', performance: 'Good', avatar: 'https://i.pravatar.cc/150?img=6' },
];

