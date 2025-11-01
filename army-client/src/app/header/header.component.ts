import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  items: MenuItem[] = [];

  ngOnInit() {
    this.items = [
      { label: 'Home', icon: 'pi pi-home', routerLink: '/home' },
      { label: 'Personal', icon: 'pi pi-info-circle', routerLink: '/personal' },
      { label: 'Services', icon: 'pi pi-cog', routerLink: '/services' },
      { label: 'Contact', icon: 'pi pi-phone', routerLink: '/contact' },
      { label: 'Event log', icon: 'pi pi-calendar', routerLink: '/event-log' }
    ];
  }
}
