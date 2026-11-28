import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  googleLoginThunk,
  loginCredentialsThunk,
  loginDemoThunk,
  logout,
  signupUserThunk,
  switchActiveRole,
} from '@/store/slices/authSlice';
import type { UserRole } from '@/types/finance';

export function useAuth() {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, status, error } = useAppSelector((s) => s.auth);

  return {
    user,
    status,
    error,
    isAuthenticated,
    loginCredentials: (username: string, password: string) =>
      dispatch(loginCredentialsThunk({ username, password })),
    loginDemo: (role: UserRole) => dispatch(loginDemoThunk(role)),
    loginGoogle: (payload: { name: string; email: string; phone: string; role: UserRole }) =>
      dispatch(googleLoginThunk(payload)),
    signup: (payload: { name: string; email: string; phone: string; role: UserRole }) =>
      dispatch(signupUserThunk(payload)),
    switchRole: (role: UserRole) => dispatch(switchActiveRole(role)),
    signOut: () => dispatch(logout()),
  };
}
