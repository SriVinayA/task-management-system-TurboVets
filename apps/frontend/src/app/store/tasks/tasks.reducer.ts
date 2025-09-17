import { createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { Task, TaskStats } from '../../models';
import * as TasksActions from './tasks.actions';

export interface TasksState extends EntityState<Task> {
  loading: boolean;
  error: string | null;
  selectedTask: Task | null;
  stats: TaskStats | null;
}

export const adapter: EntityAdapter<Task> = createEntityAdapter<Task>();

export const initialState: TasksState = adapter.getInitialState({
  loading: false,
  error: null,
  selectedTask: null,
  stats: null,
});

export const tasksReducer = createReducer(
  initialState,
  
  on(TasksActions.loadTasks, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  
  on(TasksActions.loadTasksSuccess, (state, { tasks }) =>
    adapter.setAll(tasks, {
      ...state,
      loading: false,
      error: null,
    })
  ),
  
  on(TasksActions.loadTasksFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  
  on(TasksActions.loadTask, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  
  on(TasksActions.loadTaskSuccess, (state, { task }) =>
    adapter.upsertOne(task, {
      ...state,
      loading: false,
      error: null,
      selectedTask: task,
    })
  ),
  
  on(TasksActions.loadTaskFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  
  on(TasksActions.createTask, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  
  on(TasksActions.createTaskSuccess, (state, { task }) =>
    adapter.addOne(task, {
      ...state,
      loading: false,
      error: null,
    })
  ),
  
  on(TasksActions.createTaskFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  
  on(TasksActions.updateTask, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  
  on(TasksActions.updateTaskSuccess, (state, { task }) =>
    adapter.updateOne({ id: task.id, changes: task }, {
      ...state,
      loading: false,
      error: null,
      selectedTask: state.selectedTask?.id === task.id ? task : state.selectedTask,
    })
  ),
  
  on(TasksActions.updateTaskFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  
  on(TasksActions.deleteTask, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  
  on(TasksActions.deleteTaskSuccess, (state, { id }) =>
    adapter.removeOne(id, {
      ...state,
      loading: false,
      error: null,
      selectedTask: state.selectedTask?.id === id ? null : state.selectedTask,
    })
  ),
  
  on(TasksActions.deleteTaskFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  
  on(TasksActions.loadTaskStats, (state) => ({
    ...state,
    loading: true,
  })),
  
  on(TasksActions.loadTaskStatsSuccess, (state, { stats }) => ({
    ...state,
    stats,
    loading: false,
  })),
  
  on(TasksActions.loadTaskStatsFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false,
  })),
  
  on(TasksActions.clearError, (state) => ({
    ...state,
    error: null,
  })),
  
  on(TasksActions.setSelectedTask, (state, { task }) => ({
    ...state,
    selectedTask: task,
  }))
);
