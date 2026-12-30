import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import { AdminDashboard, StaffDashboard, StudentDashboard } from './pages/Dashboards';
import React from 'react';
function Unauthorized() {
  return <main className="message-page"><div><p className="eyebrow">ACCESS DENIED</p><h1>403 — Unauthorized</h1><p>Your account does not have permission to view this page.</p><a href="/login">Return to login</a></div></main>;
}

function NotFound() {
  return <main className="message-page"><div><h1>404 — Page not found</h1><a href="/login">Go to login</a></div></main>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
        <Route element={<ProtectedRoute allowedRoles={['admin', 'staff']} />}>
          <Route path="/staff" element={<StaffDashboard />} />
        </Route>
        <Route element={<ProtectedRoute allowedRoles={['admin', 'staff', 'student']} />}>
          <Route path="/student" element={<StudentDashboard />} />
        </Route>
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
