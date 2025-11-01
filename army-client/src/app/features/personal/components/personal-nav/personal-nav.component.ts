import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-personal-nav',
  templateUrl: './personal-nav.component.html',
  styleUrls: ['./personal-nav.component.scss']
})
export class PersonalNavComponent {
  items: MenuItem[] = [];

  ngOnInit() {
    this.items = [
      {
        label: 'Add Person',
        icon: 'pi pi-user-plus',
        routerLink: ['/personal/create-update-person'],
        queryParams: { mode: 'create' }
      },
      {
        label: 'Update Person',
        icon: 'pi pi-user-edit',
        routerLink: ['/personal/create-update-person'],
        queryParams: { mode: 'update' }
      },
      {
        label: 'Persons List',
        icon: 'pi pi-users',
        routerLink: ['/personal/persons-list']
      }
    ];
  }
}
