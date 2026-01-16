// Type definitions for products
export interface Product {
  id: number;
  idUtil: number;
  nom: string;
  description: string;
  prix: number;
  categorie: string; // Changé de number à string car l'API envoie le nom de la catégorie
  imageFile: string | null; // Nom du fichier ou null (retourné par l'API)
  imagePath: string | null; // URL de l'image ou null
}

export interface ProductsResponse {
  products: Product[];
}
