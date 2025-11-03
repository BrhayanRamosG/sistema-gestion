import { Routes } from '@angular/router';
import { ProfilesListComponent } from './components/profiles-list/profiles-list.component';

export const PROFILES_ROUTES: Routes = [
  {
    path: '',
    component: ProfilesListComponent,
  },
];
