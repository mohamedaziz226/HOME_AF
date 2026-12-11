import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminSidebarComponent } from '../admin-sidebar/admin-sidebar.component';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

/**
 * Admin products management component.
 * CRUD interface for furniture products: list, add, edit and delete.
 * All API calls go through ProductService (HttpClient -> JSON Server).
 * Protected by the AdminGuard (only administrators).
 */
@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, AdminSidebarComponent],
  templateUrl: './admin-products.component.html',
  styleUrl: './admin-products.component.css'
})
export class AdminProductsComponent implements OnInit {
  products: Product[] = [];
  categories: string[] = [];

  // Form state
  editId: number | null = null;
  form = {
    name: '',
    description: '',
    price: '',
    category: '',
    image: '',
    stock: ''
  };

  loading = true;
  message = '';
  messageType: 'success' | 'error' = 'success';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  /** Load products and compute the category list. */
  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: products => {
        this.products = products;
        this.categories = [...new Set(products.map(p => p.category))].sort();
        this.loading = false;
      },
      error: () => {
        this.showMessage('Impossible de charger les produits.', 'error');
        this.loading = false;
      }
    });
  }

  /** Prepare the form for adding a new product. */
  startAdd(): void {
    this.editId = null;
    this.resetForm();
    this.message = '';
  }

  /** Fill the form to edit an existing product. */
  startEdit(product: Product): void {
    this.editId = product.id;
    this.form = {
      name: product.name,
      description: product.description,
      price: String(product.price),
      category: product.category,
      image: product.image,
      stock: String(product.stock)
    };
    this.message = '';
  }

  /** Reset the form to empty values. */
  resetForm(): void {
    this.form = { name: '', description: '', price: '', category: '', image: '', stock: '' };
  }

  /** Save the product (add or update). */
  save(): void {
    this.message = '';

    // Simple validation
    if (!this.form.name || !this.form.description || !this.form.price || !this.form.category || !this.form.image || !this.form.stock) {
      this.showMessage('Tous les champs sont obligatoires.', 'error');
      return;
    }
    const price = Number(this.form.price);
    const stock = Number(this.form.stock);
    if (isNaN(price) || price < 0) {
      this.showMessage('Le prix doit être un nombre positif.', 'error');
      return;
    }
    if (isNaN(stock) || stock < 0 || !Number.isInteger(stock)) {
      this.showMessage('Le stock doit être un nombre entier positif.', 'error');
      return;
    }

    const productData: Omit<Product, 'id'> = {
      name: this.form.name,
      description: this.form.description,
      price,
      category: this.form.category,
      image: this.form.image,
      stock
    };

    if (this.editId) {
      this.productService.updateProduct(this.editId, productData).subscribe({
        next: () => {
          this.showMessage('Produit modifié avec succès.', 'success');
          this.loadProducts();
          this.resetForm();
          this.editId = null;
        },
        error: () => this.showMessage('Erreur lors de la modification.', 'error')
      });
    } else {
      this.productService.addProduct(productData).subscribe({
        next: () => {
          this.showMessage('Produit ajouté avec succès.', 'success');
          this.loadProducts();
          this.resetForm();
        },
        error: () => this.showMessage('Erreur lors de l ajout.', 'error')
      });
    }
  }

  /** Delete a product after user confirmation. */
  deleteProduct(id: number): void {
    if (!confirm('Supprimer ce produit ? Cette action est irréversible.')) {
      return;
    }
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.showMessage('Produit supprimé.', 'success');
        this.loadProducts();
        // If we were editing the deleted product, cancel edit
        if (this.editId === id) {
          this.editId = null;
          this.resetForm();
        }
      },
      error: () => this.showMessage('Erreur lors de la suppression.', 'error')
    });
  }

  /** Is the given product currently being edited? */
  isEditing(id: number): boolean {
    return this.editId === id;
  }

  private showMessage(text: string, type: 'success' | 'error'): void {
    this.message = text;
    this.messageType = type;
  }
}
