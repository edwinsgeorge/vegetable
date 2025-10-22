export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  category: string;
  image_url: string;
  stock: number;
  is_organic: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: string;
  items: CartItem[];
  total_amount: number;
}
