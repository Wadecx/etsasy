// Gestion de l'authentification côté client

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_data';

// Stocker le token dans localStorage
export function setAuthToken(token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

// Récupérer le token depuis localStorage
export function getAuthToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(TOKEN_KEY);
  }
  return null;
}

// Supprimer le token (déconnexion)
export function removeAuthToken(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
}

// Stocker les données utilisateur
export function setUserData(userData: any): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
  }
}

// Récupérer les données utilisateur
export function getUserData(): any | null {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
  }
  return null;
}

// Vérifier si l'utilisateur est authentifié
export function isAuthenticated(): boolean {
  return getAuthToken() !== null;
}

// Décoder le JWT (sans vérification de signature, juste pour lire les données)
export function decodeJWT(token: string): any {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Erreur lors du décodage du JWT:', error);
    return null;
  }
}

// Récupérer l'ID de l'utilisateur connecté
export function getUserId(): number | null {
  const userData = getUserData();
  // Essayer différents champs possibles pour l'ID
  const id = userData?.id || userData?.idUtil || userData?.sub;

  // Convertir en nombre si c'est une chaîne
  if (id !== null && id !== undefined) {
    return typeof id === 'string' ? parseInt(id, 10) : id;
  }

  return null;
}
