import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product';

/**
 * Base URL of the JSON Server REST API for products.
 * JSON Server must be running on http://localhost:3000 (npm run server).
 */
const API_URL = 'http://localhost:3000/products';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private http: HttpClient) {}

  /** Get all furniture products. */
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(API_URL);
  }

  /** Get a single product by its id. */
  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${API_URL}/${id}`);
  }

  /** Add a new product (admin only). */
  addProduct(product: Omit<Product, 'id'>): Observable<Product> {
    return this.http.post<Product>(API_URL, product);
  }

  /** Update an existing product (admin only). */
  updateProduct(id: number, product: Partial<Product>): Observable<Product> {
    return this.http.put<Product>(`${API_URL}/${id}`, product);
  }

  /** Delete a product after confirmation (admin only). */
  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/${id}`);
  }

  /** Get the list of unique categories available (for the category filter). */
  getCategories(): Observable<string[]> {
    return this.getProducts().pipe(
      map(products => {
        const categories = [...new Set(products.map(p => p.category))];
        return categories.sort();
      })
    );
  }
}
