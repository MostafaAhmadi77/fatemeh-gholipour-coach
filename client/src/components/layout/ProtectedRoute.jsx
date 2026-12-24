// Route guard: only lets in users with the given role, otherwise redirects to that role's own login page.
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export function ProtectedRoute({ role, children }) {
  const { session } = useAuth();
  const location = useLocation();

  if (!session || session.role !== role) {
    const loginPage = role === 'coach' ? '/login?role=coach' : '/login';
    return <Navigate to={loginPage} replace state={{ from: location.pathname }} />;
  }
  return children;
}
