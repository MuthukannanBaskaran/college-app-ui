export interface ProductData {
  id: number;
  productName: string;
  manufacturer: string;
  productYear: number;
  price: number;
  isDeleted: boolean;
}

export interface ProductProps {
  products: ProductData[];
}
