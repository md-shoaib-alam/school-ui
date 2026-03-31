import MetricCard from '../components/MetricCard';
import DataTable from '../components/DataTable';
import PageHeader from '../components/PageHeader';
import { studentMetrics, recentStudents } from '../data/dashboardData';
import type { StudentRecord } from '../data/dashboardData';

const columns = [
  {
    key: 'name',
    header: 'Name',
    render: (s: StudentRecord) => (
      <div className="student-cell">
        <img src={s.avatar} alt={s.name} />
        {s.name}
      </div>
    ),
  },
  {
    key: 'grade',
    header: 'Grade',
    render: (s: StudentRecord) => s.grade,
  },
  {
    key: 'joinDate',
    header: 'Join Date',
    render: (s: StudentRecord) => s.joinDate,
  },
  {
    key: 'status',
    header: 'Status',
    render: (s: StudentRecord) => (
      <span className={`status-badge ${s.status.toLowerCase()}`}>{s.status}</span>
    ),
  },
];

export default function StudentsPage() {
  return (
    <>
      <PageHeader
        title="Student Directory"
        subtitle="Manage enrollments, profiles, and academic records."
        action={{ label: 'Add Student', icon: 'ph-user-plus' }}
      />

      <div className="metrics-grid">
        {studentMetrics.map((metric) => (
          <MetricCard key={metric.id} data={metric} />
        ))}
      </div>

      <div className="card chart-card" style={{ minHeight: 400 }}>
        <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 16 }}>
          Recent Admissions
        </h3>
        <DataTable
          columns={columns}
          data={recentStudents}
          keyExtractor={(s) => s.id}
        />
      </div>
    </>
  );
}
