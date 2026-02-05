import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  form: FormGroup;
  errorMessage: string | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      identifier: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    this.errorMessage = null;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    const { identifier, password } = this.form.value;

    this.authService.login(identifier, password).subscribe({
      next: (result) => {
        this.loading = false;
        if (result.success && result.user) {
          if (result.user.role === 'collaborateur') {
            this.router.navigate(['/dashboard/collaborateur']);
          } else {
            this.router.navigate(['/dashboard/expert']);
          }
        } else {
          this.errorMessage = result.error ?? 'Erreur de connexion.';
        }
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Erreur de connexion.';
      }
    });
  }
}
