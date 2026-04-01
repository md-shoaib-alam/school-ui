import React from 'react';
import { 
  Users, 
  CreditCard, 
  School,
  FileText,
  TrendingUp,
  ArrowRight
} from 'lucide-react';

const SuperAdminOverview: React.FC = () => {
  const stats = [
    { label: 'Total Schools', value: '1,284', icon: <School size={20} className="text-blue-500" /> },
    { label: 'Total Users', value: '48,600', icon: <Users size={20} className="text-purple-500" /> },
    { label: 'Total Revenue', value: '$840,200', icon: <CreditCard size={20} className="text-green-500" /> },
    { label: 'Pending Support', value: '12', icon: <FileText size={20} className="text-orange-500" /> },
  ];

  const recentSchools = [
    { name: 'Heritage Academy', location: 'New York, USA', date: '2 hours ago' },
    { name: 'St. Mary\'s Secondary', location: 'London, UK', date: '5 hours ago' },
    { name: 'Dubai Global School', location: 'Dubai, UAE', date: '1 day ago' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-text-main">Dashboard Overview</h1>
        <button className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90">
          Generate Report
        </button>
      </div>

      {/* Basic Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="bg-bg-card border border-border p-6 rounded-xl flex items-center gap-4">
            <div className="p-3 bg-bg-hover rounded-lg">
              {s.icon}
            </div>
            <div>
              <p className="text-sm text-text-muted">{s.label}</p>
              <h3 className="text-xl font-bold text-text-main">{s.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Simple Growth Chart Placeholder */}
        <div className="bg-bg-card border border-border p-6 rounded-xl space-y-4">
          <h2 className="font-bold text-text-main">Platform Growth</h2>
          <div className="h-64 bg-bg-hover rounded-lg flex items-center justify-center text-text-muted">
            [ Growth Chart ]
          </div>
          <div className="flex justify-between text-sm">
            <div className="flex items-center gap-2">
              <TrendingUp size={16} className="text-success" />
              <span className="text-success font-medium">+15% this month</span>
            </div>
            <span className="text-text-muted italic">Last updated: Just now</span>
          </div>
        </div>

        {/* Recent Activity List */}
        <div className="bg-bg-card border border-border p-6 rounded-xl space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-bold text-text-main">Recent Schools</h2>
            <button className="text-sm text-accent hover:underline flex items-center gap-1">
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="divide-y divide-border">
            {recentSchools.map((school, i) => (
              <div key={i} className="py-4 flex justify-between items-center first:pt-0 last:pb-0">
                <div>
                  <h4 className="font-semibold text-text-main">{school.name}</h4>
                  <p className="text-xs text-text-muted">{school.location}</p>
                </div>
                <span className="text-xs text-text-muted">{school.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminOverview;
