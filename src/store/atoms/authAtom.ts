import { atom } from "recoil";

export type UserRole = "admin" | "USER";

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  partOf: string | null;
  isAuthenticated: boolean;
}

export const authState = atom<AuthState>({
  key: "AUTH_STATE",
  default: {
    accessToken: null,
    refreshToken: null,
    partOf: null,
    isAuthenticated: false,
    
  },
  
});

export const userRoleAtom = atom<UserRole>({
  key: "ROLE",
  default: "USER", 
});
