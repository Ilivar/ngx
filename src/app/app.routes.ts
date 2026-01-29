import { Routes } from '@angular/router';
import { App } from './app';

export const routes: Routes = [
{
    path: ':lang',
    children: [
      { path: 'home', component: App}

    ]
  },
  { path: '**', redirectTo: 'en/home' }

];
