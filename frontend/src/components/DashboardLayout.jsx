import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../auth';

export default function DashboardLayout({ title, children }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <main className="dashboard-shell">
      <header className="topbar">
        <Link className="brand" to="/">Role<span>Access</span></Link>
        <div className="user-area">
          <span>{user.name} · {user.role}</span>
          <button className="button button-light" onClick={handleLogout}>Logout</button>
        </div>
      </header>
      <section className="dashboard-content">
        <p className="eyebrow">PROTECTED AREA</p>
        <h1>{title}</h1>
        {children}
      </section>
    </main>
  );
}
