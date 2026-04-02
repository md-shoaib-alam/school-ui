import PageHeader from '../../components/PageHeader';
import { gooeyToast } from 'goey-toast';

export default function AdminTeachers() {
  const teachers = [
    { id: '1', name: 'Dr. Sarah Smith', subject: 'Mathematics', class: 'Grade 12A', status: 'Active' },
    { id: '2', name: 'Prof. John Doe', subject: 'Calculus', class: 'Grade 11B', status: 'Away' },
    { id: '3', name: 'Mrs. Emily Brown', subject: 'Statistics', class: 'Grade 12C', status: 'Active' },
  ];

  return (
    <div className="space-y-8 animate-element mb-12">
      <PageHeader 
        title="Teaching Faculty" 
        subtitle="Manage teacher profiles, subject assignments, and class responsibilities."
        action={{ label: 'Add New Teacher', icon: 'ph-plus' }}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {teachers.map(teacher => (
          <div key={teacher.id} className="bg-bg-card border border-border rounded-3xl p-6 group hover:border-accent/40 shadow-xl shadow-black/10 transition-all">
            <div className="flex items-center justify-between gap-5 mb-6">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-border flex items-center justify-center text-accent text-2xl font-black">
                  {teacher.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{teacher.name}</h4>
                  <p className="text-text-muted text-xs font-bold uppercase tracking-wider">{teacher.subject}</p>
                </div>
              </div>
              <button 
                className="w-10 h-10 rounded-xl bg-bg-sidebar border border-border flex items-center justify-center text-text-muted hover:text-danger hover:border-danger/50 transition-all"
                onClick={() => gooeyToast.error(`Faculty Removed`)}
                title="Delete Teacher"
              >
                <i className="ph ph-trash text-lg" />
              </button>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-xs">
                <span className="text-text-muted font-bold">Assigned Class</span>
                <span className="text-white font-bold">{teacher.class}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-text-muted font-bold">Account Status</span>
                <span className={teacher.status === 'Active' ? 'text-success font-bold' : 'text-warning font-bold'}>{teacher.status}</span>
              </div>
            </div>
            <button className="w-full py-3 rounded-2xl bg-bg-sidebar border border-border text-white text-xs font-bold hover:bg-accent hover:border-accent transition-all">Manage Profile</button>
          </div>
        ))}
      </div>
    </div>
  );
}
