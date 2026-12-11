import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminSidebarComponent } from '../admin-sidebar/admin-sidebar.component';
import { ProductService } from '../../services/product.service';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';

/**
 * Admin dashboard component.
 * Shows a welcome message and basic statistics (products and users count).
 * Protected by the AdminGuard (only administrators can access it).
 */
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, AdminSidebarComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  user = this.authService.getCurrentUser();
  productCount = 0;
  userCount = 0;
  loading = true;

  constructor(
    private productService: ProductService,
    private userService: UserService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe(products => {
      this.productCount = products.length;
    });
    this.userService.getUsers().subscribe(users => {
      this.userCount = users.length;
      this.loading = false;
    });
  }
}
