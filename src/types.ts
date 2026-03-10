export interface Product {
  id: number;
  name: string;
  quantity: number;
  expiry_date: string; // ISO format YYYY-MM-DD for sorting, but we'll display dd/mm/yyyy
  created_at?: string;
}
