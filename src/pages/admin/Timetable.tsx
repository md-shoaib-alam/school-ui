import PageHeader from '../../components/PageHeader';

export default function AdminTimetable() {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const times = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM'];

  return (
    <div className="space-y-8 animate-element mb-12">
      <PageHeader 
        title="Institutional Timetable" 
        subtitle="Global oversight of classes, teacher schedules, and classroom utilization."
        action={{ label: 'Generate Layout', icon: 'ph-magic-wand' }}
      />

      <div className="bg-bg-card border border-border rounded-[32px] overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="bg-bg-sidebar/50 border-b border-border">
                <th className="px-6 py-5 text-[11px] uppercase tracking-wider text-text-muted font-black border-r border-border">Time Slot</th>
                {days.map(day => (
                  <th key={day} className="px-6 py-5 text-[11px] uppercase tracking-wider text-text-muted font-black">{day}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {times.map(time => (
                <tr key={time} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-6 whitespace-nowrap text-xs font-black text-white/50 border-r border-border bg-bg-sidebar/20">{time}</td>
                  {days.map(day => (
                    <td key={day} className="px-5 py-5 whitespace-nowrap">
                      <div className="bg-bg-sidebar/40 border border-border/50 p-4 rounded-2xl group hover:border-accent/40 shadow-sm transition-all animate-fade-in relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-1 h-full bg-accent/20" />
                        <h4 className="text-white text-xs font-black leading-none mb-1.5 truncate tracking-tight uppercase tracking-wider group-hover:text-accent transition-colors">Mathematics</h4>
                        <p className="text-text-muted text-[10px] font-bold truncate tracking-widest leading-none">DR. SARAH • R-101</p>
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
