import { createAction, props } from '@ngrx/store';
import { DashboardData } from './home.state';

// Load Dashboard Actions
export const loadDashboard = createAction('[Home] Load Dashboard');

export const loadDashboardSuccess = createAction(
  '[Home] Load Dashboard Success',
  props<{ dashboardData: DashboardData }>()
);

export const loadDashboardFailure = createAction(
  '[Home] Load Dashboard Failure',
  props<{ error: string }>()
);

// Refresh Dashboard Actions
export const refreshDashboard = createAction('[Home] Refresh Dashboard');

// Clear Error Action
export const clearError = createAction('[Home] Clear Error');
