import { useEffect, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import api from '../api';
import React from 'react';
function Dashboard({ role, title, description }) {
  const [message, setMessage] = useState('Loading protected data...');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api.get(`/${role}`)
      .then((response) => { if (active) setMessage(response.data.message); })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || 'Could not load dashboard data.');
          setMessage('');
        }
      });
    return () => { active = false; };
  }, [role]);

  return (
    <DashboardLayout title={title}>
      <div className="welcome-card">
        <div className="card-icon">✓</div>
        <h2>{description}</h2>
        <p>{message}</p>
        {error && <p className="error-message">{error}</p>}
        <span className="status-pill">Authenticated</span>
      </div>
    </DashboardLayout>
  );
}

export function AdminDashboard() {
  return <Dashboard role="admin" title="Admin dashboard" description="You have administrator access." />;
}
export function StaffDashboard() {
  return <Dashboard role="staff" title="Staff dashboard" description="Welcome to your staff workspace." />;
}
export function StudentDashboard() {
  return <Dashboard role="student" title="Student dashboard" description="Welcome to your student portal." />;
}
