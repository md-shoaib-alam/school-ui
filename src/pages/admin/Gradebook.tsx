import { useState } from 'react';
import MetricCard from '../../components/MetricCard';
import PageHeader from '../../components/PageHeader';
import { gradebookMetrics } from '../../data/adminData';
import type { MetricCard as MetricCardType } from '../../data/types';

export default function GradebookPage() {
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  const results = [
    { id: '1', roll: '2024-001', name: 'James Wilson', class: 'Grade 10A', total: '462/500', percent: '92.4%', grade: 'A+', status: 'Pass' },
    { id: '2', roll: '2024-002', name: 'Emily Chen', class: 'Grade 10A', total: '438/500', percent: '87.6%', grade: 'A', status: 'Pass' },
    { id: '3', roll: '2024-003', name: 'Sarah Miller', class: 'Grade 11B', total: '415/500', percent: '83.0%', grade: 'A', status: 'Pass' },
    { id: '4', roll: '2024-004', name: 'Robert Brown', class: 'Grade 12C', total: '388/500', percent: '77.6%', grade: 'B+', status: 'Pass' },
    { id: '5', roll: '2024-005', name: 'Michael Davis', class: 'Grade 9A', total: '210/500', percent: '42.0%', grade: 'D', status: 'Fail' },
  ];

  const subjectResults = [
    { name: 'Mathematics', marks: '95/100', grade: 'A+', remarks: 'Outstanding problem solving.' },
    { name: 'Physics', marks: '92/100', grade: 'A+', remarks: 'Strong theoretical grasp.' },
    { name: 'Chemistry', marks: '88/100', grade: 'A', remarks: 'Consistent performance.' },
    { name: 'English', marks: '94/100', grade: 'A+', remarks: 'Excellent essay writing.' },
    { name: 'Biology', marks: '93/100', grade: 'A+', remarks: 'Very attentive in labs.' },
  ];

  if (selectedStudent) {
    return (
      <div className="py-4 space-y-6 animate-element">
        <div className="bg-bg-card border border-border p-6 rounded-xl flex justify-between items-center">
          <div>
            <button 
              onClick={() => setSelectedStudent(null)}
              className="text-[10px] font-bold text-accent uppercase hover:underline mb-2 block"
            >
              ← Back to All Results
            </button>
            <h2 className="text-xl font-bold">{selectedStudent.name}</h2>
            <p className="text-xs text-text-muted font-bold uppercase">{selectedStudent.class} • Roll No: {selectedStudent.roll}</p>
          </div>
          <div className="text-right">
             <div className="text-2xl font-black text-accent">{selectedStudent.percent}</div>
             <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Cumulative average</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-bg-card border border-border rounded-xl overflow-hidden">
             <div className="p-4 border-b border-border bg-bg-sidebar/20">
               <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">Subject-wise Transcript</h3>
             </div>
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="border-b border-border bg-bg-sidebar/10">
                   <th className="p-4 text-[10px] font-bold text-text-muted uppercase">Subject</th>
                   <th className="p-4 text-[10px] font-bold text-text-muted uppercase text-center">Marks</th>
                   <th className="p-4 text-[10px] font-bold text-text-muted uppercase text-center">Grade</th>
                   <th className="p-4 text-[10px] font-bold text-text-muted uppercase">Teacher Remarks</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-border">
                 {subjectResults.map((sub, i) => (
                   <tr key={i} className="hover:bg-bg-sidebar/5">
                     <td className="p-4 text-sm font-bold">{sub.name}</td>
                     <td className="p-4 text-sm text-center">{sub.marks}</td>
                     <td className="p-4 text-sm text-center font-black text-accent">{sub.grade}</td>
                     <td className="p-4 text-xs text-text-muted italic">"{sub.remarks}"</td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
          
          <div className="space-y-6">
            <div className="bg-bg-card border border-border p-6 rounded-xl space-y-4">
               <h3 className="text-xs font-bold uppercase tracking-widest text-text-muted border-b border-border pb-3">Student Summary</h3>
               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-[10px] font-bold text-text-muted uppercase mb-1">Status</div>
                    <div className="text-xs font-bold text-success uppercase">{selectedStudent.status}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-text-muted uppercase mb-1">Rank</div>
                    <div className="text-xs font-bold text-text-main">Top 5%</div>
                  </div>
               </div>
               <button className="w-full bg-accent text-white py-3 rounded-lg text-xs font-bold hover:shadow-lg transition-all mt-4">Download PDF Transcript</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-4 space-y-6">
      <PageHeader
        title="Results Manager"
        subtitle="Manage and categorize institutional marks by class and academic performance."
        action={{ label: 'Export Results', icon: 'ph-download-simple' }}
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6">
        {gradebookMetrics.map((metric: MetricCardType) => (
          <MetricCard key={metric.id} data={metric} />
        ))}
      </div>

      <div className="border border-border rounded-lg bg-bg-card overflow-hidden shadow-sm mt-6">
        <div className="p-4 border-b border-border bg-bg-sidebar/20 flex justify-between items-center">
          <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">Consolidated Results - 2024</h3>
          <div className="flex gap-2">
             <button className="px-3 py-1 bg-bg-sidebar border border-border rounded text-[10px] font-bold">Term: Finals</button>
             <button className="px-3 py-1 bg-bg-sidebar border border-border rounded text-[10px] font-bold">Class: All</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="border-b border-border bg-bg-sidebar/10">
                <th className="p-4 text-xs font-bold text-text-muted uppercase tracking-wider">Roll No</th>
                <th className="p-4 text-xs font-bold text-text-muted uppercase tracking-wider">Student Name</th>
                <th className="p-4 text-xs font-bold text-text-muted uppercase tracking-wider text-center">Class</th>
                <th className="p-4 text-xs font-bold text-text-muted uppercase tracking-wider text-center">Total Marks</th>
                <th className="p-4 text-xs font-bold text-text-muted uppercase tracking-wider text-center">Percentage</th>
                <th className="p-4 text-xs font-bold text-text-muted uppercase text-center">Grade</th>
                <th className="p-4 text-xs font-bold text-text-muted uppercase text-center">Status</th>
                <th className="p-4 text-xs font-bold text-text-muted uppercase text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {results.map(res => (
                <tr key={res.id} className="hover:bg-bg-sidebar/10 transition-colors">
                  <td className="p-4 text-sm font-medium">{res.roll}</td>
                  <td className="p-4">
                    <div className="text-sm font-medium">{res.name}</div>
                  </td>
                  <td className="p-4 text-center">
                    <span className="text-[10px] font-bold uppercase py-1 px-2 border border-border rounded bg-bg-sidebar">{res.class}</span>
                  </td>
                  <td className="p-4 text-sm text-center">{res.total}</td>
                  <td className="p-4 text-sm text-center font-bold text-accent">{res.percent}</td>
                  <td className="p-4 text-sm text-center font-bold">{res.grade}</td>
                  <td className="p-4 text-center">
                    <span className={`text-[10px] font-black uppercase tracking-widest ${res.status === 'Pass' ? 'text-success' : 'text-danger'}`}>
                      {res.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                     <button 
                       onClick={() => setSelectedStudent(res)}
                       className="text-[10px] font-bold text-accent hover:underline uppercase"
                     >
                       Full Transcript
                     </button>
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
