import { Routes } from '@angular/router';
import { Home } from './home';
import { Tours } from './tours';
import { Details } from './details';
import { Booking } from './booking';
import { Login } from './login';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'tours', component: Tours },
  { path: 'tours/:id', component: Details },
  { path: 'booking', component: Booking },
  { path: 'login', component: Login },
  { path: '**', redirectTo: '' }
];
