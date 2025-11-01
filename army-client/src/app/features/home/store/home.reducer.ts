import { createReducer, on } from '@ngrx/store';
import { HomeState, initialHomeState } from './home.state';
import * as HomeActions from './home.actions';

export const homeReducer = createReducer(
  initialHomeState,

  // Load Home Data
  on(HomeActions.loadHomeData, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(HomeActions.loadHomeDataSuccess, (state, { data }) => ({
    ...state,
    loading: false,
    error: null,
    // Add data to state as needed
  })),

  on(HomeActions.loadHomeDataFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Clear Error
  on(HomeActions.clearError, (state) => ({
    ...state,
    error: null
  }))
);
