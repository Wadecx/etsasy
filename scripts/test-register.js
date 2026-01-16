// Script de test pour l'inscription
async function testRegister() {
  const API_URL = 'https://illustrational-shayna-noncommunicating.ngrok-free.dev';
  const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiYWRtaW4iLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJVc2VyIiwiZXhwIjoxNzY4NDA0OTY0LCJpc3MiOiJFdHNhc3lBUEkiLCJhdWQiOiJFdHNhc3lDbGllbnQifQ.3P-Pm2Gv50jTY9ycJQ-UivMzcf-50I2H8bRbjuIM9ks';

  // Test avec JSON dans le body
  const testData = {
    nom: 'TestUserJSON',
    motDePasse: 'Test1234',
    mail: 'testjson@example.com',
  };

  console.log('🚀 Test d\'inscription utilisateur (avec JSON body)\n');
  console.log('URL:', `${API_URL}/api/users`);
  console.log('Méthode: POST');
  console.log('Headers:', {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Authorization': `Bearer ${TOKEN.substring(0, 20)}...`,
    'ngrok-skip-browser-warning': 'true',
  });
  console.log('Body:', JSON.stringify(testData, null, 2));
  console.log('\n📤 Envoi de la requête...\n');

  try {
    const response = await fetch(`${API_URL}/api/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${TOKEN}`,
        'ngrok-skip-browser-warning': 'true',
      },
      body: JSON.stringify(testData),
    });

    console.log('📥 Réponse reçue:');
    console.log('Status:', response.status, response.statusText);
    console.log('Headers:', Object.fromEntries(response.headers.entries()));

    const responseText = await response.text();
    console.log('Body:', responseText);

    if (response.ok) {
      console.log('\n✅ Inscription réussie!');
      try {
        const data = JSON.parse(responseText);
        console.log('Data:', JSON.stringify(data, null, 2));
      } catch (e) {
        // Response is not JSON
      }
    } else {
      console.log('\n❌ Erreur:', response.status, response.statusText);
    }
  } catch (error) {
    console.error('❌ Erreur lors de la requête:', error.message);
  }
}

testRegister();
