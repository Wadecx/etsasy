// Type definitions for products
export interface Product {
  id: number;
  idUtil: number;
  nom: string;
  description: string;
  prix: number;
  categorie: number;
}

export interface ProductsResponse {
  products: Product[];
}
