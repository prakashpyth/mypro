export function getHomeForRole(role) {
  if (role === 'admin') return '/admin';
  if (role === 'staff') return '/staff';
  return '/student';
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}
