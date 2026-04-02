import { useState } from 'react';
import PageHeader from '../../components/PageHeader';

export default function AdminExams() {
  const [showForm, setShowForm] = useState(false);
  const exams = [
    { id: '1', name: 'Algebra Final', class: 'Grade 10A', subject: 'Mathematics', date: '2024-05-12', time: '09:00 AM', room: 'Hall 1', proctor: 'Dr. Sarah', status: 'Upcoming' },
    { id: '2', name: 'Optics & Light', class: 'Grade 12C', subject: 'Physics', date: '2024-05-14', time: '10:30 AM', room: 'Lab 2', proctor: 'Prof. James', status: 'Upcoming' },
    { id: '3', name: 'Shakespeare Intro', class: 'Grade 11B', subject: 'English', date: '2024-05-15', time: '01:00 PM', room: 'Hall 3', proctor: 'Mrs. Emily', status: 'Scheduled' },
    { id: '4', name: 'Ancient History', class: 'Grade 9A', subject: 'History', date: '2024-04-20', time: '11:00 AM', room: 'R-105', proctor: 'Mr. Roberts', status: 'Completed' },
  ];

  return (
    <div className="py-4 space-y-6">
      <PageHeader 
        title="Exam Manager" 
        subtitle="Organize and categorize institutional exams by class and subject."
        action={{ 
          label: showForm ? 'Close Form' : 'Schedule New Exam', 
          icon: showForm ? 'ph-x' : 'ph-calendar-plus',
          onClick: () => setShowForm(!showForm)
        }}
      />

      {showForm && (
        <div className="p-6 bg-bg-card border border-accent/40 rounded-xl animate-fade-in shadow-lg">
          <h3 className="text-sm font-bold mb-4">New Examination Entry</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-text-muted uppercase">Exam Name</label>
              <input type="text" className="w-full bg-bg-sidebar border border-border p-2 rounded text-xs" placeholder="e.g. Mid-Term 1" />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-text-muted uppercase">Class</label>
              <select className="w-full bg-bg-sidebar border border-border p-2 rounded text-xs">
                <option>Grade 10A</option>
                <option>Grade 11B</option>
                <option>Grade 12C</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-text-muted uppercase">Subject</label>
              <input type="text" className="w-full bg-bg-sidebar border border-border p-2 rounded text-xs" placeholder="e.g. Physics" />
            </div>
            <div className="space-y-1.5 flex items-end">
              <button className="w-full bg-accent text-white py-2 rounded text-xs font-bold hover:shadow-lg transition-all">Record Exam</button>
            </div>
          </div>
        </div>
      )}

      <div className="border border-border rounded-lg bg-bg-card overflow-hidden">
        <div className="p-4 border-b border-border bg-bg-sidebar/20 flex justify-between items-center">
           <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">Master Exam List</h3>
           <div className="flex gap-2">
              <button className="px-3 py-1 bg-bg-sidebar border border-border rounded text-[10px] font-bold">Filter: Grade 10</button>
              <button className="px-3 py-1 bg-bg-sidebar border border-border rounded text-[10px] font-bold">Filter: Active</button>
           </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-bg-sidebar/30">
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Exam & Subject</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase text-center">Target Class</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Schedule</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Proctor & Room</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase">Status</th>
              <th className="p-4 text-xs font-bold text-text-muted uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {exams.map(exam => (
              <tr key={exam.id} className="hover:bg-bg-sidebar/10 transition-colors">
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold">{exam.name}</span>
                    <span className="text-[10px] text-accent uppercase font-bold tracking-widest">{exam.subject}</span>
                  </div>
                </td>
                <td className="p-4 text-center">
                  <span className="px-3 py-1 bg-bg-sidebar border border-border rounded text-[10px] font-bold uppercase">{exam.class}</span>
                </td>
                <td className="p-4 text-sm font-medium">
                   <div className="flex flex-col">
                    <span>{exam.date}</span>
                    <span className="text-[10px] text-text-muted uppercase font-bold">{exam.time}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{exam.proctor}</span>
                    <span className="text-[10px] text-text-muted uppercase font-bold">{exam.room}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${
                    exam.status === 'Completed' ? 'text-success' : (exam.status === 'Scheduled' ? 'text-text-muted' : 'text-accent')
                  }`}>{exam.status}</span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex gap-4 justify-end">
                    <button className="text-[10px] text-accent font-bold hover:underline uppercase">Edit</button>
                    <button className="text-[10px] text-text-muted font-bold hover:text-white uppercase">Notify</button>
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
