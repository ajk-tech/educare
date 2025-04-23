import { useRecoilValue } from 'recoil';
import { authState } from '../store/atoms/authAtom';

export const useAuth = () => {
  const auth = useRecoilValue(authState);
  
  return {
    isAuthenticated: auth.isAuthenticated,
    partOf: auth.partOf,
    accessToken: auth.accessToken,
    refreshToken: auth.refreshToken,
    isAcademyUser: auth.partOf === 'educareintegratedacademy',
    isGuidanceUser: auth.partOf === 'educareguidance',
  };
};