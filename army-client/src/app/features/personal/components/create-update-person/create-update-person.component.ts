import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';
import { takeUntil, filter, map } from 'rxjs/operators';
import { MessageService } from 'primeng/api';

import { AppState } from '../../../../store/app.state';
import { Person } from '../persons-list/persons-list.component';
import * as PersonalActions from '../../store/personal.actions';
import * as PersonalSelectors from '../../store/personal.selectors';

interface RankOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-create-update-person',
  templateUrl: './create-update-person.component.html',
  styleUrls: ['./create-update-person.component.scss']
})
export class CreateUpdatePersonComponent implements OnInit, OnDestroy {
  mode: 'create' | 'update' = 'create';
  personId: number | null = null;
  person: Person = this.getEmptyPerson();
  loading$: Observable<boolean>;
  error$: Observable<string | null>;

  private destroy$ = new Subject<void>();

  rankOptions: RankOption[] = [
    { label: 'Private', value: 'Private' },
    { label: 'Private First Class', value: 'Private First Class' },
    { label: 'Specialist', value: 'Specialist' },
    { label: 'Corporal', value: 'Corporal' },
    { label: 'Sergeant', value: 'Sergeant' },
    { label: 'Staff Sergeant', value: 'Staff Sergeant' },
    { label: 'Sergeant First Class', value: 'Sergeant First Class' },
    { label: 'Master Sergeant', value: 'Master Sergeant' },
    { label: 'First Sergeant', value: 'First Sergeant' },
    { label: 'Sergeant Major', value: 'Sergeant Major' },
    { label: 'Second Lieutenant', value: 'Second Lieutenant' },
    { label: 'First Lieutenant', value: 'First Lieutenant' },
    { label: 'Captain', value: 'Captain' },
    { label: 'Major', value: 'Major' },
    { label: 'Lieutenant Colonel', value: 'Lieutenant Colonel' },
    { label: 'Colonel', value: 'Colonel' },
    { label: 'Brigadier General', value: 'Brigadier General' },
    { label: 'Major General', value: 'Major General' },
    { label: 'Lieutenant General', value: 'Lieutenant General' },
    { label: 'General', value: 'General' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private store: Store<AppState>,
    private messageService: MessageService
  ) {
    this.loading$ = this.store.select(PersonalSelectors.selectPersonsLoading);
    this.error$ = this.store.select(PersonalSelectors.selectPersonsError);
  }

  ngOnInit() {
    this.subscribeToRouteParams();
    this.subscribeToErrors();
    this.subscribeToSelectedPerson();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    // Clear selected person when leaving component
    this.store.dispatch(PersonalActions.selectPerson({ id: null }));
  }

  onSubmit() {
    if (this.mode === 'create') {
      this.createPerson();
    } else {
      this.updatePerson();
    }
  }

  createPerson() {
    const { id, ...personData } = this.person;
    this.store.dispatch(PersonalActions.createPerson({ person: personData }));
    
    // Subscribe to success to navigate back
    this.subscribeToCreateSuccess();
  }

  updatePerson() {
    this.store.dispatch(PersonalActions.updatePerson({ person: this.person }));
    
    // Subscribe to success to navigate back
    this.subscribeToUpdateSuccess();
  }

  onCancel() {
    this.router.navigate(['/personal/persons-list']);
  }

  get pageTitle(): string {
    return this.mode === 'create' ? 'Add New Person' : 'Update Person';
  }

  get submitButtonLabel(): string {
    return this.mode === 'create' ? 'Create Person' : 'Update Person';
  }

  private getEmptyPerson(): Person {
    return {
      id: 0,
      firstName: '',
      lastName: '',
      rank: '',
      unit: '',
      email: '',
      phoneNumber: '',
      dateOfBirth: new Date(),
      enlistmentDate: new Date()
    };
  }

  private subscribeToRouteParams() {
    this.route.queryParams.pipe(
      takeUntil(this.destroy$)
    ).subscribe(params => {
      this.mode = params['mode'] || 'create';
      this.personId = params['id'] ? Number(params['id']) : null;
      
      if (this.mode === 'update' && this.personId) {
        this.store.dispatch(PersonalActions.selectPerson({ id: this.personId }));
      } else {
        this.person = this.getEmptyPerson();
      }
    });
  }

  private subscribeToSelectedPerson() {
    this.store.select(PersonalSelectors.selectSelectedPerson).pipe(
      takeUntil(this.destroy$),
      filter(person => person !== null && person !== undefined)
    ).subscribe(person => {
      if (person && this.mode === 'update') {
        this.person = { ...person };
      }
    });
  }

  private subscribeToErrors() {
    this.error$.pipe(
      takeUntil(this.destroy$),
      filter(error => error !== null)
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

  private subscribeToCreateSuccess() {
    this.store.select(PersonalSelectors.selectPersonsLoadingStatus).pipe(
      takeUntil(this.destroy$),
      filter(status => !status.loading && status.loaded && !status.error),
      map(() => this.store.select(PersonalSelectors.selectAllPersons))
    ).subscribe(() => {
      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: 'Person created successfully!'
      });
      setTimeout(() => {
        this.router.navigate(['/personal/persons-list']);
      }, 1000);
    });
  }

  private subscribeToUpdateSuccess() {
    this.store.select(PersonalSelectors.selectPersonsLoadingStatus).pipe(
      takeUntil(this.destroy$),
      filter(status => !status.loading && status.loaded && !status.error)
    ).subscribe(() => {
      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: 'Person updated successfully!'
      });
      setTimeout(() => {
        this.router.navigate(['/personal/persons-list']);
      }, 1000);
    });
  }
}
