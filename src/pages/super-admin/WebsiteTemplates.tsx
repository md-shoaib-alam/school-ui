import React from 'react';
import PageHeader from '../../components/PageHeader';

export default function WebsiteTemplatesPage() {
  const templates = [
    { id: 1, name: 'Academy Classic', type: 'Education', status: 'Active', theme: 'Blue/White', lastUpdated: 'Mar 15, 2024' },
    { id: 2, name: 'Modern Tech Hub', type: 'High School', status: 'Active', theme: 'Dark Gradient', lastUpdated: 'Mar 20, 2024' },
    { id: 3, name: 'Elementary Bliss', type: 'Primary', status: 'Draft', theme: 'Vibrant Green', lastUpdated: 'Mar 10, 2024' },
    { id: 4, name: 'Executive Scholars', type: 'Boarding/University', status: 'Active', theme: 'Premium Black', lastUpdated: 'Jan 28, 2024' }
  ];

  const [activeTab, setActiveTab] = React.useState('all');

  return (
    <div className="py-4 space-y-6">
      <PageHeader 
        title="Website Templates"
        subtitle="Manage available school website and portal templates for the platform."
        action={{ label: 'Upload New Template', icon: 'ph-plus' }}
      />

      <div className="flex gap-4 border-b border-border pb-4">
        {['all', 'education', 'high school', 'primary'].map(tab => (
           <button 
             key={tab}
             onClick={() => setActiveTab(tab)}
             className={`text-[10px] font-black uppercase tracking-widest px-4 py-2 transition-all rounded ${activeTab === tab ? 'bg-accent text-white' : 'bg-bg-sidebar border border-border text-text-muted hover:border-accent'}`}
           >
             {tab}
           </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.filter(t => activeTab === 'all' || t.type.toLowerCase() === activeTab).map(template => (
          <div key={template.id} className="bg-bg-card border border-border rounded-xl overflow-hidden group hover:shadow-xl transition-all">
             <div className="h-48 bg-bg-sidebar/50 flex items-center justify-center relative overflow-hidden">
                {/* Mock preview background pattern */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--accent)_1px,_transparent_1px)] bg-[length:10px_10px]" />
                <div className="text-center p-4">
                   <div className="text-4xl text-accent mb-2">
                       <i className="ph-layout" />
                   </div>
                   <h4 className="font-bold text-xs uppercase tracking-widest text-text-muted opacity-50">Preview Thumbnail</h4>
                </div>
                <div className="absolute inset-0 bg-text-main/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="px-6 py-2 bg-accent text-white font-bold text-[10px] uppercase rounded-full shadow-lg">View Live Mockup</button>
                </div>
             </div>
             <div className="p-5 space-y-4">
                <div className="flex justify-between items-start">
                   <div>
                      <h3 className="font-bold text-lg">{template.name}</h3>
                      <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">{template.type}</p>
                   </div>
                   <span className={`text-[10px] font-black uppercase border px-2 py-0.5 rounded ${template.status === 'Active' ? 'text-success border-success/30' : 'text-text-muted border-border'}`}>
                      {template.status}
                   </span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-bold uppercase py-3 border-t border-border">
                   <span className="text-text-muted">Theme: <span className="text-text-main">{template.theme}</span></span>
                   <span className="text-text-muted">Updated: <span className="text-text-main">{template.lastUpdated}</span></span>
                </div>
                <div className="flex gap-2">
                   <button className="flex-1 py-2 bg-bg-sidebar border border-border text-[10px] font-bold uppercase rounded hover:bg-accent hover:text-white transition-all">Edit Layout</button>
                   <button className="px-3 py-2 bg-danger/10 border border-danger/20 text-danger text-[10px] font-bold uppercase rounded hover:bg-danger hover:text-white transition-all">Delete</button>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
