import { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import { schoolSettings } from '../../data/dashboardData';

export default function SettingsPage() {
  const [settings, setSettings] = useState(schoolSettings);

  function update(field: keyof typeof schoolSettings, value: string) {
    setSettings((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <>
      <PageHeader
        title="School Settings"
        subtitle="Configure institutional branding and global preferences."
      />

      <div className="bg-bg-card border border-border rounded-2xl p-6">
        <h3 className="text-base font-medium mb-5">
          Institution Identity
        </h3>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
          <div>
            <div className="mb-5">
              <label className="block text-[13px] text-text-muted mb-2">School Name</label>
              <input
                type="text"
                className="w-full p-3 bg-bg-outer border border-border rounded-[10px] text-text-main text-sm outline-none transition-colors duration-200 focus:border-accent"
                value={settings.schoolName}
                onChange={(e) => update('schoolName', e.target.value)}
              />
            </div>
            <div className="mb-5">
              <label className="block text-[13px] text-text-muted mb-2">Contact Number</label>
              <input
                type="text"
                className="w-full p-3 bg-bg-outer border border-border rounded-[10px] text-text-main text-sm outline-none transition-colors duration-200 focus:border-accent"
                value={settings.contactNumber}
                onChange={(e) => update('contactNumber', e.target.value)}
              />
            </div>
          </div>
          <div>
            <div className="mb-5">
              <label className="block text-[13px] text-text-muted mb-2">Portal URL</label>
              <div className="flex">
                <input
                  type="text"
                  className="flex-1 p-3 bg-bg-outer border border-border rounded-l-[10px] rounded-r-none text-text-main text-sm outline-none transition-colors duration-200 focus:border-accent"
                  value={settings.portalUrl}
                  onChange={(e) => update('portalUrl', e.target.value)}
                />
                <span className="bg-border flex items-center px-4 rounded-r-[10px] text-[13px] text-text-muted">
                  {settings.portalSuffix}
                </span>
              </div>
            </div>
            <div className="mb-5">
              <label className="block text-[13px] text-text-muted mb-2">Timezone</label>
              <select
                className="w-full p-3 bg-bg-outer border border-border rounded-[10px] text-text-main text-sm outline-none"
                value={settings.selectedTimezone}
                onChange={(e) => update('selectedTimezone', e.target.value)}
              >
                {settings.timezones.map((tz) => (
                  <option key={tz}>{tz}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
