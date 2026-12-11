/**
 * User model.
 * Represents a registered user of the furniture store.
 * role can be 'admin' (can manage products and view users) or 'customer'.
 */
export interface User {
  id: number;
  fullName: string;
  email: string;
  password: string;
  role: 'admin' | 'customer';
  createdAt: string;
}