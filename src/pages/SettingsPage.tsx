import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { schoolSettings } from '../data/dashboardData';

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

      <div className="card">
        <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 20 }}>
          Institution Identity
        </h3>

        <div className="settings-grid">
          <div>
            <div className="form-group">
              <label className="form-label">School Name</label>
              <input
                type="text"
                className="form-input"
                value={settings.schoolName}
                onChange={(e) => update('schoolName', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Contact Number</label>
              <input
                type="text"
                className="form-input"
                value={settings.contactNumber}
                onChange={(e) => update('contactNumber', e.target.value)}
              />
            </div>
          </div>
          <div>
            <div className="form-group">
              <label className="form-label">Portal URL</label>
              <div className="form-input-group">
                <input
                  type="text"
                  className="form-input"
                  value={settings.portalUrl}
                  onChange={(e) => update('portalUrl', e.target.value)}
                />
                <span className="input-suffix">{settings.portalSuffix}</span>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Timezone</label>
              <select
                className="form-select"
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
