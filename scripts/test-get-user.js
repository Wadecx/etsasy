// Script pour tester la récupération des infos utilisateur
const API_URL = 'https://illustrational-shayna-noncommunicating.ngrok-free.dev';
const BEARER_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiYWRtaW4iLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJVc2VyIiwiZXhwIjoxNzY4NDA0OTY0LCJpc3MiOiJFdHNhc3lBUEkiLCJhdWQiOiJFdHNhc3lDbGllbnQifQ.3P-Pm2Gv50jTY9ycJQ-UivMzcf-50I2H8bRbjuIM9ks';

async function testGetUser() {
  try {
    // Essayer /api/users/me ou /api/auth/me
    console.log('Test 1: GET /api/users/me...');
    const response1 = await fetch(`${API_URL}/api/users/me`, {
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
      console.log('Response:', JSON.stringify(data1, null, 2));
    } else {
      console.log('Failed:', await response1.text());
    }

    console.log('\n---\n');

    // Essayer /api/auth/me
    console.log('Test 2: GET /api/auth/me...');
    const response2 = await fetch(`${API_URL}/api/auth/me`, {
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
      console.log('Response:', JSON.stringify(data2, null, 2));
    } else {
      console.log('Failed:', await response2.text());
    }

  } catch (error) {
    console.error('Error:', error.message);
  }
}

testGetUser();
