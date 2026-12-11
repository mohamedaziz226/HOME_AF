import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

/**
 * Products page component.
 * Displays the furniture catalog with a search bar and a category filter.
 * Demonstrates *ngFor, *ngIf, pipes, route params and component communication with a service.
 */
@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink, TruncatePipe, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];

  searchTerm = '';
  selectedCategory = '';
  loading = true;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe(products => {
      this.products = products;
      this.categories = [...new Set(products.map(p => p.category))].sort();

      // If the user came from a category chip on the home page, pre-select it.
      this.route.queryParams.subscribe(params => {
        this.selectedCategory = params['category'] || '';
        this.applyFilters();
        this.loading = false;
      });
    });
  }

  /** Apply search + category filter to the product list. */
  applyFilters(): void {
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredProducts = this.products.filter(p => {
      const matchesSearch =
        term === '' ||
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term);
      const matchesCategory =
        this.selectedCategory === '' || p.category === this.selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }

  /** Filter by category (called from the dropdown). */
  onCategoryChange(category: string): void {
    this.selectedCategory = category;
    // Keep the URL in sync with the chosen category.
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { category: category || null },
      queryParamsHandling: 'merge'
    });
    this.applyFilters();
  }

  /** Clear the search field. */
  clearSearch(): void {
    this.searchTerm = '';
    this.applyFilters();
  }
}

