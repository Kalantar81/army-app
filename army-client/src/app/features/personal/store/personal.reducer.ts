import { createReducer, on } from '@ngrx/store';
import { EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { Person } from '../components/persons-list/persons-list.component';
import { PersonalState, initialPersonalState } from './personal.state';
import * as PersonalActions from './personal.actions';

export const personAdapter: EntityAdapter<Person> = createEntityAdapter<Person>();

const initialState: PersonalState = personAdapter.getInitialState(initialPersonalState);

export const personalReducer = createReducer(
  initialState,

  // Load Persons
  on(PersonalActions.loadPersons, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(PersonalActions.loadPersonsSuccess, (state, { persons }) => 
    personAdapter.setAll(persons, {
      ...state,
      loading: false,
      error: null
    })
  ),

  on(PersonalActions.loadPersonsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Create Person
  on(PersonalActions.createPerson, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(PersonalActions.createPersonSuccess, (state, { person }) =>
    personAdapter.addOne(person, {
      ...state,
      loading: false,
      error: null
    })
  ),

  on(PersonalActions.createPersonFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Update Person
  on(PersonalActions.updatePerson, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(PersonalActions.updatePersonSuccess, (state, { person }) =>
    personAdapter.updateOne(
      { id: person.id, changes: person },
      {
        ...state,
        loading: false,
        error: null
      }
    )
  ),

  on(PersonalActions.updatePersonFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Delete Person
  on(PersonalActions.deletePerson, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(PersonalActions.deletePersonSuccess, (state, { id }) =>
    personAdapter.removeOne(id, {
      ...state,
      loading: false,
      error: null
    })
  ),

  on(PersonalActions.deletePersonFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Delete Multiple Persons
  on(PersonalActions.deletePersons, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(PersonalActions.deletePersonsSuccess, (state, { ids }) =>
    personAdapter.removeMany(ids, {
      ...state,
      loading: false,
      error: null
    })
  ),

  on(PersonalActions.deletePersonsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Select Person
  on(PersonalActions.selectPerson, (state, { id }) => ({
    ...state,
    selectedPersonId: id
  })),

  // Clear Error
  on(PersonalActions.clearError, (state) => ({
    ...state,
    error: null
  }))
);
