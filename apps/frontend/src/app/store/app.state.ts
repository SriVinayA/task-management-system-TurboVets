import { ActionReducerMap } from '@ngrx/store';
import { AuthState } from '../models';
import { TasksState } from './tasks/tasks.reducer';
import { authReducer } from './auth/auth.reducer';
import { tasksReducer } from './tasks/tasks.reducer';

export interface AppState {
  auth: AuthState;
  tasks: TasksState;
}

export const reducers: ActionReducerMap<AppState> = {
  auth: authReducer,
  tasks: tasksReducer,
};
