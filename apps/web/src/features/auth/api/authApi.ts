import { apiSlice } from '@/store/apiSlice';
import type { User } from '@mytodo/shared-types';

interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest extends LoginRequest {}

interface SyncRequest {
  tasks: Array<{
    title: string;
    notes?: string;
    isPriority?: boolean;
    isCompleted?: boolean;
  }>;
}

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<{ success: boolean; data: { user: User } }, LoginRequest>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    register: builder.mutation<{ success: boolean; data: { user: User } }, RegisterRequest>({
      query: (credentials) => ({
        url: '/auth/register',
        method: 'POST',
        body: credentials,
      }),
    }),
    logout: builder.mutation<void, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
    }),
    getMe: builder.query<{ success: boolean; data: { user: User } }, void>({
      query: () => '/auth/me',
      providesTags: ['User'],
    }),
    syncTasks: builder.mutation<void, SyncRequest>({
      query: (body) => ({
        url: '/auth/sync',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useGetMeQuery,
  useSyncTasksMutation,
} = authApi;
