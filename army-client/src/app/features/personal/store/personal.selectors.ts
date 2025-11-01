import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PersonalState } from './personal.state';
import { personAdapter } from './personal.reducer';

// Feature selector
export const selectPersonalState = createFeatureSelector<PersonalState>('personal');

// Entity selectors
const { selectIds, selectEntities, selectAll, selectTotal } = personAdapter.getSelectors();

// Select all persons
export const selectAllPersons = createSelector(selectPersonalState, selectAll);

// Select person entities
export const selectPersonEntities = createSelector(selectPersonalState, selectEntities);

// Select person ids
export const selectPersonIds = createSelector(selectPersonalState, selectIds);

// Select total persons count
export const selectPersonsTotal = createSelector(selectPersonalState, selectTotal);

// Select loading state
export const selectPersonsLoading = createSelector(
  selectPersonalState,
  (state: PersonalState) => state.loading
);

// Select error state
export const selectPersonsError = createSelector(
  selectPersonalState,
  (state: PersonalState) => state.error
);

// Select selected person id
export const selectSelectedPersonId = createSelector(
  selectPersonalState,
  (state: PersonalState) => state.selectedPersonId
);

// Select selected person
export const selectSelectedPerson = createSelector(
  selectPersonEntities,
  selectSelectedPersonId,
  (entities, selectedId) => selectedId ? entities[selectedId] : null
);

// Select person by id
export const selectPersonById = (id: number) => createSelector(
  selectPersonEntities,
  (entities) => entities[id]
);

// Select persons by rank
export const selectPersonsByRank = (rank: string) => createSelector(
  selectAllPersons,
  (persons) => persons.filter(person => person.rank === rank)
);

// Select persons by unit
export const selectPersonsByUnit = (unit: string) => createSelector(
  selectAllPersons,
  (persons) => persons.filter(person => person.unit === unit)
);

// Select loading status (for UI feedback)
export const selectPersonsLoadingStatus = createSelector(
  selectPersonsLoading,
  selectPersonsError,
  (loading, error) => ({
    loading,
    error,
    loaded: !loading && !error
  })
);
