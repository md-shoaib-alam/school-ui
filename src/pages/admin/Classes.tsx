import PageHeader from '../../components/PageHeader';

export default function AdminClasses() {
  const classes = [
    { id: '1', grade: 'Grade 12A', dept: 'Science', students: 42, capacity: 45, male: 22, female: 20, teacher: 'Dr. Sarah Smith', status: 'Active' },
    { id: '2', grade: 'Grade 11B', dept: 'Commerce', students: 38, capacity: 40, male: 18, female: 20, teacher: 'Prof. John Doe', status: 'Active' },
    { id: '3', grade: 'Grade 12C', dept: 'Arts', students: 35, capacity: 40, male: 15, female: 20, teacher: 'Mrs. Emily Brown', status: 'Active' },
    { id: '4', grade: 'Grade 10A', dept: 'Science', students: 44, capacity: 45, male: 24, female: 20, teacher: 'Mr. David Wilson', status: 'Upcoming' },
  ];

  return (
    <div className="py-4 space-y-6">
      <PageHeader 
        title="Classes" 
        subtitle="Manage academic grades and enrollment."
        action={{ label: 'Add Class', icon: 'ph-plus' }}
      />

      <div className="border border-border rounded-lg bg-bg-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-bg-sidebar/30">
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Grade</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Department</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase text-center">Enrollment</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase text-center">M / F</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Class Teacher</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Status</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {classes.map(cls => (
              <tr key={cls.id} className="hover:bg-bg-sidebar/10 transition-colors">
                <td className="p-4 text-sm font-medium">{cls.grade}</td>
                <td className="p-4 text-sm text-text-muted">{cls.dept}</td>
                <td className="p-4 text-sm text-center">{cls.students} / {cls.capacity}</td>
                <td className="p-4 text-sm text-center">{cls.male} / {cls.female}</td>
                <td className="p-4 text-sm text-text-muted">{cls.teacher}</td>
                <td className="p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider">{cls.status}</span>
                </td>
                <td className="p-4">
                  <div className="flex gap-3">
                    <button className="text-xs text-accent font-bold hover:underline">Edit</button>
                    <button className="text-xs text-text-muted font-bold hover:text-white">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
