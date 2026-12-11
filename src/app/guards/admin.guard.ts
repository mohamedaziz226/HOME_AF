import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * AdminGuard: allows access only to logged-in users with the 'admin' role.
 * Customers are redirected to the products page.
 * Used to protect the admin dashboard and admin CRUD pages.
 */
export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLoggedIn() && auth.isAdmin()) {
    return true;
  }
  return router.createUrlTree(['/products']);
};
