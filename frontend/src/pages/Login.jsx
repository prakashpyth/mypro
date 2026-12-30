import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { getHomeForRole } from '../auth';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await api.post('/auth/login', form);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate(getHomeForRole(response.data.user.role), { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to login. Check that the backend is running.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="logo-mark">RA</div>
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Sign in to your account</h1>
        <p className="muted">Your dashboard opens according to your assigned role.</p>
        <form onSubmit={submit}>
          <label>Email address</label>
          <input name="email" type="email" autoComplete="username" placeholder="you@example.com" value={form.email} onChange={update} required />
          <label>Password</label>
          <input name="password" type="password" autoComplete="current-password" placeholder="Enter password" value={form.password} onChange={update} required />
          {error && <p className="error-message">{error}</p>}
          <button className="button button-primary full-width" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
        </form>
        <p className="auth-footer">New student? <Link to="/register">Create an account</Link></p>
      </section>
    </main>
  );
}
