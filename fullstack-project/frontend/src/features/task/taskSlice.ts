import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { apiClient } from '../../app/api/client';
import { TASK_ENDPOINTS } from '../../utils/constants';

export interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  due_date?: string;
  created_at: string;
  updated_at: string;
}

export interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  filter: 'all' | 'active' | 'completed';
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
  filter: 'all',
};

// Async Thunks
export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (completedFilter: 'all' | 'active' | 'completed', { rejectWithValue }) => {
    try {
      let endpoint = TASK_ENDPOINTS.LIST;
      if (completedFilter === 'active') {
        endpoint += '?completed=false';
      } else if (completedFilter === 'completed') {
        endpoint += '?completed=true';
      }
      return await apiClient.get<Task[]>(endpoint);
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to fetch tasks');
    }
  }
);

export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (taskData: { title: string; description?: string; due_date?: string }, { rejectWithValue }) => {
    try {
      return await apiClient.post<Task>(TASK_ENDPOINTS.CREATE, taskData);
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to create task');
    }
  }
);

export const toggleTaskCompletion = createAsyncThunk(
  'tasks/toggleTaskCompletion',
  async (task: Task, { rejectWithValue }) => {
    try {
      return await apiClient.put<Task>(TASK_ENDPOINTS.UPDATE(task.id), {
        completed: !task.completed,
      });
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to update task');
    }
  }
);

export const updateTaskDetails = createAsyncThunk(
  'tasks/updateTaskDetails',
  async (
    payload: { id: number; data: { title: string; description?: string; due_date?: string } },
    { rejectWithValue }
  ) => {
    try {
      return await apiClient.put<Task>(TASK_ENDPOINTS.UPDATE(payload.id), payload.data);
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to update task');
    }
  }
);

export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (id: number, { rejectWithValue }) => {
    try {
      await apiClient.delete(TASK_ENDPOINTS.DELETE(id));
      return id;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to delete task');
    }
  }
);

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<'all' | 'active' | 'completed'>) => {
      state.filter = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Tasks
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action: PayloadAction<Task[]>) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Create Task
      .addCase(createTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled, (state, action: PayloadAction<Task>) => {
        state.loading = false;
        state.tasks.unshift(action.payload); // Add new task at the top
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Toggle Task
      .addCase(toggleTaskCompletion.fulfilled, (state, action: PayloadAction<Task>) => {
        const index = state.tasks.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })
      
      // Update Task Details
      .addCase(updateTaskDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTaskDetails.fulfilled, (state, action: PayloadAction<Task>) => {
        state.loading = false;
        const index = state.tasks.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })
      .addCase(updateTaskDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Delete Task
      .addCase(deleteTask.fulfilled, (state, action: PayloadAction<number>) => {
        state.tasks = state.tasks.filter((t) => t.id !== action.payload);
      });
  },
});

export const { setFilter, clearError } = taskSlice.actions;
export default taskSlice.reducer;
