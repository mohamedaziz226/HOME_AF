import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

/**
 * Login page component.
 * Template-driven form to authenticate a user.
 * Stores the session in localStorage via AuthService.
 */
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email = '';
  password = '';

  submitting = false;
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  /** Handle login. */
  onSubmit(): void {
    this.error = '';
    if (!this.email || !this.password) {
      this.error = 'Veuillez saisir votre e-mail et votre mot de passe.';
      return;
    }

    this.submitting = true;
    this.authService.login(this.email, this.password).subscribe(user => {
      this.submitting = false;
      if (user) {
        // Redirect admins to the dashboard, customers to the products page
        const destination = user.role === 'admin' ? '/admin' : '/products';
        this.router.navigate([destination]);
      } else {
        this.error = 'E-mail ou mot de passe incorrect.';
      }
    });
  }
}
