import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, mergeMap, catchError, delay } from 'rxjs/operators';
import * as PersonalActions from './personal.actions';
import { PersonalService } from '../services/personal.service';

@Injectable()
export class PersonalEffects {

  loadPersons$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PersonalActions.loadPersons),
      mergeMap(() =>
        this.personalService.getAllPersons().pipe(
          map(persons => PersonalActions.loadPersonsSuccess({ persons })),
          catchError(error => of(PersonalActions.loadPersonsFailure({ error: error.message })))
        )
      )
    )
  );

  createPerson$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PersonalActions.createPerson),
      mergeMap(action =>
        this.personalService.createPerson(action.person).pipe(
          map(person => PersonalActions.createPersonSuccess({ person })),
          catchError(error => of(PersonalActions.createPersonFailure({ error: error.message })))
        )
      )
    )
  );

  updatePerson$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PersonalActions.updatePerson),
      mergeMap(action =>
        this.personalService.updatePerson(action.person).pipe(
          map(person => PersonalActions.updatePersonSuccess({ person })),
          catchError(error => of(PersonalActions.updatePersonFailure({ error: error.message })))
        )
      )
    )
  );

  deletePerson$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PersonalActions.deletePerson),
      mergeMap(action =>
        this.personalService.deletePerson(action.id).pipe(
          map(() => PersonalActions.deletePersonSuccess({ id: action.id })),
          catchError(error => of(PersonalActions.deletePersonFailure({ error: error.message })))
        )
      )
    )
  );

  deletePersons$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PersonalActions.deletePersons),
      mergeMap(action =>
        this.personalService.deletePersons(action.ids).pipe(
          map(() => PersonalActions.deletePersonsSuccess({ ids: action.ids })),
          catchError(error => of(PersonalActions.deletePersonsFailure({ error: error.message })))
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private personalService: PersonalService
  ) {}
}
