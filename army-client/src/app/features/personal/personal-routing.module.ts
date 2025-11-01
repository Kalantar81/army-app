import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PersonalContainerComponent } from './containers/personal-container/personal-container.component';
import { CreateUpdatePersonComponent } from './components/create-update-person/create-update-person.component';
import { PersonsListComponent } from './components/persons-list/persons-list.component';

const routes: Routes = [
  { 
    path: '', 
    component: PersonalContainerComponent,
    children: [
      { path: 'create-update-person', component: CreateUpdatePersonComponent },
      { path: 'persons-list', component: PersonsListComponent },
      { path: '', redirectTo: 'persons-list', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PersonalRoutingModule { }
