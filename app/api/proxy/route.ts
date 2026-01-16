import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { endpoint, method = 'POST', userToken, ...data } = body;

    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    console.log('Proxy Request:', {
      endpoint,
      method,
      data: Object.keys(data).length > 0 ? data : 'no data',
      hasUserToken: !!userToken
    });

    // Endpoints qui ne nécessitent pas d'authentification
    const publicEndpoints = ['/api/auth/login', '/api/users'];
    const isPublicEndpoint = publicEndpoints.includes(endpoint);

    // Utiliser le token utilisateur pour tous les endpoints authentifiés
    const token = !isPublicEndpoint ? userToken : null;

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

    const fullUrl = `${API_URL}${endpoint}`;
    console.log('Fetching:', fullUrl);
    console.log('Fetch options:', JSON.stringify({
      method: fetchOptions.method,
      headers: fetchOptions.headers,
      hasBody: !!fetchOptions.body
    }, null, 2));

    const response = await fetch(fullUrl, fetchOptions);

    console.log('Response status:', response.status);
    console.log('Response headers:', JSON.stringify(Object.fromEntries(response.headers.entries()), null, 2));

    // Cloner la réponse pour pouvoir la lire plusieurs fois si nécessaire
    const responseClone = response.clone();

    let responseData;
    try {
      responseData = await response.json();
      console.log('Response data:', responseData);
    } catch (parseError) {
      // Si le parsing JSON échoue, essayer de lire comme texte
      try {
        const responseText = await responseClone.text();
        console.error('JSON parse error:', parseError);
        console.error('Response text:', responseText || '(empty response)');
        console.error('Response URL:', response.url);
        console.error('Response status:', response.status);

        // Si la réponse est vide et le statut est 2xx, c'est peut-être une réponse vide valide
        if (!responseText && response.ok) {
          return NextResponse.json(
            { message: 'Opération réussie (pas de données retournées)' },
            { status: response.status }
          );
        }

        return NextResponse.json(
          {
            error: {
              message: 'Erreur de parsing de la réponse du serveur',
              details: responseText || 'Réponse vide du serveur',
              status: response.status,
              url: fullUrl
            }
          },
          { status: response.ok ? 500 : response.status }
        );
      } catch (textError) {
        console.error('❌ Text parse error:', textError);
        return NextResponse.json(
          { error: { message: 'Impossible de lire la réponse du serveur', url: fullUrl } },
          { status: 500 }
        );
      }
    }

    if (!response.ok) {
      console.log('Response not OK, returning error');
      return NextResponse.json(
        { error: responseData },
        { status: response.status }
      );
    }

    return NextResponse.json(responseData, { status: response.status });
  } catch (error) {
    console.error('💥 Proxy error:', error);
    return NextResponse.json(
      {
        error: {
          message: 'Erreur lors de la requête',
          details: error instanceof Error ? error.message : String(error)
        }
      },
      { status: 500 }
    );
  }
}
