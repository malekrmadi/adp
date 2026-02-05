import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/user.model';

/**
 * Guard de protection des routes (authentification simulée).
 * Utilise data.role sur la route pour restreindre par rôle.
 */
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return false;
    }

    const requiredRole = route.data['role'] as UserRole | undefined;
    if (requiredRole && !this.authService.hasRole(requiredRole)) {
      // Rediriger vers le dashboard correspondant au rôle de l'utilisateur
      const user = this.authService.getCurrentUserValue();
      if (user?.role === 'collaborateur') {
        this.router.navigate(['/dashboard/collaborateur']);
      } else {
        this.router.navigate(['/dashboard/expert']);
      }
      return false;
    }

    return true;
  }
}
