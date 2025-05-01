import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

interface PartOfRouteProps {
  children: React.ReactNode;
  requiredPartOf: string;
}

const PartOfRoute = ({ children, requiredPartOf }: PartOfRouteProps) => {
  const { accessToken, partOf } = useAuthStore();

  // If not authenticated, redirect to login
  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  // If authenticated but wrong partOf, redirect to their correct home page
  if (partOf !== requiredPartOf) {
    const correctRoute = partOf === 'educareintegratedacademy' ? '/academy' : '/guidance';
    return <Navigate to={correctRoute} replace />;
  }

  // If authenticated and correct partOf, render the children
  return <>{children}</>;
};

export default PartOfRoute;