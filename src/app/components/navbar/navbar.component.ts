import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';

/**
 * Navbar component.
 * Displays the store logo, navigation links, the cart item count and the
 * login/logout state. The displayed links depend on the user's role.
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  constructor(
    public authService: AuthService,
    public cartService: CartService,
    private router: Router
  ) {}

  /** Is the current user an administrator? */
  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  /** Log the user out and go to the home page. */
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  /** Number of items currently in the cart (displayed in the navbar). */
  get cartCount(): number {
    return this.cartService.getItemCount();
  }

  /** Mobile menu state. */
  isMenuOpen = false;

  /** Toggle the mobile navigation menu. */
  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
