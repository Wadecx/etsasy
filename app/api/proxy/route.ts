import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { endpoint, method = 'POST', ...data } = body;

    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    const token = process.env.NEXT_PUBLIC_BEARER_TOKEN;

    // Endpoints qui ne nécessitent pas d'authentification
    const publicEndpoints = ['/api/auth/login'];
    const isPublicEndpoint = publicEndpoints.includes(endpoint);

    // Construire les headers
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'ngrok-skip-browser-warning': 'true',
    };

    // Ajouter l'Authorization header seulement si ce n'est pas un endpoint public
    if (!isPublicEndpoint && token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // Configuration de la requête
    const fetchOptions: RequestInit = {
      method: method,
      headers,
    };

    // Ajouter le body seulement pour POST, PUT, PATCH
    if (['POST', 'PUT', 'PATCH'].includes(method) && Object.keys(data).length > 0) {
      fetchOptions.body = JSON.stringify(data);
    }

    const response = await fetch(`${API_URL}${endpoint}`, fetchOptions);

    const responseData = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: responseData },
        { status: response.status }
      );
    }

    return NextResponse.json(responseData, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de la requête' },
      { status: 500 }
    );
  }
}
