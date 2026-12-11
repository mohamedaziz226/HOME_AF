import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/product';
import { CartItem } from '../models/product';

/**
 * localStorage key used to persist the shopping cart across page refreshes.
 */
const CART_KEY = 'furniture_store_cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSubject = new BehaviorSubject<CartItem[]>(this.loadCart());

  constructor() {
    // Keep the subject in sync with localStorage in case another tab changes it.
    window.addEventListener('storage', () => {
      this.cartSubject.next(this.loadCart());
    });
  }

  /** Load the cart from localStorage. */
  private loadCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }

  /** Save the cart to localStorage and notify all components. */
  private saveCart(cart: CartItem[]): void {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    this.cartSubject.next(cart);
  }

  /** Observe the cart (emits whenever it changes). */
  get cart$(): Observable<CartItem[]> {
    return this.cartSubject.asObservable();
  }

  /** Get the current cart synchronously. */
  getCart(): CartItem[] {
    return this.cartSubject.value;
  }

  /**
   * Add a product to the cart.
   * If the product is already in the cart, its quantity is increased by 1.
   */
  addToCart(product: Product): void {
    const cart = this.getCart();
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ product, quantity: 1 });
    }
    this.saveCart(cart);
  }

  /** Remove a product completely from the cart. */
  removeFromCart(productId: number): void {
    const cart = this.getCart().filter(item => item.product.id !== productId);
    this.saveCart(cart);
  }

  /** Update the quantity of a product in the cart. */
  updateQuantity(productId: number, quantity: number): void {
    const cart = this.getCart();
    const item = cart.find(i => i.product.id === productId);
    if (item) {
      item.quantity = Math.max(0, quantity);
    }
    // Remove items with quantity 0
    const updated = cart.filter(i => i.quantity > 0);
    this.saveCart(updated);
  }

  /** Increase the quantity of a product by 1. */
  increaseQuantity(productId: number): void {
    const cart = this.getCart();
    const item = cart.find(i => i.product.id === productId);
    if (item) {
      item.quantity += 1;
      this.saveCart(cart);
    }
  }

  /** Decrease the quantity of a product by 1 (removes it if it reaches 0). */
  decreaseQuantity(productId: number): void {
    const cart = this.getCart();
    const item = cart.find(i => i.product.id === productId);
    if (item) {
      item.quantity -= 1;
    }
    const updated = cart.filter(i => i.quantity > 0);
    this.saveCart(updated);
  }

  /** Clear the entire cart. */
  clearCart(): void {
    this.saveCart([]);
  }

  /** Calculate the total price of all items in the cart. */
  getTotal(): number {
    return this.getCart().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  /** Get the total number of items (sum of quantities) in the cart. */
  getItemCount(): number {
    return this.getCart().reduce((sum, item) => sum + item.quantity, 0);
  }
}
