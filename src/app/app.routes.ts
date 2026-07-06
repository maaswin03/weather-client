import { Routes } from '@angular/router';
import { WeatherComponent } from './components/weather/weather';

export const routes: Routes = [
  {
    path: 'weather',
    component: WeatherComponent
  },
  {
    path: '',
    redirectTo: 'weather',
    pathMatch: 'full'
  }
];