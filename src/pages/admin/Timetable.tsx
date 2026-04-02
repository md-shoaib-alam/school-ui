import { useState } from 'react';
import PageHeader from '../../components/PageHeader';

export default function AdminTimetable() {
  const [selectedClass, setSelectedClass] = useState('Grade 10');
  const [selectedSection, setSelectedSection] = useState('A');
  const [viewType, setViewType] = useState<'table' | 'calendar'>('table');
  const [selectedDay, setSelectedDay] = useState('Thursday');

  const classes = ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
  const sections = ['A', 'B', 'C', 'D'];
  const days = [
    { name: 'Monday', label: 'Mon 30' },
    { name: 'Tuesday', label: 'Tue 31' },
    { name: 'Wednesday', label: 'Wed 01' },
    { name: 'Thursday', label: 'Thu 02' },
    { name: 'Friday', label: 'Fri 03' }
  ];
  const times = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM'];

  const getSubject = (time: string, day: string) => {
    const seed = (time.length + day.length + selectedClass.length + selectedSection.length) % 5;
    const subjects = [
      { name: 'Mathematics', teacher: 'Dr. Sarah', room: 'R-101', color: 'text-blue-400' },
      { name: 'Physics', teacher: 'Prof. James', room: 'L-204', color: 'text-green-400' },
      { name: 'History', teacher: 'Mr. Roberts', room: 'R-105', color: 'text-amber-400' },
      { name: 'Biology', teacher: 'Ms. Chen', room: 'S-302', color: 'text-rose-400' },
      { name: 'English', teacher: 'Mrs. Emily', room: 'R-102', color: 'text-purple-400' }
    ];
    return subjects[seed];
  };

  return (
    <div className="space-y-6 animate-element py-4">
      <PageHeader 
        title="Timetable Manager" 
        subtitle="Manage and view academic schedules."
        trailing={
          <div className="flex bg-bg-card border border-border rounded-lg p-1">
            <button 
              onClick={() => setViewType('table')}
              className={`px-4 py-1.5 rounded text-xs font-bold transition-all ${viewType === 'table' ? 'bg-accent text-white' : 'text-text-muted hover:bg-bg-sidebar'}`}
            >
              Table View
            </button>
            <button 
              onClick={() => setViewType('calendar')}
              className={`px-4 py-1.5 rounded text-xs font-bold transition-all ${viewType === 'calendar' ? 'bg-accent text-white' : 'text-text-muted hover:bg-bg-sidebar'}`}
            >
              Calendar View
            </button>
          </div>
        }
      />

      {/* Selectors */}
      <div className="flex flex-col md:flex-row gap-6 p-6 bg-bg-card border border-border rounded-xl">
        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted px-1">Grade</span>
          <div className="flex flex-wrap gap-2">
            {classes.map(cls => (
              <button
                key={cls}
                onClick={() => setSelectedClass(cls)}
                className={`px-3 py-1.5 rounded border text-xs font-medium transition-all ${
                  selectedClass === cls ? 'bg-accent border-accent text-white' : 'bg-transparent border-border text-text-muted hover:border-accent'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted px-1">Section</span>
          <div className="flex gap-2">
            {sections.map(sec => (
              <button
                key={sec}
                onClick={() => setSelectedSection(sec)}
                className={`w-9 h-9 rounded-md border text-xs font-medium flex items-center justify-center transition-all ${
                  selectedSection === sec ? 'bg-accent border-accent text-white' : 'bg-transparent border-border text-text-muted hover:border-accent'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>
        </div>
      </div>

      {viewType === 'table' ? (
        <div className="bg-bg-card border border-border rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-bg-sidebar/50 border-b border-border">
                  <th className="p-4 text-[10px] font-bold text-text-muted uppercase border-r border-border w-24">Time</th>
                  {days.map(day => (
                    <th key={day.name} className="p-4 text-[10px] font-bold text-text-muted uppercase text-center">{day.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {times.map(time => (
                  <tr key={time}>
                    <td className="p-4 text-[11px] font-medium text-text-muted border-r border-border bg-bg-sidebar/10">{time}</td>
                    {days.map(day => {
                      const sub = getSubject(time, day.name);
                      return (
                        <td key={day.name} className="p-2 min-w-[150px]">
                          <div className="p-3 bg-bg-sidebar/30 border border-border rounded-lg group hover:border-accent/50 transition-all">
                             <div className={`text-[11px] font-bold mb-1 ${sub.color}`}>{sub.name}</div>
                             <div className="text-[10px] text-text-muted">{sub.teacher} • {sub.room}</div>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
          {/* Real Calendar Grid Sidebar (LHS) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-bg-card border border-border rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-bold">April 2026</span>
                <div className="flex gap-2">
                  <button className="p-1.5 hover:bg-bg-sidebar rounded border border-border"><i className="ph ph-caret-left text-xs" /></button>
                  <button className="p-1.5 hover:bg-bg-sidebar rounded border border-border"><i className="ph ph-caret-right text-xs" /></button>
                </div>
              </div>
              
              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {['S','M','T','W','T','F','S'].map(d => (
                  <span key={d} className="text-[10px] font-bold text-text-muted">{d}</span>
                ))}
              </div>
              
              <div className="grid grid-cols-7 gap-1.5">
                {Array.from({ length: 31 }, (_, i) => {
                  const d = i + 1;
                  const isToday = d === 2;
                  const isSelected = (d === 2 && selectedDay === 'Thursday') || (d === 1 && selectedDay === 'Wednesday');
                  return (
                    <button
                      key={d}
                      onClick={() => setSelectedDay(d === 2 ? 'Thursday' : (d === 1 ? 'Wednesday' : 'Monday'))}
                      className={`h-9 w-full flex items-center justify-center rounded-lg text-xs font-bold transition-all ${
                        isSelected 
                        ? 'bg-accent text-white' 
                        : isToday ? 'border border-accent/40 text-accent' : 'hover:bg-bg-sidebar text-text-muted'
                      }`}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            </div>
            
            <div className="p-5 bg-accent/5 border border-accent/20 rounded-2xl">
               <h5 className="text-xs font-bold text-accent mb-2">Today's Focus</h5>
               <p className="text-[10px] text-text-muted leading-relaxed">You have 6 scheduled classes today. The next class (Mathematics) starts in 15 minutes.</p>
            </div>
          </div>

          {/* Detailed Daily List (RHS) */}
          <div className="lg:col-span-8 space-y-4">
             <div className="flex items-center justify-between mb-2 px-2">
                <h3 className="text-sm font-bold flex items-center gap-2">
                   <i className="ph-fill ph-calendar-check text-accent" />
                   Schedule for {selectedDay}, April {selectedDay === 'Thursday' ? '02' : '01'}
                </h3>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest bg-bg-card border border-border px-3 py-1 rounded-full">6 Classes</span>
             </div>

             <div className="space-y-4">
                {times.map((time, idx) => {
                   const sub = getSubject(time, selectedDay);
                   const isFirst = idx === 0;
                   return (
                     <div key={time} className="flex gap-4 group">
                        <div className="w-16 shrink-0 flex flex-col items-end pt-1">
                           <span className="text-[10px] font-bold text-text-main">{time.split(' ')[0]}</span>
                           <span className="text-[9px] font-bold text-text-muted uppercase">{time.split(' ')[1]}</span>
                        </div>
                        
                        <div className="relative flex-1 bg-bg-card border border-border rounded-2xl p-5 hover:border-accent/40 transition-all shadow-sm">
                           {isFirst && <div className="absolute top-0 right-0 px-3 py-1 bg-success/10 text-success text-[8px] font-black uppercase rounded-bl-xl border-l border-b border-success/20">Now Live</div>}
                           
                           <div className="flex flex-wrap items-center justify-between gap-4">
                              <div className="flex items-start gap-4">
                                 <div className={`w-12 h-12 rounded-xl bg-bg-sidebar border border-border flex items-center justify-center text-xl shrink-0 ${sub.color.replace('text-', 'bg-').replace('400', '400/10')}`}>
                                    <i className={`ph ph-${sub.name === 'Mathematics' ? 'calculator' : (sub.name === 'Physics' ? 'atom' : 'books')}`} />
                                 </div>
                                 <div>
                                    <div className="flex items-center gap-2 mb-1">
                                       <h4 className={`text-sm font-bold ${sub.color}`}>{sub.name}</h4>
                                       <span className="w-1 h-1 rounded-full bg-border" />
                                       <span className="text-[10px] font-bold text-text-muted italic">Lecture</span>
                                    </div>
                                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                                       <span className="text-[10px] text-text-muted flex items-center gap-1.5"><i className="ph ph-user text-xs" /> {sub.teacher}</span>
                                       <span className="text-[10px] text-text-muted flex items-center gap-1.5"><i className="ph ph-door text-xs" /> Room {sub.room}</span>
                                    </div>
                                 </div>
                              </div>
                              
                              <div className="flex flex-col items-end gap-2">
                                 <div className="text-[10px] font-bold text-text-main bg-bg-sidebar px-3 py-1.5 rounded-lg border border-border">
                                    {time} — {time.replace('00', '50')}
                                 </div>
                                 {!isFirst && <div className="text-[10px] font-bold text-text-muted/60 uppercase tracking-widest select-none">Upcoming</div>}
                              </div>
                           </div>
                        </div>
                     </div>
                   );
                })}
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
