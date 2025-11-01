import { createFeatureSelector, createSelector } from '@ngrx/store';
import { HomeState } from './home.state';

// Feature selector
export const selectHomeState = createFeatureSelector<HomeState>('home');

// Select loading state
export const selectHomeLoading = createSelector(
  selectHomeState,
  (state: HomeState) => state.loading
);

// Select error state
export const selectHomeError = createSelector(
  selectHomeState,
  (state: HomeState) => state.error
);

// Select loading status (for UI feedback)
export const selectHomeLoadingStatus = createSelector(
  selectHomeLoading,
  selectHomeError,
  (loading, error) => ({
    loading,
    error,
    loaded: !loading && !error
  })
);
