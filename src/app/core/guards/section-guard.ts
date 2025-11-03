import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from 'src/app/features/auth/services/auth.service';

export const sectionGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const auth = inject(AuthService);

  const section = route.data['section'];

  const hasAccess = auth.hasAccessToSection(section);
  if (!hasAccess) {
    router.navigate(['/unauthorized']);
  }

  return hasAccess;
};
