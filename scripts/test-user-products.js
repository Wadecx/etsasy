// Script pour tester la récupération des produits d'un utilisateur
const API_URL = 'https://illustrational-shayna-noncommunicating.ngrok-free.dev';
const BEARER_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiYWRtaW4iLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJVc2VyIiwiZXhwIjoxNzY4NDA0OTY0LCJpc3MiOiJFdHNhc3lBUEkiLCJhdWQiOiJFdHNhc3lDbGllbnQifQ.3P-Pm2Gv50jTY9ycJQ-UivMzcf-50I2H8bRbjuIM9ks';
const USER_ID = 1;

async function testUserProducts() {
  try {
    console.log('Test 1: GET /api/users/{userId}/products...');
    const response1 = await fetch(`${API_URL}/api/users/${USER_ID}/products`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${BEARER_TOKEN}`,
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true',
      },
    });

    console.log('Status:', response1.status);
    if (response1.ok) {
      const data1 = await response1.json();
      console.log('Products:', JSON.stringify(data1, null, 2));
    } else {
      console.log('Error:', await response1.text());
    }

    console.log('\n---\n');

    console.log('Test 2: GET /api/users/{userId}...');
    const response2 = await fetch(`${API_URL}/api/users/${USER_ID}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${BEARER_TOKEN}`,
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true',
      },
    });

    console.log('Status:', response2.status);
    if (response2.ok) {
      const data2 = await response2.json();
      console.log('User info:', JSON.stringify(data2, null, 2));
    } else {
      console.log('Error:', await response2.text());
    }

  } catch (error) {
    console.error('Error:', error.message);
  }
}

testUserProducts();
