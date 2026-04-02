import MetricCard from '../../components/MetricCard';
import DataTable from '../../components/DataTable';
import PageHeader from '../../components/PageHeader';
import { studentMetrics, recentStudents } from '../../data/adminData';
import type { StudentRecord, MetricCard as MetricCardType } from '../../data/types';
import { gooeyToast } from 'goey-toast';

const columns = [
  {
    key: 'name',
    header: 'Name',
    render: (s: StudentRecord) => (
      <div className="flex items-center gap-3">
        <img src={s.avatar} alt={s.name} className="w-8 rounded-lg" />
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
    render: (s: StudentRecord) => {
      const statusColors: Record<string, string> = {
        active: 'bg-[rgba(6,214,160,0.1)] text-success',
        pending: 'bg-[rgba(245,158,11,0.1)] text-[#f59e0b]',
        overdue: 'bg-[rgba(239,71,111,0.1)] text-danger',
      };
      return (
        <span className={`py-1 px-2 rounded-md text-xs ${statusColors[s.status.toLowerCase()] || ''}`}>
          {s.status}
        </span>
      );
    },
  },
  {
    key: 'actions',
    header: 'Actions',
    align: 'right' as const,
    render: (s: StudentRecord) => (
      <div className="flex justify-end gap-2">
        <button 
          className="p-1.5 hover:bg-bg-outer rounded-lg text-text-muted transition-colors"
          onClick={() => gooeyToast.info(`Editing ${s.name}`)}
        >
          <i className="ph ph-pencil-simple text-base" />
        </button>
        <button 
          className="p-1.5 hover:bg-danger/10 hover:text-danger rounded-lg text-text-muted transition-colors"
          onClick={() => gooeyToast.error(`Deleted ${s.name}`)}
        >
          <i className="ph ph-trash text-base" />
        </button>
      </div>
    ),
  },
];

export default function StudentsPage() {
  return (
    <>
      <PageHeader
        title="Student Directory"
        subtitle="Manage enrollments, profiles, and academic records."
        action={{ 
          label: 'Add Student', 
          icon: 'ph-user-plus',
          onClick: () => gooeyToast.success('Opening Enrollment Form')
        }}
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6 mb-6">
        {studentMetrics.map((metric: MetricCardType) => (
          <MetricCard key={metric.id} data={metric} />
        ))}
      </div>

      <div className="bg-bg-card border border-border rounded-2xl p-6 col-span-full flex flex-col min-h-[400px]">
        <h3 className="text-base font-medium mb-4">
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
