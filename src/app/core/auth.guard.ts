import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { auth } from './firebase';

export const logged: CanActivateFn = async () => {
  const router = inject(Router);
  await auth.authStateReady();
  return auth.currentUser?.emailVerified ? true : router.parseUrl('/login');
};
