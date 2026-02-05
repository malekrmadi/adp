/**
 * Rôle utilisateur (simulation front-end uniquement).
 */
export type UserRole = 'collaborateur' | 'expert';

/**
 * Utilisateur connecté (données simulées).
 */
export interface User {
  identifier: string;
  role: UserRole;
}
