import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { sectionGuard } from './core/guards/section-guard';
import { UnauthorizedComponent } from './shared/ui/unauthorized/unauthorized.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadChildren: () =>
      import('./features/auth/auth.routes').then((a) => a.AUTH_ROUTES),
    title: 'Login | Sistema Gestión',
  },
  {
    path: 'users',
    loadChildren: () =>
      import('./features/users/users.routes').then((u) => u.USER_ROUTES),
    title: 'Usuarios | Sistema Gestión',
    canActivate: [authGuard, sectionGuard],
    data: { section: 'users' },
  },
  {
    path: 'profiles',
    loadChildren: () =>
      import('./features/profiles/profiles.routes').then(
        (p) => p.PROFILES_ROUTES
      ),
    title: 'Perfiles | Sistema Gestión',
    canActivate: [authGuard, sectionGuard],
    data: { section: 'profiles' },
  },
  {
    path: 'products',
    loadChildren: () =>
      import('./features/products/products.routes').then(
        (p) => p.PRODUCT_ROUTES
      ),
    title: 'Productos | Sistema Gestión',
    canActivate: [authGuard, sectionGuard],
    data: { section: 'products' },
  },
  {
    path: 'unauthorized',
    title: 'No autorizado | Sistema Gestión',
    component: UnauthorizedComponent,
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
