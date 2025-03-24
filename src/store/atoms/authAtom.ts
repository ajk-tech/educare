import { atom } from "recoil";

export type UserRole = "admin" | "USER"

export const userRoleAtom = atom<UserRole>({
  key: "ROLE",
  default: "USER", 
});
