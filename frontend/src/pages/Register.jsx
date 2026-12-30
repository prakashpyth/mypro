import React ,{ useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function update(event) { setForm({ ...form, [event.target.name]: event.target.value }); }

  async function submit(event) {
    event.preventDefault();
    setError(''); setMessage(''); setLoading(true);
    try {
      const response = await api.post('/auth/register', form);
      setMessage(response.data.message);
      setTimeout(() => navigate('/login'), 900);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally { setLoading(false); }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="logo-mark">RA</div>
        <p className="eyebrow">GET STARTED</p>
        <h1>Create student account</h1>
        <p className="muted">Public registration creates a student account.</p>
        <form onSubmit={submit}>
          <label>Full name</label>
          <input name="name" placeholder="Your name" value={form.name} onChange={update} required />
          <label>Email address</label>
          <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={update} required />
          <label>Password</label>
          <input name="password" type="password" minLength="6" placeholder="At least 6 characters" value={form.password} onChange={update} required />
          {error && <p className="error-message">{error}</p>}
          {message && <p className="success-message">{message}</p>}
          <button className="button button-primary full-width" disabled={loading}>{loading ? 'Creating...' : 'Create account'}</button>
        </form>
        <p className="auth-footer">Already registered? <Link to="/login">Sign in</Link></p>
      </section>
    </main>
  );
}
