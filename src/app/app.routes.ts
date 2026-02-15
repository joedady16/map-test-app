import { Routes } from '@angular/router';
import { Map } from './map/map';

export const routes: Routes = [
  {
    path: '', pathMatch: 'full', redirectTo: 'map'
  },
  {
    path: 'map', component: Map
  },
  {
    path: '*', redirectTo: 'map'
  }
];
