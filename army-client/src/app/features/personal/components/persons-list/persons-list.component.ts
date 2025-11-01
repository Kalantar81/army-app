import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MessageService } from 'primeng/api';

import { AppState } from '../../../../store/app.state';
import * as PersonalActions from '../../store/personal.actions';
import * as PersonalSelectors from '../../store/personal.selectors';

export interface Person {
  id: number;
  firstName: string;
  lastName: string;
  rank: string;
  unit: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: Date;
  enlistmentDate: Date;
}

@Component({
  selector: 'app-persons-list',
  templateUrl: './persons-list.component.html',
  styleUrls: ['./persons-list.component.scss']
})
export class PersonsListComponent implements OnInit, OnDestroy {
  persons$: Observable<Person[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;
  selectedPersons: Person[] = [];
  
  private destroy$ = new Subject<void>();

  constructor(
    private router: Router,
    private store: Store<AppState>,
    private messageService: MessageService
  ) {
    this.persons$ = this.store.select(PersonalSelectors.selectAllPersons);
    this.loading$ = this.store.select(PersonalSelectors.selectPersonsLoading);
    this.error$ = this.store.select(PersonalSelectors.selectPersonsError);
  }

  ngOnInit() {
    this.loadPersons();
    this.subscribeToErrors();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadPersons() {
    this.store.dispatch(PersonalActions.loadPersons());
  }

  addPerson() {
    this.router.navigate(['/personal/create-update-person'], { queryParams: { mode: 'create' } });
  }

  editPerson(person: Person) {
    this.store.dispatch(PersonalActions.selectPerson({ id: person.id }));
    this.router.navigate(['/personal/create-update-person'], { 
      queryParams: { mode: 'update', id: person.id } 
    });
  }

  deletePerson(person: Person) {
    if (confirm(`Are you sure you want to delete ${person.firstName} ${person.lastName}?`)) {
      this.store.dispatch(PersonalActions.deletePerson({ id: person.id }));
      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: `${person.firstName} ${person.lastName} has been deleted`
      });
    }
  }

  deleteSelectedPersons() {
    if (this.selectedPersons.length === 0) {
      return;
    }

    const names = this.selectedPersons.map(p => `${p.firstName} ${p.lastName}`).join(', ');
    if (confirm(`Are you sure you want to delete the following persons: ${names}?`)) {
      const ids = this.selectedPersons.map(p => p.id);
      this.store.dispatch(PersonalActions.deletePersons({ ids }));
      this.selectedPersons = [];
      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: `${ids.length} person(s) have been deleted`
      });
    }
  }

  clear() {
    this.selectedPersons = [];
  }

  private subscribeToErrors() {
    this.error$.pipe(
      takeUntil(this.destroy$)
    ).subscribe(error => {
      if (error) {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: error
        });
        this.store.dispatch(PersonalActions.clearError());
      }
    });
  }
}
