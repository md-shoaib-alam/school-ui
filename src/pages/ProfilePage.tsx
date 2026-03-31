import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { currentUser } from '../data/dashboardData';

export default function ProfilePage() {
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);

  return (
    <>
      <PageHeader
        title="Admin Profile"
        subtitle="Manage your personal information and account security."
      />

      <div className="card profile-card">
        {/* Avatar Section */}
        <div className="profile-header">
          <img src={currentUser.avatar} alt={currentUser.name} />
          <div>
            <button
              className="primary-btn"
              style={{ fontSize: 13, padding: '8px 16px' }}
            >
              Update Avatar
            </button>
            <p className="avatar-hint">JPG or PNG, max 2MB.</p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Role</label>
            <input
              type="text"
              className="form-input"
              value={currentUser.role}
              disabled
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input
            type="email"
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button className="primary-btn" style={{ marginTop: 12 }}>
          Save Profile
        </button>
      </div>
    </>
  );
}
