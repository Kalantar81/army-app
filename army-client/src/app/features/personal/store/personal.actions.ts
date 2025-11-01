import { createAction, props } from '@ngrx/store';
import { Person } from '../components/persons-list/persons-list.component';

// Load Persons Actions
export const loadPersons = createAction('[Personal] Load Persons');

export const loadPersonsSuccess = createAction(
  '[Personal] Load Persons Success',
  props<{ persons: Person[] }>()
);

export const loadPersonsFailure = createAction(
  '[Personal] Load Persons Failure',
  props<{ error: string }>()
);

// Create Person Actions
export const createPerson = createAction(
  '[Personal] Create Person',
  props<{ person: Omit<Person, 'id'> }>()
);

export const createPersonSuccess = createAction(
  '[Personal] Create Person Success',
  props<{ person: Person }>()
);

export const createPersonFailure = createAction(
  '[Personal] Create Person Failure',
  props<{ error: string }>()
);

// Update Person Actions
export const updatePerson = createAction(
  '[Personal] Update Person',
  props<{ person: Person }>()
);

export const updatePersonSuccess = createAction(
  '[Personal] Update Person Success',
  props<{ person: Person }>()
);

export const updatePersonFailure = createAction(
  '[Personal] Update Person Failure',
  props<{ error: string }>()
);

// Delete Person Actions
export const deletePerson = createAction(
  '[Personal] Delete Person',
  props<{ id: number }>()
);

export const deletePersonSuccess = createAction(
  '[Personal] Delete Person Success',
  props<{ id: number }>()
);

export const deletePersonFailure = createAction(
  '[Personal] Delete Person Failure',
  props<{ error: string }>()
);

// Delete Multiple Persons Actions
export const deletePersons = createAction(
  '[Personal] Delete Persons',
  props<{ ids: number[] }>()
);

export const deletePersonsSuccess = createAction(
  '[Personal] Delete Persons Success',
  props<{ ids: number[] }>()
);

export const deletePersonsFailure = createAction(
  '[Personal] Delete Persons Failure',
  props<{ error: string }>()
);

// Select Person Actions
export const selectPerson = createAction(
  '[Personal] Select Person',
  props<{ id: number | null }>()
);

// Clear Error Action
export const clearError = createAction('[Personal] Clear Error');
