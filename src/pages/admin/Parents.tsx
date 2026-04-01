import PageHeader from '../../components/PageHeader';

export default function AdminParents() {
  const parents = [
    { id: '1', name: 'Robert Green', student: 'Alice Green (Grade 12A)', contact: 'robert.g@gmail.com', portalStatus: 'Active' },
    { id: '2', name: 'Linda White', student: 'Sarah White (Grade 11B)', contact: 'linda.w@gmail.com', portalStatus: 'Invited' },
    { id: '3', name: 'Michael Brown', student: 'Kevin Brown (Grade 12C)', contact: 'michael.b@gmail.com', portalStatus: 'Active' },
  ];

  return (
    <div className="space-y-8 animate-element mb-12">
      <PageHeader 
        title="Parent Portal Management" 
        subtitle="Manage guardian profiles, portal access invitations, and student-parent associations."
        action={{ label: 'Invite Parent', icon: 'ph-paper-plane' }}
      />

      <div className="bg-bg-card border border-border rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-sidebar/50 border-b border-border">
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Parent Name</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Associated Student</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Communication</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Portal Access</th>
                <th className="px-6 py-4 text-[11px] uppercase tracking-wider text-text-muted font-black">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {parents.map(parent => (
                <tr key={parent.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-accent/20 flex items-center justify-center text-accent text-xs font-black">
                        {parent.name.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-white">{parent.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap text-sm text-text-muted font-bold">{parent.student}</td>
                  <td className="px-6 py-5 whitespace-nowrap text-sm text-white font-bold">{parent.contact}</td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-wider ${
                      parent.portalStatus === 'Active' ? 'bg-success/10 border-success/30 text-success' : 'bg-warning/10 border-warning/30 text-warning'
                    }`}>{parent.portalStatus}</span>
                  </td>
                  <td className="px-6 py-5">
                    <button className="text-accent text-xs font-black hover:underline uppercase tracking-widest">Message</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
