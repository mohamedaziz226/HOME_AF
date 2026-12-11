import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/product';

/**
 * Shopping cart page component.
 * Displays the cart (persisted in localStorage), lets the user change
 * quantities, remove items and see the total price (currency pipe).
 */
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  cart: CartItem[] = [];
  loading = true;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(items => {
      this.cart = items;
      this.loading = false;
    });
  }

  /** Total price of the cart (displayed with the currency pipe). */
  get total(): number {
    return this.cartService.getTotal();
  }

  /** Total number of items. */
  get itemCount(): number {
    return this.cartService.getItemCount();
  }

  increase(productId: number): void {
    this.cartService.increaseQuantity(productId);
  }

  decrease(productId: number): void {
    this.cartService.decreaseQuantity(productId);
  }

  remove(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  clear(): void {
    if (confirm('Vider tout le panier ?')) {
      this.cartService.clearCart();
    }
  }
}
