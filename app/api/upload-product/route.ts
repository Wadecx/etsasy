import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    if (!API_URL) {
      console.error('❌ NEXT_PUBLIC_API_URL is not defined');
      return NextResponse.json(
        { error: { message: 'Configuration du serveur manquante' } },
        { status: 500 }
      );
    }

    // Récupérer le token et l'ID utilisateur depuis les headers
    const userToken = request.headers.get('X-User-Token');
    const userId = request.headers.get('X-User-Id');

    if (!userId) {
      return NextResponse.json(
        { error: { message: 'ID utilisateur manquant' } },
        { status: 400 }
      );
    }

    // Récupérer le FormData depuis la requête
    const formData = await request.formData();

    console.log('Upload product request:', {
      userId,
      hasToken: !!userToken,
      fields: Array.from(formData.keys())
    });

    // Créer les headers pour la requête backend
    const headers: HeadersInit = {
      'ngrok-skip-browser-warning': 'true',
    };

    if (userToken) {
      headers['Authorization'] = `Bearer ${userToken}`;
    }

    // Envoyer le FormData directement au backend
    const endpoint = `/api/users/${userId}/products`;
    const fullUrl = `${API_URL}${endpoint}`;

    console.log('Uploading to:', fullUrl);

    const response = await fetch(fullUrl, {
      method: 'POST',
      headers,
      body: formData, // Envoyer le FormData tel quel
    });

    console.log('📥 Upload response status:', response.status);

    // Lire la réponse
    let responseData;
    try {
      responseData = await response.json();
      console.log(' Upload response data:', responseData);
    } catch (parseError) {
      const responseText = await response.clone().text();
      console.error('❌ JSON parse error:', parseError);
      console.error('📄 Response text:', responseText || '(empty)');

      if (!response.ok) {
        return NextResponse.json(
          {
            error: {
              message: 'Erreur lors de la création du produit',
              details: responseText || 'Réponse vide du serveur',
              status: response.status
            }
          },
          { status: response.ok ? 500 : response.status }
        );
      }
    }

    if (!response.ok) {
      console.log(' Response not OK, returning error');
      return NextResponse.json(
        responseData || { error: { message: 'Erreur inconnue' } },
        { status: response.status }
      );
    }

    console.log('Product created successfully');
    return NextResponse.json(responseData, { status: response.status });

  } catch (error) {
    console.error('❌ Error in upload-product route:', error);
    return NextResponse.json(
      {
        error: {
          message: error instanceof Error ? error.message : 'Erreur serveur interne'
        }
      },
      { status: 500 }
    );
  }
}
