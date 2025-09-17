import { createReducer, on } from '@ngrx/store';
import { AuthState } from '../../models';
import * as AuthActions from './auth.actions';

export const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
  loading: false,
  error: null,
};

export const authReducer = createReducer(
  initialState,
  
  on(AuthActions.login, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  
  on(AuthActions.loginSuccess, (state, { response }) => ({
    ...state,
    isAuthenticated: true,
    user: response.user,
    token: response.access_token,
    loading: false,
    error: null,
  })),
  
  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    isAuthenticated: false,
    user: null,
    token: null,
    loading: false,
    error,
  })),
  
  on(AuthActions.register, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  
  on(AuthActions.registerSuccess, (state) => ({
    ...state,
    loading: false,
    error: null,
  })),
  
  on(AuthActions.registerFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  
  on(AuthActions.logout, () => initialState),
  
  on(AuthActions.clearError, (state) => ({
    ...state,
    error: null,
  })),
  
  on(AuthActions.loadStoredAuth, (state) => {
    const token = localStorage.getItem('access_token');
    const userStr = localStorage.getItem('current_user');
    
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        const payload = JSON.parse(atob(token.split('.')[1]));
        const isValid = payload.exp * 1000 > Date.now();
        
        if (isValid) {
          return {
            ...state,
            isAuthenticated: true,
            user,
            token,
          };
        }
      } catch {
        // Invalid token or user data
      }
    }
    
    return state;
  })
);
