import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

/**
 * Home page component.
 * Displays a hero section, featured furniture products and the list of categories.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, TruncatePipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  categories: string[] = [];
  loading = true;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe(products => {
      // Featured: first 4 products
      this.featuredProducts = products.slice(0, 4);
      this.categories = [...new Set(products.map(p => p.category))].sort();
      this.loading = false;
    });
  }
}
