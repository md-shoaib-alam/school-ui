import React from 'react';
import PageHeader from '../../components/PageHeader';
import { Layout, Globe, Image, Palette, Share2, Eye } from 'lucide-react';

export default function SchoolWebsitePage() {
  const [primaryColor, setPrimaryColor] = React.useState('#6366f1');
  const [selectedTemplate, setSelectedTemplate] = React.useState('Academy Classic');

  return (
    <div className="py-4 space-y-6 animate-fade-in text-text-main">
      <PageHeader 
        title="School Website Branding"
        subtitle="Manage your school's unique public identity and portal appearance."
        action={{ label: 'Publish Changes', icon: 'ph-paper-plane-tilt' }}
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-8 space-y-6">
           {/* Template Selector Section */}
           <div className="bg-bg-card border border-border rounded-2xl overflow-hidden shadow-sm shadow-black/5">
              <div className="px-6 py-4 border-b border-border bg-bg-sidebar/30 flex justify-between items-center">
                 <h3 className="text-xs font-black uppercase tracking-widest text-text-muted flex items-center gap-2">
                    <Layout size={14} className="text-accent" /> Active Template
                 </h3>
                 <span className="text-[10px] font-bold text-accent uppercase tracking-tighter">View All Templates</span>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                 {[
                   { name: 'Academy Classic', desc: 'Professional & Traditional', preview: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80' },
                   { name: 'Modern Tech Hub', desc: 'Minimal & Experimental', preview: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80' }
                 ].map(template => (
                   <div 
                     key={template.name}
                     onClick={() => setSelectedTemplate(template.name)}
                     className={`cursor-pointer rounded-xl border-2 transition-all overflow-hidden ${selectedTemplate === template.name ? 'border-accent shadow-lg shadow-accent/10' : 'border-border grayscale hover:grayscale-0 opacity-60 hover:opacity-100'}`}
                   >
                      <div className="h-32 bg-cover bg-center" style={{ backgroundImage: `url(${template.preview})` }} />
                      <div className="p-3 bg-bg-sidebar/50">
                         <p className="text-xs font-bold">{template.name}</p>
                         <p className="text-[9px] font-medium text-text-muted uppercase tracking-tight">{template.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           {/* Brand Customization */}
           <div className="bg-bg-card border border-border rounded-2xl p-8 space-y-8 animate-element shadow-sm shadow-black/5">
              <div className="flex justify-between items-center">
                 <h3 className="text-xs font-black uppercase tracking-widest text-text-muted">Institution Visual Identity</h3>
                 <div className="flex gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                    <div className="w-2.5 h-2.5 rounded-full bg-border" />
                    <div className="w-2.5 h-2.5 rounded-full bg-border" />
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                 <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-text-muted flex items-center gap-1.5"><Palette size={12} className="text-accent" /> Primary School Color</label>
                    <div className="flex gap-3">
                       <div className="w-14 h-12 rounded-xl shadow-inner border border-text-main/10" style={{ backgroundColor: primaryColor }} />
                       <input 
                         type="text" 
                         value={primaryColor} 
                         onChange={(e) => setPrimaryColor(e.target.value)}
                         className="flex-1 bg-bg-sidebar border border-border px-4 rounded-xl text-xs font-mono outline-none focus:border-accent transition-all" 
                       />
                    </div>
                    <p className="text-[9px] text-text-muted leading-relaxed font-medium">This color will be used for your school's website buttons, headers, and UI highlights.</p>
                 </div>

                 <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-text-muted flex items-center gap-1.5"><Image size={12} className="text-accent" /> Official School Logo</label>
                    <div className="w-full h-12 border border-dashed border-border rounded-xl flex items-center justify-center text-[9px] font-black uppercase text-text-muted cursor-pointer hover:border-accent transition-all bg-bg-sidebar/20 group">
                       <span className="group-hover:text-accent transition-colors">Choose New Asset File</span>
                    </div>
                    <p className="text-[9px] text-text-muted leading-relaxed font-medium">High-resolution PNG or SVG (Transparent recommended).</p>
                 </div>
              </div>

              <div className="pt-8 border-t border-border space-y-4">
                 <label className="text-[10px] font-black uppercase text-text-muted flex items-center gap-1.5"><Share2 size={12} className="text-accent" /> Connect Social Assets</label>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 bg-bg-sidebar/50 border border-border px-4 py-3 rounded-xl focus-within:border-accent group transition-all">
                       <Globe size={18} className="text-text-muted group-focus-within:text-accent opacity-50" />
                       <input type="text" placeholder="Facebook Profile Link" className="bg-transparent border-none outline-none text-xs flex-1" />
                    </div>
                    <div className="flex items-center gap-3 bg-bg-sidebar/50 border border-border px-4 py-3 rounded-xl focus-within:border-accent group transition-all">
                       <Globe size={18} className="text-text-muted group-focus-within:text-accent opacity-50" />
                       <input type="text" placeholder="Instagram Feed Link" className="bg-transparent border-none outline-none text-xs flex-1" />
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Live Preview Sidebar */}
        <div className="xl:col-span-4 space-y-6 flex flex-col pt-1">
           <div className="sticky top-4 space-y-6">
              <div className="bg-bg-card border border-border rounded-2xl p-6 space-y-6 shadow-xl shadow-black/10">
                 <h3 className="text-xs font-black uppercase tracking-widest text-text-muted flex items-center gap-2 border-b border-border pb-3">
                    <Eye size={14} className="text-accent" /> Live Portal Preview
                 </h3>
                 <div className="bg-bg-sidebar rounded-xl overflow-hidden border border-border aspect-square relative shadow-inner">
                    {/* Mock header */}
                    <div className="h-10 px-4 flex items-center justify-between shadow-sm z-10 relative bg-white">
                       <div className="w-6 h-6 rounded bg-gray-200" />
                       <div className="flex gap-2">
                          <div className="w-8 h-1 bg-gray-100" />
                          <div className="w-8 h-1 bg-gray-100" />
                       </div>
                    </div>
                    {/* Mock Body */}
                    <div className="p-4 space-y-4">
                       <div className="h-20 rounded-xl relative overflow-hidden" style={{ backgroundColor: primaryColor }}>
                          <div className="absolute inset-0 bg-black/10" />
                          <div className="p-3 text-white">
                             <div className="w-12 h-1 bg-white/20 mb-2" />
                             <div className="w-16 h-1 bg-white/20" />
                          </div>
                       </div>
                       <div className="grid grid-cols-2 gap-3">
                          <div className="h-16 bg-white border border-border rounded-xl" />
                          <div className="h-16 bg-white border border-border rounded-xl" />
                       </div>
                    </div>
                    {/* Floating Overlay Info */}
                    <div className="absolute inset-0 bg-transparent flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity backdrop-blur-[1px] bg-black/10">
                       <button className="px-6 py-2 bg-text-main text-white text-[10px] font-black uppercase rounded shadow-2xl tracking-widest">Open External Portal</button>
                    </div>
                 </div>
                 <div className="space-y-1.5">
                    <p className="text-[10px] font-black uppercase text-accent tracking-wider">Dynamic URL Endpoint</p>
                    <p className="text-xs text-text-main font-mono truncate bg-bg-sidebar p-3 rounded-lg border border-border">https://modern-intl.edu-portal.com</p>
                 </div>
              </div>

              <div className="p-6 bg-accent/[0.04] border border-accent/20 rounded-2xl group flex items-start gap-4 hover:bg-accent/[0.08] transition-all cursor-help">
                 <div className="p-2 bg-accent/10 rounded-lg text-accent">
                    <Globe size={18} />
                 </div>
                 <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-text-main mb-1">Custom Domain</h4>
                    <p className="text-[10px] font-bold text-text-muted leading-relaxed uppercase">Upgrade to a custom .com or .edu domain specifically for your institution.</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
