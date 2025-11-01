import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';

import { PersonalRoutingModule } from './personal-routing.module';
import { PersonalContainerComponent } from './containers/personal-container/personal-container.component';
import { PersonalNavComponent } from './components/personal-nav/personal-nav.component';

// PrimeNG Imports
import { MenuModule } from 'primeng/menu';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToolbarModule } from 'primeng/toolbar';
import { DialogModule } from 'primeng/dialog';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { CardModule } from 'primeng/card';
import { DropdownModule } from 'primeng/dropdown';
import { CalendarModule } from 'primeng/calendar';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { CreateUpdatePersonComponent } from './components/create-update-person/create-update-person.component';
import { PersonsListComponent } from './components/persons-list/persons-list.component';

// Store Imports
import { personalReducer } from './store/personal.reducer';
import { PersonalEffects } from './store/personal.effects';

@NgModule({
  declarations: [
    PersonalContainerComponent,
    PersonalNavComponent,
    CreateUpdatePersonComponent,
    PersonsListComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    PersonalRoutingModule,
    MenuModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    ToolbarModule,
    DialogModule,
    ConfirmDialogModule,
    CardModule,
    DropdownModule,
    CalendarModule,
    ToastModule,
    StoreModule.forFeature('personal', personalReducer),
    EffectsModule.forFeature([PersonalEffects])
  ],
  providers: [MessageService]
})
export class PersonalModule { }
