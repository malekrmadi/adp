import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { User, UserRole } from '../models/user.model';

/**
 * Service d'authentification simulé (front-end uniquement).
 * Aucun appel API, aucune vraie sécurité.
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'hr-adp-user';
  private currentUser$ = new BehaviorSubject<User | null>(this.getStoredUser());

  constructor(private router: Router) {}

  /**
   * Récupère l'utilisateur stocké en session (sessionStorage).
   */
  private getStoredUser(): User | null {
    try {
      const stored = sessionStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }

  /**
   * Vérifie les identifiants (données en dur pour la démo).
   * Collaborateur : identifiant/collaborateur, mot de passe/collaborateur
   * Expert : identifiant/expert, mot de passe/expert
   */
  login(identifier: string, password: string): Observable<{ success: boolean; user?: User; error?: string }> {
    const id = (identifier || '').trim().toLowerCase();
    const pwd = (password || '').trim();

    if (!id || !pwd) {
      return of({ success: false, error: 'Identifiant et mot de passe requis.' });
    }

    let role: UserRole | null = null;
    if (id === 'collaborateur' && pwd === 'collaborateur') {
      role = 'collaborateur';
    } else if (id === 'expert' && pwd === 'expert') {
      role = 'expert';
    }

    if (!role) {
      return of({ success: false, error: 'Identifiant ou mot de passe incorrect.' });
    }

    const user: User = { identifier: id, role };
    sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    this.currentUser$.next(user);

    return of({ success: true, user });
  }

  logout(): void {
    sessionStorage.removeItem(this.STORAGE_KEY);
    this.currentUser$.next(null);
    this.router.navigate(['/login']);
  }

  getCurrentUser(): Observable<User | null> {
    return this.currentUser$.asObservable();
  }

  getCurrentUserValue(): User | null {
    return this.currentUser$.value;
  }

  isAuthenticated(): boolean {
    return this.currentUser$.value !== null;
  }

  hasRole(role: UserRole): boolean {
    const user = this.currentUser$.value;
    return user !== null && user.role === role;
  }
}
