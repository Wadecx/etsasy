// Script pour obtenir le Bearer token depuis l'API
const fs = require('fs');
const path = require('path');

async function getToken() {
  const API_URL = 'https://illustrational-shayna-noncommunicating.ngrok-free.dev';
  const USERNAME = 'admin';
  const PASSWORD = '1234';

  try {
    console.log('Récupération du token...');

    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true',
      },
      body: JSON.stringify({
        mail: 'admin@admin.com', // Utiliser l'email de l'admin
        password: PASSWORD,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Erreur ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    console.log('Réponse de l\'API:', data);

    // Le token peut être dans différents champs selon l'API
    const token = data.token || data.access_token || data.bearerToken || data.accessToken;

    if (!token) {
      console.error('Structure de la réponse:', JSON.stringify(data, null, 2));
      throw new Error('Token non trouvé dans la réponse. Vérifiez la structure ci-dessus.');
    }

    console.log('\nToken obtenu:', token);

    // Lire le fichier .env actuel
    const envPath = path.join(__dirname, '..', '.env');
    let envContent = fs.readFileSync(envPath, 'utf8');

    // Mettre à jour ou ajouter NEXT_PUBLIC_BEARER_TOKEN
    if (envContent.includes('NEXT_PUBLIC_BEARER_TOKEN=')) {
      envContent = envContent.replace(/NEXT_PUBLIC_BEARER_TOKEN=.*/, `NEXT_PUBLIC_BEARER_TOKEN=${token}`);
    } else {
      envContent += `\nNEXT_PUBLIC_BEARER_TOKEN=${token}\n`;
    }

    // Écrire le fichier .env
    fs.writeFileSync(envPath, envContent);

    console.log('\n✅ Token ajouté au fichier .env avec succès!');
    console.log('Vous pouvez maintenant utiliser process.env.NEXT_PUBLIC_BEARER_TOKEN dans votre code.');

  } catch (error) {
    console.error('❌ Erreur:', error.message);
    process.exit(1);
  }
}

getToken();
