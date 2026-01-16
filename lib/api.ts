import { getAuthToken, getUserId } from './auth';
import { Product } from '@/types/product';

export async function registerUser(userData: {
  email: string;
  username: string;
  password: string;
}) {
  console.log('Inscription utilisateur:', { email: userData.email, username: userData.username });

  // Utiliser le proxy Next.js pour contourner les problèmes CORS
  const response = await fetch('/api/proxy', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      endpoint: '/api/users',
      method: 'POST',
      nom: userData.username,
      motDePasse: userData.password,
      mail: userData.email,
    }),
  });

  console.log('Réponse inscription:', response.status);

  if (!response.ok) {
    const errorData = await response.json();
    console.error('❌ Erreur inscription:', errorData);
    throw new Error(errorData.error?.message || `Erreur lors de l'inscription: ${response.status}`);
  }

  return response.json();
}

export async function loginUser(credentials: {
  email: string;
  password: string;
}) {
  const response = await fetch('/api/proxy', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      endpoint: '/api/auth/login',
      mail: credentials.email,
      password: credentials.password,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || `Erreur lors de la connexion: ${response.status}`);
  }

  return response.json();
}

export async function getProducts(): Promise<Product[]> {
  const userToken = getAuthToken();
  console.log("Token utilisé pour getProducts:", userToken);
  console.log("Longueur du token:", userToken?.length || 0);

  const response = await fetch('/api/proxy', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      endpoint: '/api/products',
      method: 'GET',
      userToken: userToken,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || `Erreur lors de la récupération des produits: ${response.status}`);
  }

  return response.json();
}

export async function createProduct(productData: {
  nom: string;
  description: string;
  prix: number;
  categorie: string; 
  imageFile?: File | null; 
  userId?: number; 
}): Promise<Product> {
  const userId = productData.userId || getUserId();
  const userToken = getAuthToken();

  if (!userId) {
    throw new Error('ID utilisateur non trouvé. Veuillez vous reconnecter.');
  }

  const formData = new FormData();
  formData.append('idUtil', userId.toString());
  formData.append('nom', productData.nom);
  formData.append('description', productData.description);
  formData.append('prix', productData.prix.toString());
  formData.append('categorie', productData.categorie);

  if (productData.imageFile) {
    formData.append('imageFile', productData.imageFile);
  }

  const response = await fetch('/api/upload-product', {
    method: 'POST',
    headers: {
      'X-User-Token': userToken || '',
      'X-User-Id': userId.toString(),
    },
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || `Erreur lors de la création du produit: ${response.status}`);
  }

  return response.json();
}

export async function getUserProducts(userId?: number): Promise<Product[]> {
  const id = userId || getUserId();
  const userToken = getAuthToken();

  if (!id) {
    throw new Error('ID utilisateur non trouvé. Veuillez vous reconnecter.');
  }

  const response = await fetch('/api/proxy', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      endpoint: `/api/users/${id}/products`,
      method: 'GET',
      userToken: userToken,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || `Erreur lors de la récupération des produits: ${response.status}`);
  }

  return response.json();
}

export async function deleteProduct(productId: number): Promise<void> {
  const userId = getUserId();
  const userToken = getAuthToken();

  if (!userId) {
    throw new Error('ID utilisateur non trouvé. Veuillez vous reconnecter.');
  }

  const response = await fetch('/api/proxy', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      endpoint: `/api/users/${userId}/products/${productId}`,
      method: 'DELETE',
      userToken: userToken,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || `Erreur lors de la suppression du produit: ${response.status}`);
  }
}
