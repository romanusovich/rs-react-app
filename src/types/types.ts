export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export type ProductResponse = Product[];

export interface CartItem {
  product: Product;
  quantity: number;
}
