import PageHeader from '../../components/PageHeader';

export default function AdminSections() {
  const sections = [
    { id: '1', name: 'Section A', grade: 'Grade 12', dept: 'Science', students: 22, capacity: 25, room: 'R-101', wing: 'North Wing', teacher: 'Dr. Sarah Smith' },
    { id: '2', name: 'Section B', grade: 'Grade 11', dept: 'Commerce', students: 24, capacity: 25, room: 'R-204', wing: 'East Wing', teacher: 'Prof. John Doe' },
    { id: '3', name: 'Section C', grade: 'Grade 12', dept: 'Arts', students: 18, capacity: 25, room: 'R-105', wing: 'South Wing', teacher: 'Mrs. Emily Brown' },
    { id: '4', name: 'Section A', grade: 'Grade 11', dept: 'Science', students: 25, capacity: 25, room: 'R-102', wing: 'North Wing', teacher: 'Mr. David Wilson' },
  ];

  return (
    <div className="py-4 space-y-6">
      <PageHeader 
        title="Sections" 
        subtitle="Manage classroom sections and assignments."
        action={{ label: 'Add Section', icon: 'ph-plus' }}
      />

      <div className="border border-border rounded-lg bg-bg-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-bg-sidebar/30">
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Section</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Parent Grade</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Room</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase text-center">Strength</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Teacher</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sections.map(sec => (
              <tr key={sec.id} className="hover:bg-bg-sidebar/10 transition-colors">
                <td className="p-4 text-sm font-medium">{sec.name} ({sec.dept})</td>
                <td className="p-4 text-sm text-text-muted">{sec.grade}</td>
                <td className="p-4 text-sm text-text-muted">{sec.room} ({sec.wing})</td>
                <td className="p-4 text-sm text-center">{sec.students} / {sec.capacity}</td>
                <td className="p-4 text-sm text-text-muted">{sec.teacher}</td>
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
