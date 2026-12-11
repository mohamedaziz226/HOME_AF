import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product';

/**
 * Product details page component.
 * Displays one product (fetched by id from the route) and lets the user add it to the cart.
 */
@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
  product: Product | null = null;
  loading = true;
  notFound = false;
  addedToCart = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.notFound = true;
      this.loading = false;
      return;
    }
    this.productService.getProduct(id).subscribe({
      next: product => {
        this.product = product;
        this.loading = false;
      },
      error: () => {
        this.notFound = true;
        this.loading = false;
      }
    });
  }

  /** Add the product to the shopping cart. */
  addToCart(): void {
    if (!this.product) return;
    this.cartService.addToCart(this.product);
    this.addedToCart = true;
    setTimeout(() => (this.addedToCart = false), 1500);
  }

  /** Go back to the catalog. */
  goBack(): void {
    this.router.navigate(['/products']);
  }
}
