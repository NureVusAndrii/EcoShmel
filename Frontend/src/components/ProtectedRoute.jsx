// src/components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!user.roles || !user.roles.includes('admin')) {
    localStorage.clear();
    return <Navigate to="/login?error=access_denied" replace />;
  }

  return children;
};

export default ProtectedRoute;