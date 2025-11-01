import { Component } from '@angular/core';

@Component({
  selector: 'app-body',
  templateUrl: './body.component.html',
  styleUrls: ['./body.component.scss']
})
export class BodyComponent {
  services = [
    { name: 'Personnel', description: 'Expert personnel management', icon: 'assets/personnel.png' },
    { name: 'Equipment', description: 'Top-notch equipment', icon: 'assets/equipment.png' },
    { name: 'Strategy', description: 'Strategic planning', icon: 'assets/strategy.png' },
    { name: 'Training', description: 'Professional training', icon: 'assets/training.png' }
  ];
}
