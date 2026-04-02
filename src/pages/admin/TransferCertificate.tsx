import React from 'react';
import PageHeader from '../../components/PageHeader';

export default function TransferCertificatePage() {
  const dummyTCs = [
    {
      id: 'TC-2024-001',
      studentName: 'James Wilson',
      fatherName: 'Robert Wilson',
      motherName: 'Sarah Wilson',
      dob: '12-May-2008',
      classLeft: 'Grade 10A',
      admissionDate: '15-Apr-2019',
      leavingDate: '30-Mar-2024',
      reason: 'Relocation of family to another city',
      conduct: 'Excellent',
      result: 'Passed with Distinction',
      subjects: 'English, Math, Physics, Chemistry, Biology'
    },
    {
      id: 'TC-2024-002',
      studentName: 'Emily Chen',
      fatherName: 'David Chen',
      motherName: 'Lily Chen',
      dob: '05-Jan-2009',
      classLeft: 'Grade 9B',
      admissionDate: '20-Jun-2020',
      leavingDate: '28-Mar-2024',
      reason: 'Financial reasons',
      conduct: 'Very Good',
      result: 'Promoted to Grade 10',
      subjects: 'English, Math, History, Geography, Art'
    }
  ];

  const [selectedTC, setSelectedTC] = React.useState<any>(null);

  if (selectedTC) {
    return (
      <div className="py-4 space-y-6 animate-element">
        <div className="flex justify-between items-center mb-4">
          <button 
            onClick={() => setSelectedTC(null)}
            className="text-[10px] font-bold text-accent uppercase hover:underline"
          >
            ← Back to TC List
          </button>
          <button className="px-4 py-2 bg-text-main text-white text-[10px] font-bold uppercase rounded shadow hover:opacity-90">
             Print Official TC
          </button>
        </div>

        <div className="bg-white border-[3px] border-text-main p-12 max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
          {/* Watermark style background text or logo could go here */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
             <h1 className="text-9xl font-black -rotate-45 uppercase">Transfer Certificate</h1>
          </div>

          <div className="border-b-2 border-text-main pb-6 text-center space-y-2 mb-8">
             <h1 className="text-3xl font-black uppercase tracking-tighter">Modern International School</h1>
             <p className="text-xs font-bold uppercase text-text-muted italic">Affiliated to National Board of Secondary Education • School Code: 12345</p>
             <p className="text-[10px] font-bold uppercase text-text-muted tracking-widest">123 Education Lane, Knowledge City, State - 54321</p>
          </div>

          <div className="flex justify-between items-end border-b border-border pb-4 mb-8">
             <div>
                <p className="text-[10px] font-black uppercase text-text-muted">Certificate No.</p>
                <p className="text-lg font-bold text-accent">{selectedTC.id}</p>
             </div>
             <div className="text-right">
                <p className="text-[10px] font-black uppercase text-text-muted">Date of Issue</p>
                <p className="text-lg font-bold">02-Apr-2024</p>
             </div>
          </div>

          <div className="space-y-6 text-sm relative">
             <p className="leading-loose">
                This is to certify that <span className="font-black border-b border-border px-2">{selectedTC.studentName}</span>, 
                son/daughter of <span className="font-black border-b border-border px-2">Mr. {selectedTC.fatherName}</span> and 
                <span className="font-black border-b border-border px-2">Mrs. {selectedTC.motherName}</span>, was admitted to 
                Modern International School on <span className="font-black border-b border-border px-2">{selectedTC.admissionDate}</span>.
             </p>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 mt-10">
                <div className="space-y-4">
                   <div className="border-b border-border pb-1">
                      <span className="text-[10px] font-black text-text-muted uppercase block">Date of Birth</span>
                      <span className="font-bold">{selectedTC.dob}</span>
                   </div>
                   <div className="border-b border-border pb-1">
                      <span className="text-[10px] font-black text-text-muted uppercase block">Class last studied</span>
                      <span className="font-bold">{selectedTC.classLeft}</span>
                   </div>
                   <div className="border-b border-border pb-1">
                      <span className="text-[10px] font-black text-text-muted uppercase block">Subjects Studied</span>
                      <span className="font-bold text-xs">{selectedTC.subjects}</span>
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="border-b border-border pb-1">
                      <span className="text-[10px] font-black text-text-muted uppercase block">Annual Examination Result</span>
                      <span className="font-bold italic text-accent">{selectedTC.result}</span>
                   </div>
                   <div className="border-b border-border pb-1">
                      <span className="text-[10px] font-black text-text-muted uppercase block">Reason for request TC</span>
                      <span className="font-bold">{selectedTC.reason}</span>
                   </div>
                   <div className="border-b border-border pb-1">
                      <span className="text-[10px] font-black text-text-muted uppercase block">General Conduct</span>
                      <span className="font-bold uppercase tracking-widest text-success">{selectedTC.conduct}</span>
                   </div>
                </div>
             </div>
          </div>

          <div className="mt-24 flex justify-between pt-12 border-t border-border">
             <div className="text-center w-40">
                <div className="h-1 bg-border w-full mb-2"></div>
                <p className="text-[10px] font-black uppercase text-text-muted">Class Teacher</p>
             </div>
             <div className="text-center w-40">
                <div className="h-1 bg-border w-full mb-2"></div>
                <p className="text-[10px] font-black uppercase text-text-muted">Accountant</p>
             </div>
             <div className="text-center w-40">
                <div className="h-1 bg-border w-full mb-2"></div>
                <p className="text-[10px] font-black uppercase text-text-muted">Principal</p>
             </div>
          </div>
          
          <p className="text-[8px] text-center text-text-muted font-bold uppercase mt-12 tracking-[0.2em] opacity-40">Generated by Antigravity School Management System</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-4 space-y-6">
      <PageHeader 
        title="Transfer Certificates (TC)"
        subtitle="Manage, issue, and print official student transfer certificates."
        action={{ label: 'Generate New TC', icon: 'ph-plus-circle' }}
      />

      <div className="bg-bg-card border border-border rounded-xl overflow-hidden shadow-sm">
         <div className="p-4 border-b border-border bg-bg-sidebar/20 flex justify-between items-center">
            <h3 className="text-xs font-bold uppercase text-text-muted tracking-widest">Issued Certificates Registry</h3>
            <div className="relative group">
               <input 
                 type="text" 
                 placeholder="Search student by name or roll..."
                 className="bg-bg-sidebar border border-border px-4 py-1 rounded-full text-xs outline-none w-64 focus:border-accent transition-all"
               />
            </div>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
               <thead>
                  <tr className="border-b border-border bg-bg-sidebar/10">
                     <th className="p-4 text-[10px] font-black text-text-muted uppercase">Certificate ID</th>
                     <th className="p-4 text-[10px] font-black text-text-muted uppercase">Student Name</th>
                     <th className="p-4 text-[10px] font-black text-text-muted uppercase">Class Left</th>
                     <th className="p-4 text-[10px] font-black text-text-muted uppercase">Date Left</th>
                     <th className="p-4 text-[10px] font-black text-text-muted uppercase">Conduct</th>
                     <th className="p-4 text-right text-[10px] font-black text-text-muted uppercase">Action</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-border">
                  {dummyTCs.map(tc => (
                     <tr key={tc.id} className="hover:bg-bg-sidebar/5 transition-colors">
                        <td className="p-4 text-sm font-bold text-accent">{tc.id}</td>
                        <td className="p-4">
                           <div className="text-sm font-bold text-text-main">{tc.studentName}</div>
                           <div className="text-[10px] font-bold text-text-muted uppercase italic">F: {tc.fatherName}</div>
                        </td>
                        <td className="p-4 text-sm font-medium">{tc.classLeft}</td>
                        <td className="p-4 text-sm font-medium">{tc.leavingDate}</td>
                        <td className="p-4">
                           <span className="text-[10px] font-black text-success uppercase tracking-widest border border-success/30 px-2 py-0.5 rounded bg-success/5">{tc.conduct}</span>
                        </td>
                        <td className="p-4 text-right">
                           <button 
                             onClick={() => setSelectedTC(tc)}
                             className="text-[10px] font-bold text-accent uppercase hover:underline"
                           >
                              View Full Certificate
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
