import { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import { adminUser as currentUser } from '../../data/adminData';

export default function ProfilePage() {
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);

  return (
    <>
      <PageHeader
        title="Admin Profile"
        subtitle="Manage your personal information and account security."
      />

      <div className="bg-bg-card border border-border rounded-2xl p-6 max-w-[600px]">
        {/* Avatar Section */}
        <div className="flex items-center gap-6 mb-8 pb-6 border-b border-border">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-20 h-20 rounded-[20px] border-4 border-border"
          />
          <div>
            <button className="bg-accent text-white border-none py-2 px-4 rounded-[10px] text-[13px] font-medium cursor-pointer flex items-center gap-2 transition-all duration-200 shadow-[0_4px_12px_var(--color-accent-glow)] hover:bg-[#4f46e5] hover:-translate-y-px">
              Update Avatar
            </button>
            <p className="text-[11px] text-text-muted mt-2">JPG or PNG, max 2MB.</p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-2 gap-4">
          <div className="mb-5">
            <label className="block text-[13px] text-text-muted mb-2">Full Name</label>
            <input
              type="text"
              className="w-full p-3 bg-bg-outer border border-border rounded-[10px] text-text-main text-sm outline-none transition-colors duration-200 focus:border-accent disabled:opacity-50"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="mb-5">
            <label className="block text-[13px] text-text-muted mb-2">Role</label>
            <input
              type="text"
              className="w-full p-3 bg-bg-outer border border-border rounded-[10px] text-text-main text-sm outline-none transition-colors duration-200 focus:border-accent disabled:opacity-50"
              value={currentUser.role}
              disabled
            />
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-[13px] text-text-muted mb-2">Email Address</label>
          <input
            type="email"
            className="w-full p-3 bg-bg-outer border border-border rounded-[10px] text-text-main text-sm outline-none transition-colors duration-200 focus:border-accent disabled:opacity-50"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button className="mt-3 bg-accent text-white border-none py-2.5 px-5 rounded-[10px] text-sm font-medium cursor-pointer flex items-center gap-2 transition-all duration-200 shadow-[0_4px_12px_var(--color-accent-glow)] hover:bg-[#4f46e5] hover:-translate-y-px">
          Save Profile
        </button>
      </div>
    </>
  );
}
