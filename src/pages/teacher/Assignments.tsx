import PageHeader from '../../components/PageHeader';
import { teacherAssignments } from '../../data/teacherData';

export default function TeacherAssignments() {
  return (
    <div className="space-y-8 animate-element">
      <PageHeader 
        title="Class Assignments" 
        subtitle="Create, distribute and grade coursework for your students."
        action={{ label: 'Create New Assignment', icon: 'ph-plus' }}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teacherAssignments.map((assignment) => (
          <div key={assignment.id} className="bg-bg-card border border-border hover:border-accent/40 rounded-2xl p-6 transition-all group">
            <div className="flex items-center justify-between mb-4">
              <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                assignment.status === 'Active' ? 'bg-success/10 text-success border border-success/20' :
                assignment.status === 'Pending Review' ? 'bg-warning/10 text-warning border border-warning/20' :
                'bg-muted/10 text-text-muted border border-border'
              }`}>
                {assignment.status}
              </span>
              <button className="text-text-muted hover:text-white transition-colors">
                <i className="ph ph-dots-three-outline-vertical" />
              </button>
            </div>
            
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-accent transition-colors">{assignment.title}</h3>
            <p className="text-sm text-text-muted mb-4 flex items-center gap-2">
              <i className="ph ph-book-open" /> {assignment.subject}
            </p>
            
            <div className="space-y-3 pt-4 border-t border-border/50">
              <div className="flex items-center justify-between text-xs">
                <span className="text-text-muted">Due Date:</span>
                <span className="text-white font-medium">{assignment.dueDate}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-text-muted">Submissions:</span>
                <span className="text-white font-medium">{assignment.submissions} / {assignment.total}</span>
              </div>
              <div className="w-full bg-bg-sidebar/50 h-1.5 rounded-full mt-2">
                <div 
                  className="bg-accent h-full rounded-full transition-all duration-1000" 
                  style={{ width: `${(assignment.submissions / assignment.total) * 100}%` }}
                />
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <button className="flex-1 bg-bg-sidebar hover:bg-bg-hover text-sm font-medium py-2 rounded-xl border border-border transition-colors">
                View Submissions
              </button>
              <button className="flex-1 bg-accent/10 hover:bg-accent/20 text-accent text-sm font-medium py-2 rounded-xl transition-colors">
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
