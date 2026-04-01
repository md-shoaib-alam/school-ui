import PageHeader from '../../components/PageHeader';
import { teacherStudentList } from '../../data/teacherData';

export default function TeacherStudents() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Student Directory" 
        subtitle="Manage and view academic record of students across all your assigned classes."
        action={{ label: 'Student Performance', icon: 'ph-chart-line-up' }}
      />

      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative group">
          <i className="ph ph-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent transition-colors" />
          <input 
            type="text" 
            placeholder="Search students by name or email..." 
            className="w-full bg-bg-card border border-border rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:ring-2 focus:ring-accent outline-none"
          />
        </div>
        <button className="bg-bg-card border border-border px-4 py-3 rounded-xl text-text-muted hover:border-accent/40 transition-colors">
          <i className="ph ph-funnel" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teacherStudentList.map((student) => (
          <div key={student.id} className="bg-bg-card border border-border hover:border-accent/40 rounded-2xl p-6 transition-all group">
            <div className="flex items-start gap-4">
              <img src={student.avatar} alt={student.name} className="w-16 h-16 rounded-xl border border-border hover:border-accent transition-colors" />
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white group-hover:text-accent transition-colors mb-0.5">{student.name}</h3>
                <p className="text-xs text-text-muted mb-2">{student.email}</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-0.5 rounded bg-bg-sidebar/50 text-[10px] font-bold text-white border border-border uppercase">{student.grade}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    student.performance === 'Excellent' ? 'text-success' :
                    student.performance === 'Good' ? 'text-accent' :
                    'text-warning'
                  }`}>
                    {student.performance}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-6">
              <button className="bg-bg-sidebar hover:bg-bg-hover text-xs font-medium py-2 rounded-xl border border-border transition-colors flex items-center justify-center gap-2">
                <i className="ph ph-envelope" /> Message
              </button>
              <button className="bg-accent/10 hover:bg-accent/20 text-accent text-xs font-medium py-2 rounded-xl transition-colors flex items-center justify-center gap-2">
                <i className="ph ph-user-circle" /> Full Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
