import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = async (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Allow initialization to prevent false-positive logouts
  if (authService.authLoading()) {
    // Wait for the next tick / initialization
    await authService.waitForInit();
  }

  if (authService.isAuthenticated()) {
    return true;
  }

  return router.parseUrl('/login');
};
