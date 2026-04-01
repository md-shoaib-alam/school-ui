import React from 'react';
import { 
  Server, 
  Activity, 
  Database, 
  ShieldCheck, 
  Cpu, 
  Zap,
  Globe,
  HardDrive
} from 'lucide-react';

const SystemStats: React.FC = () => {
  const metrics = [
    { label: 'CPU Usage', value: '24%', status: 'Healthy', icon: <Cpu className="text-green-500" /> },
    { label: 'Memory', value: '4.2GB / 16GB', status: 'Optimal', icon: <Activity className="text-blue-500" /> },
    { label: 'Cloud Database', value: '18ms Latency', status: 'Excellent', icon: <Database className="text-purple-500" /> },
    { label: 'Uptime', value: '99.998%', status: 'Perfect', icon: <Globe className="text-green-400" /> },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-text-main tracking-tight flex items-center gap-2">
           <Zap className="text-accent" /> System Health & Infrastructure
        </h1>
        <p className="text-text-muted text-sm italic opacity-80">Real-time telemetry from node clusters and distributed databases.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <div key={i} className="bg-bg-sidebar border border-border p-5 rounded-2xl flex items-center gap-4 hover:border-accent/30 transition-all cursor-crosshair group">
            <div className="p-3 bg-white/5 rounded-xl group-hover:scale-110 transition-transform">
              {m.icon}
            </div>
            <div>
              <div className="text-xs text-text-muted uppercase tracking-widest font-bold">{m.label}</div>
              <div className="text-lg font-bold text-text-main">{m.value}</div>
              <div className="text-[10px] text-success font-bold mt-0.5">{m.status}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-bg-card border border-border p-6 rounded-3xl">
           <h3 className="text-md font-bold text-text-main mb-6 flex items-center justify-between">
              Nodes Distribution
              <span className="text-xs text-accent bg-accent/10 px-2 py-0.5 rounded-full">ACTIVE</span>
           </h3>
           <div className="space-y-6">
              {[
                { name: 'US-East Cluster (Primary)', load: 78, color: 'accent' },
                { name: 'EU-West Cluster (Replica)', load: 45, color: 'blue-500' },
                { name: 'Asia-Pacific Node (Edge)', load: 12, color: 'purple-500' },
              ].map((n, i) => (
                <div key={i} className="space-y-2">
                   <div className="flex justify-between text-xs font-bold text-text-muted uppercase tracking-tighter">
                      <span>{n.name}</span>
                      <span>{n.load}% LOAD</span>
                   </div>
                   <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <div 
                        className={`h-full bg-${n.color} transition-all duration-1000`} 
                        style={{ width: `${n.load}%` }}
                      ></div>
                   </div>
                </div>
              ))}
           </div>
        </div>

        <div className="bg-bg-card border border-border p-6 rounded-3xl flex flex-col justify-between">
           <div>
              <h3 className="text-md font-bold text-text-main mb-2">Platform Security Status</h3>
              <p className="text-xs text-text-muted mb-6">Automated threat detection and SSL certificate monitoring.</p>
           </div>
           
           <div className="flex items-center gap-6">
              <div className="flex-1 flex flex-col items-center p-4 bg-success/5 border border-success/20 rounded-2xl">
                 <ShieldCheck size={40} className="text-success mb-2" />
                 <span className="text-[10px] font-bold text-success uppercase tracking-widest">FIREWALL</span>
                 <span className="text-lg font-bold text-text-main">V4 ACTIVE</span>
              </div>
              <div className="flex-1 flex flex-col items-center p-4 bg-blue-500/5 border border-blue-500/20 rounded-2xl">
                 <HardDrive size={40} className="text-blue-500 mb-2" />
                 <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">STORAGE</span>
                 <span className="text-lg font-bold text-text-main">3.2 PB</span>
              </div>
           </div>
        </div>
      </div>
      
      <div className="bg-bg-placeholder h-40 border border-dashed border-border rounded-3xl flex flex-col items-center justify-center p-4 text-center opacity-40">
          <Server size={32} className="mb-2" />
          <p className="text-xs font-mono uppercase tracking-widest">Incoming Log Stream Placeholder</p>
      </div>
    </div>
  );
};

export default SystemStats;
