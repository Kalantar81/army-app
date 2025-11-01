import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { 
    path: 'home',
    loadChildren: () => import('./features/home/home.module').then(m => m.HomeModule)
  },
  { 
    path: 'personal',
    loadChildren: () => import('./features/personal/personal.module').then(m => m.PersonalModule)
  },
  { 
    path: 'services',
    loadChildren: () => import('./features/services/services.module').then(m => m.ServicesModule)
  },
  { 
    path: 'contact',
    loadChildren: () => import('./features/contact/contact.module').then(m => m.ContactModule)
  },
  { 
    path: 'event-log',
    loadChildren: () => import('./features/event-log/event-log.module').then(m => m.EventLogModule)
  },
  { path: '**', redirectTo: 'home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
