import { getAuthToken, getUserId } from './auth';
import { Product } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Fonction pour obtenir le token Bearer
export async function getBearerToken(): Promise<string> {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'ngrok-skip-browser-warning': 'true', // Bypass ngrok browser warning
    },
    body: JSON.stringify({
      username: 'admin',
      password: '1234',
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Erreur d'authentification: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  return data.token; // Ajustez selon la structure de réponse de votre API
}

// Fonction générique pour faire des appels API authentifiés
export async function authenticatedFetch(
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = await getBearerToken();

  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
    'ngrok-skip-browser-warning': 'true',
    ...options.headers,
  };

  return fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });
}

// Fonction pour l'inscription d'un nouvel utilisateur
export async function registerUser(userData: {
  email: string;
  username: string;
  password: string;
}) {
  // Utiliser le proxy Next.js pour contourner les problèmes CORS
  const response = await fetch('/api/proxy', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      endpoint: '/api/users',
      nom: userData.username,
      motDePasse: userData.password,
      mail: userData.email,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || `Erreur lors de l'inscription: ${response.status}`);
  }

  return response.json();
}

// Fonction pour la connexion
export async function loginUser(credentials: {
  email: string;
  password: string;
}) {
  // Utiliser le proxy Next.js pour contourner les problèmes CORS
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

// Fonction pour faire des appels API authentifiés avec le token de l'utilisateur connecté
export async function authenticatedApiCall(
  endpoint: string,
  options: RequestInit = {}
) {
  const userToken = getAuthToken();

  if (!userToken) {
    throw new Error('Non authentifié. Veuillez vous connecter.');
  }

  const response = await fetch('/api/proxy', {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    body: options.body ? JSON.stringify({
      endpoint,
      ...JSON.parse(options.body as string),
    }) : JSON.stringify({ endpoint }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || `Erreur lors de la requête: ${response.status}`);
  }

  return response.json();
}

// Fonction pour récupérer tous les produits
export async function getProducts(): Promise<Product[]> {
  const response = await fetch('/api/proxy', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      endpoint: '/api/products',
      method: 'GET',
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || `Erreur lors de la récupération des produits: ${response.status}`);
  }

  return response.json();
}

// Fonction pour créer un nouveau produit
export async function createProduct(productData: {
  nom: string;
  description: string;
  prix: number;
  categorie: number;
  userId?: number; // ID utilisateur optionnel
}): Promise<Product> {
  const userId = productData.userId || getUserId();

  if (!userId) {
    throw new Error('ID utilisateur non trouvé. Veuillez vous reconnecter.');
  }

  const response = await fetch('/api/proxy', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      endpoint: `/api/users/${userId}/products`,
      method: 'POST',
      idUtil: userId,
      nom: productData.nom,
      description: productData.description,
      prix: productData.prix,
      categorie: productData.categorie,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || `Erreur lors de la création du produit: ${response.status}`);
  }

  return response.json();
}

// Fonction pour récupérer les produits d'un utilisateur
export async function getUserProducts(userId?: number): Promise<Product[]> {
  const id = userId || getUserId();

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
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || `Erreur lors de la récupération des produits: ${response.status}`);
  }

  return response.json();
}

// Fonction pour supprimer un produit
export async function deleteProduct(productId: number): Promise<void> {
  const userId = getUserId();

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
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || `Erreur lors de la suppression du produit: ${response.status}`);
  }
}
