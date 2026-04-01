import React from 'react';
import { 
  Plus, 
  CheckCircle, 
  CreditCard, 
  TrendingUp, 
  ArrowRight,
  Package
} from 'lucide-react';

export const AllPlans: React.FC = () => {
  const plans = [
    { title: 'Standard', price: '$49', period: 'mo/school', features: ['500 Pupils', 'Core Modules', 'Email Support'], color: 'blue', currentUsers: 482 },
    { title: 'Professional', price: '$249', period: 'mo/school', features: ['2000 Pupils', 'Advanced Analytics', 'Priority Support'], color: 'purple', currentUsers: 840, popular: true },
    { title: 'Enterprise', price: '$999', period: 'mo/school', features: ['Unlimited Pupils', '24/7 Support', 'Dedicated Manager'], color: 'indigo', currentUsers: 142 },
  ];

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-text-main">SaaS Tier Management</h1>
          <button className="flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-lg font-bold hover:opacity-90 transition-all">
             <Plus size={18} /> Design New Plan
          </button>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
             <div key={i} className={`bg-bg-card border ${plan.popular ? 'border-accent shadow-sm' : 'border-border'} rounded-xl p-8 flex flex-col relative`}>
                {plan.popular && (
                  <div className="absolute top-4 right-4 bg-accent text-white text-[10px] font-black py-1 px-4 rounded-full uppercase tracking-widest">Popular</div>
                )}
                <div className={`w-12 h-12 rounded-lg bg-bg-hover flex items-center justify-center mb-6`}>
                   <Package size={24} className={`text-accent`} />
                </div>
                <h3 className="text-xl font-bold text-text-main mb-1">{plan.title}</h3>
                <div className="flex items-baseline gap-1 mb-8 border-b border-border pb-4 w-full">
                   <span className="text-3xl font-black text-text-main">{plan.price}</span>
                   <span className="text-xs text-text-muted font-bold uppercase tracking-widest">{plan.period}</span>
                </div>
                <div className="space-y-4 mb-10 flex-1">
                   {plan.features.map((f, j) => (
                     <div key={j} className="flex items-center gap-3 text-sm text-text-main">
                        <CheckCircle size={16} className={`text-success`} /> {f}
                     </div>
                   ))}
                </div>
                <div className="pt-6 border-t border-border flex items-center justify-between">
                   <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Active Schools</span>
                      <span className="text-md font-bold text-text-main">{plan.currentUsers}</span>
                   </div>
                   <button className="p-3 bg-bg-hover rounded-lg text-text-muted hover:text-accent transition-all">
                      <ArrowRight size={18} />
                   </button>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};

export const Billing: React.FC = () => {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
           <h2 className="text-xl font-bold text-text-main flex items-center gap-2">
              <CreditCard className="text-accent" /> Billing & Payments
           </h2>
           <button className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-bold hover:shadow-xs transition-all">
                 Export Logs
           </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           <div className="lg:col-span-2 space-y-4">
              <div className="bg-bg-card border border-border rounded-xl overflow-hidden shadow-sm">
                 <table className="w-full text-left">
                    <thead>
                       <tr className="bg-bg-hover text-text-muted text-[10px] uppercase font-bold tracking-widest">
                          <th className="px-6 py-3">School Name</th>
                          <th className="px-6 py-3">Amount</th>
                          <th className="px-6 py-3">Status</th>
                          <th className="px-6 py-3">Date</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                       {[
                         { school: 'Heritage Academy', amount: '$499.00', status: 'PAID', date: 'March 28, 2024' },
                         { school: 'Trinity Prep', amount: '$249.00', status: 'PENDING', date: 'April 01, 2024' },
                         { school: 'Dubai Global', amount: '$999.00', status: 'PAID', date: 'March 25, 2024' },
                         { school: 'Oakwood Int', amount: '$499.00', status: 'OVERDUE', date: 'March 15, 2024' },
                       ].map((inv, i) => (
                         <tr key={i} className="hover:bg-bg-hover transition-all">
                            <td className="px-6 py-4 text-sm font-bold text-text-main">{inv.school}</td>
                            <td className="px-6 py-4 text-sm font-medium text-text-main">{inv.amount}</td>
                            <td className="px-6 py-4">
                               <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${
                                 inv.status === 'PAID' ? 'bg-success/10 text-success' : 
                                 inv.status === 'PENDING' ? 'bg-orange-500/10 text-orange-500' :
                                 'bg-danger/10 text-danger'
                               }`}>
                                  {inv.status}
                               </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-text-muted">{inv.date}</td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>
           
           <div className="space-y-6">
              <div className="p-8 bg-bg-card border border-border rounded-xl space-y-4 shadow-sm border-t-4 border-t-accent">
                 <h4 className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Avg Run Rate</h4>
                 <div className="text-4xl font-black text-text-main">$1,200,000</div>
                 <p className="text-xs font-bold text-success animate-pulse flex items-center gap-1"><TrendingUp size={14} /> +8.4% GROWTH</p>
                 <button className="w-full mt-4 py-3 bg-bg-hover text-text-main text-xs font-bold border border-border rounded-lg uppercase tracking-widest hover:bg-border transition-all">Generate Financial Breakdown</button>
              </div>
           </div>
        </div>
      </div>
    );
}
