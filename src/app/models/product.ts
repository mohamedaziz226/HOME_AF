/**
 * Product model.
 * Represents a furniture item sold in the store.
 */
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

/**
 * CartItem model.
 * Represents a product added to the shopping cart with a chosen quantity.
 */
export interface CartItem {
  product: Product;
  quantity: number;
}