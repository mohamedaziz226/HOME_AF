import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

/**
 * User profile page component.
 * Displays the logged-in user's information (name, email, role, registration date).
 * Protected by the AuthGuard (must be logged in).
 */
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  user = this.authService.getCurrentUser();

  constructor(private authService: AuthService) {}
}
