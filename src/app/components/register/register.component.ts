import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

/**
 * Register page component.
 * Template-driven form to create a new customer account.
 * Demonstrates forms, validation (required, email, minLength) and service communication.
 */
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  fullName = '';
  email = '';
  password = '';
  confirmPassword = '';

  submitting = false;
  error = '';
  success = '';

  constructor(private authService: AuthService, private router: Router) {}

  /** Is the form valid? Simple client-side validation. */
  get formValid(): boolean {
    return !!(
      this.fullName &&
      this.email &&
      this.password &&
      this.confirmPassword &&
      this.password === this.confirmPassword &&
      this.password.length >= 6
    );
  }

  /** Handle registration. */
  onSubmit(): void {
    this.error = '';
    this.success = '';

    // Basic validation
    if (!this.fullName || !this.email || !this.password) {
      this.error = 'Veuillez remplir tous les champs obligatoires.';
      return;
    }
    if (this.password.length < 6) {
      this.error = 'Le mot de passe doit contenir au moins 6 caractères.';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.error = 'Les mots de passe ne correspondent pas.';
      return;
    }

    this.submitting = true;
    this.authService.register(this.fullName, this.email, this.password).subscribe({
      next: () => {
        this.submitting = false;
        this.success = 'Compte créé avec succès ! Vous pouvez maintenant vous connecter.';
        // Reset form and redirect to login after a short delay
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: err => {
        this.submitting = false;
        this.error = err?.error?.message || 'Une erreur est survenue lors de l inscription.';
      }
    });
  }
}
