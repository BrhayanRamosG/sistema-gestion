import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from 'src/app/features/auth/services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const auth = inject(AuthService);
  const token = auth.getToken();

  if (token) {
    try {
      const decoded = auth.getDecodedToken();
      const now = Date.now().valueOf() / 1000;

      if (decoded?.exp && decoded?.exp > now) {
        return true;
      }
    } catch (e) {
      console.error('Token inválido', e);
    }
  }

  router.navigate(['/login']);
  return false;
};
