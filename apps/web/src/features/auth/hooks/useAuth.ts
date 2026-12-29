import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useGetMeQuery, useLoginMutation, useRegisterMutation, useLogoutMutation } from '../api/authApi';
import { setUser, clearUser } from '../store/authSlice';

export function useAuth() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const auth = useAppSelector((state) => state.auth);
  const { data: meData, isLoading, error } = useGetMeQuery();
  const [login, { isLoading: isLoggingIn }] = useLoginMutation();
  const [register, { isLoading: isRegistering }] = useRegisterMutation();
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation();

  useEffect(() => {
    if (meData?.data.user) {
      dispatch(setUser(meData.data.user));
    } else if (error) {
      dispatch(clearUser());
    }
  }, [meData, error, dispatch]);

  const handleLogin = async (email: string, password: string) => {
    await login({ email, password }).unwrap();
    router.push('/tasks');
  };

  const handleRegister = async (email: string, password: string) => {
    await register({ email, password }).unwrap();
    router.push('/tasks');
  };

  const handleLogout = async () => {
    await logout();
    dispatch(clearUser());
    router.push('/');
  };

  return {
    user: auth.user,
    isAuthenticated: auth.isAuthenticated,
    isLoading: isLoading || isLoggingIn || isRegistering || isLoggingOut,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
  };
}
