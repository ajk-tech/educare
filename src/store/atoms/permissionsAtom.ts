import { selector } from "recoil";
import { userRoleAtom } from "./authAtom";

const rolePermissions: Record<string, string[]> = {
  admin: ["view_dashboard", "edit_users", "delete_posts"],
  editor: ["view_dashboard", "edit_posts"],
  viewer: ["view_dashboard"],
  guest: [],
};

export const userPermissionsSelector = selector({
  key: "userPermissions",
  get: ({ get }) => {
    const role = get(userRoleAtom);
    return rolePermissions[role] || [];
  },
});
