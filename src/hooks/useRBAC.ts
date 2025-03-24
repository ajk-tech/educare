import { userPermissionsSelector } from './../store/atoms/permissionsAtom';
import { useRecoilValue } from "recoil";


export const useRBAC = () => {
  const permissions = useRecoilValue(userPermissionsSelector);
  const hasPermission = (permission: string) => {
    return permissions.includes(permission);
  };

  return { hasPermission };
};
