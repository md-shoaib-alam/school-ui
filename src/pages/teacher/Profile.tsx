import { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import { teacherUser } from '../../data/teacherData';

export default function TeacherProfile() {
  const [activeTab, setActiveTab] = useState('Personal');

  return (
    <div className="space-y-8 animate-element pb-12">
      <PageHeader 
        title="Account Settings" 
        subtitle="Manage your professional profile, account security and notification preferences."
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="space-y-4">
          {['Personal', 'Academic Info', 'Credentials', 'Preferences'].map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-[14px] font-bold transition-all border ${
                activeTab === tab ? 'bg-bg-card border-border text-accent shadow-sm' : 'bg-transparent border-transparent text-text-muted hover:text-white'
              }`}
            >
              <i className={`ph ${
                tab === 'Personal' ? 'ph-user-circle' : 
                tab === 'Academic Info' ? 'ph-chalkboard-teacher' : 
                tab === 'Credentials' ? 'ph-shield-check' : 'ph-sliders-horizontal'
              } text-xl`} />
              {tab}
            </button>
          ))}
        </aside>

        <section className="md:col-span-3 space-y-8">
          <div className="bg-bg-card border border-border rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-12 opacity-5 -rotate-12 transition-transform group-hover:scale-110">
              <i className="ph ph-graduation-cap text-[140px]" />
            </div>

            <div className="flex items-center gap-8 mb-12 pb-8 border-b border-border/50 relative z-[1]">
              <div className="relative group/avatar">
                <img 
                  src={teacherUser.avatar} 
                  alt={teacherUser.name} 
                  className="w-24 h-24 rounded-3xl border-4 border-border/50 shadow-lg group-hover/avatar:border-accent group-hover/avatar:scale-105 transition-all duration-300" 
                />
                <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-accent text-white rounded-xl border-4 border-bg-card flex items-center justify-center text-xl shadow-lg hover:scale-110 active:scale-95 transition-all">
                  <i className="ph-bold ph-pencil-simple" />
                </button>
              </div>
              <div>
                <h3 className="text-2xl font-black text-white mb-2 leading-tight">{teacherUser.name}</h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-xl bg-bg-sidebar/50 border border-border text-[10px] font-bold text-accent uppercase tracking-widest">{teacherUser.role}</span>
                  <span className="text-text-muted text-xs font-bold flex items-center gap-1.5 ml-2">
                    <i className="ph ph-circle-fill text-success text-[8px]" /> Active 
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-[1]">
              <div className="space-y-3">
                <label className="text-xs font-bold text-text-muted uppercase tracking-widest px-1">Display Name</label>
                <input type="text" defaultValue={teacherUser.name} className="w-full bg-bg-sidebar/50 border border-border rounded-2xl px-5 py-4 text-sm text-white focus:ring-2 focus:ring-accent outline-none ring-1 ring-accent/10 transition-all font-bold" />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-text-muted uppercase tracking-widest px-1">Registered Email</label>
                <input type="email" defaultValue={teacherUser.email} className="w-full bg-bg-sidebar/50 border border-border rounded-2xl px-5 py-4 text-sm text-white focus:ring-2 focus:ring-accent outline-none ring-1 ring-accent/10 transition-all font-bold" />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-text-muted uppercase tracking-widest px-1">Contact Phone</label>
                <input type="text" defaultValue="+1 (555) 0123-456" className="w-full bg-bg-sidebar/30 border border-border rounded-2xl px-5 py-4 text-sm text-white focus:ring-2 focus:ring-accent outline-none transition-all font-medium" />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-text-muted uppercase tracking-widest px-1">Employee ID</label>
                <input type="text" disabled defaultValue="TCH-2024-001" className="w-full bg-bg-sidebar/30 border border-border rounded-2xl px-5 py-4 text-sm text-text-muted/60 focus:ring-2 focus:ring-accent outline-none transition-all font-bold cursor-not-allowed" />
              </div>
            </div>

            <div className="mt-12 flex justify-end gap-4 relative z-[1]">
              <button className="px-8 py-4 rounded-xl text-sm font-bold text-text-muted hover:text-white transition-colors">Discard</button>
              <button className="bg-accent text-white font-bold py-4 px-10 rounded-2xl text-sm shadow-xl shadow-accent/20 hover:scale-105 active:scale-95 transition-all">Save Changes</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
