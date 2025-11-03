import { Routes } from '@angular/router';
import { UsersListComponent } from './components/users-list/users-list.component';

export const USER_ROUTES: Routes = [
  {
    path: '',
    component: UsersListComponent,
  },
];
