import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthState } from '../../models';

export const selectAuthState = createFeatureSelector<AuthState>('auth');

export const selectIsAuthenticated = createSelector(
  selectAuthState,
  (state) => state.isAuthenticated
);

export const selectCurrentUser = createSelector(
  selectAuthState,
  (state) => state.user
);

export const selectAuthToken = createSelector(
  selectAuthState,
  (state) => state.token
);

export const selectAuthLoading = createSelector(
  selectAuthState,
  (state) => state.loading
);

export const selectAuthError = createSelector(
  selectAuthState,
  (state) => state.error
);

export const selectUserRoles = createSelector(
  selectCurrentUser,
  (user) => user?.roles?.map(role => role.type) || []
);

export const selectUserPermissions = createSelector(
  selectCurrentUser,
  (user) => {
    if (!user?.roles) return [];
    return user.roles.flatMap(role => 
      role.permissions?.map(p => `${p.action}:${p.resource}`) || []
    );
  }
);
