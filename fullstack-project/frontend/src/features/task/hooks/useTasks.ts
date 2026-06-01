import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../../../app/store';
import {
  fetchTasks,
  createTask,
  toggleTaskCompletion,
  updateTaskDetails,
  deleteTask,
  setFilter,
  clearError as clearTaskError,
} from '../taskSlice';
import type { Task } from '../taskSlice';

export const useTasks = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { tasks, loading, error, filter } = useSelector((state: RootState) => state.tasks);

  const getTasks = useCallback(
    (currentFilter: 'all' | 'active' | 'completed' = filter) => {
      dispatch(fetchTasks(currentFilter));
    },
    [dispatch, filter]
  );

  const addTask = useCallback(
    async (title: string, description?: string, due_date?: string) => {
      return dispatch(createTask({ title, description, due_date })).unwrap();
    },
    [dispatch]
  );

  const toggleComplete = useCallback(
    async (task: Task) => {
      return dispatch(toggleTaskCompletion(task)).unwrap();
    },
    [dispatch]
  );

  const editTask = useCallback(
    async (id: number, title: string, description?: string, due_date?: string) => {
      return dispatch(updateTaskDetails({ id, data: { title, description, due_date } })).unwrap();
    },
    [dispatch]
  );

  const removeTask = useCallback(
    async (id: number) => {
      return dispatch(deleteTask(id)).unwrap();
    },
    [dispatch]
  );

  const changeFilter = useCallback(
    (newFilter: 'all' | 'active' | 'completed') => {
      dispatch(setFilter(newFilter));
      dispatch(fetchTasks(newFilter));
    },
    [dispatch]
  );

  const clearError = useCallback(() => {
    dispatch(clearTaskError());
  }, [dispatch]);

  return {
    tasks,
    loading,
    error,
    filter,
    getTasks,
    addTask,
    toggleComplete,
    editTask,
    removeTask,
    changeFilter,
    clearError,
  };
};
export default useTasks;
