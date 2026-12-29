import { apiSlice } from '@/store/apiSlice';

interface CreateTaskRequest {
  title: string;
  notes?: string;
  isPriority?: boolean;
}

interface UpdateTaskRequest {
  title?: string;
  notes?: string;
  isPriority?: boolean;
  isCompleted?: boolean;
}

interface CreateSubtaskRequest {
  title: string;
}

interface UpdateSubtaskRequest {
  title?: string;
  isCompleted?: boolean;
}

export const taskApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTasks: builder.query<any[], void>({
      query: () => '/tasks',
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }: any) => ({ type: 'Task' as const, id })),
              { type: 'Task', id: 'LIST' },
            ]
          : [{ type: 'Task', id: 'LIST' }],
      transformResponse: (response: any) => response?.data || response || [],
    }),
    getTask: builder.query<any, string>({
      query: (id) => `/tasks/${id}`,
      providesTags: (_, __, id) => [{ type: 'Task', id }],
      transformResponse: (response: any) => response?.data || response,
    }),
    createTask: builder.mutation<any, CreateTaskRequest>({
      query: (body) => ({
        url: '/tasks',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Task', id: 'LIST' }],
      transformResponse: (response: any) => response?.data || response,
    }),
    updateTask: builder.mutation<any, { id: string; data: UpdateTaskRequest }>({
      query: ({ id, data }) => ({
        url: `/tasks/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (_, __, { id }) => [{ type: 'Task', id }, { type: 'Task', id: 'LIST' }],
      transformResponse: (response: any) => response?.data || response,
    }),
    deleteTask: builder.mutation<void, string>({
      query: (id) => ({
        url: `/tasks/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Task', id: 'LIST' }],
    }),
    createSubtask: builder.mutation<any, { taskId: string; data: CreateSubtaskRequest }>({
      query: ({ taskId, data }) => ({
        url: `/tasks/${taskId}/subtasks`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: (_, __, { taskId }) => [{ type: 'Task', id: taskId }],
      transformResponse: (response: any) => response?.data || response,
    }),
    updateSubtask: builder.mutation<any, { id: string; data: UpdateSubtaskRequest }>({
      query: ({ id, data }) => ({
        url: `/subtasks/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: [{ type: 'Task', id: 'LIST' }],
      transformResponse: (response: any) => response?.data || response,
    }),
    deleteSubtask: builder.mutation<void, string>({
      query: (id) => ({
        url: `/subtasks/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Task', id: 'LIST' }],
    }),
  }),
});

export const {
  useGetTasksQuery,
  useGetTaskQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
  useCreateSubtaskMutation,
  useUpdateSubtaskMutation,
  useDeleteSubtaskMutation,
} = taskApi;
