import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

interface PublicRouteProps {
  children: React.ReactNode;
}

const PublicRoute = ({ children }: PublicRouteProps) => {
  const { accessToken } = useAuthStore();

  if (accessToken) {
    return <Navigate to="/profile" replace />;
  }

  return <>{children}</>;
};

export default PublicRoute;