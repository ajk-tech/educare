
import { Navigate, useLocation } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { authState } from '../store/atoms/authAtom';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedTeam?: 'educareintegratedacademy' | 'educareguidance';
}

const ProtectedRoute = ({ children, allowedTeam }: ProtectedRouteProps) => {
  const auth = useRecoilValue(authState);
  const location = useLocation();

  if (!auth.isAuthenticated) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedTeam && auth.partOf !== allowedTeam) {
    // Redirect to appropriate dashboard based on team
    const redirectPath = auth.partOf === 'educareintegratedacademy' ? '/academy' : '/guidance';
    return <Navigate to={redirectPath} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
