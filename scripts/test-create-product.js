// Script pour tester la création d'un produit
const API_URL = 'https://illustrational-shayna-noncommunicating.ngrok-free.dev';
const BEARER_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiYWRtaW4iLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJVc2VyIiwiZXhwIjoxNzY4NDA0OTY0LCJpc3MiOiJFdHNhc3lBUEkiLCJhdWQiOiJFdHNhc3lDbGllbnQifQ.3P-Pm2Gv50jTY9ycJQ-UivMzcf-50I2H8bRbjuIM9ks';
const USER_ID = 1; // ID de l'utilisateur admin

async function testCreateProduct() {
  const testProduct = {
    idUtil: USER_ID,
    nom: 'Produit Test',
    description: 'Ceci est un produit de test',
    prix: 5000,
    categorie: 1,
  };

  try {
    console.log('Test: Création d\'un produit...');
    console.log('Endpoint:', `${API_URL}/api/users/${USER_ID}/products`);
    console.log('Body:', JSON.stringify(testProduct, null, 2));

    const response = await fetch(`${API_URL}/api/users/${USER_ID}/products`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${BEARER_TOKEN}`,
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true',
      },
      body: JSON.stringify(testProduct),
    });

    console.log('Status:', response.status);
    const data = await response.json();
    console.log('Response:', JSON.stringify(data, null, 2));

  } catch (error) {
    console.error('Error:', error.message);
  }
}

testCreateProduct();
