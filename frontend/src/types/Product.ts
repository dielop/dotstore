export interface ProductType {
  id: number;
  sku: string;
  title: string;
  price: number;
  discount: number;
  image: string;
  quantity?: number;
  color?: string;
}
