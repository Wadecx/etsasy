// Script pour tester la récupération de la liste des utilisateurs
const API_URL = 'https://illustrational-shayna-noncommunicating.ngrok-free.dev';
const BEARER_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiYWRtaW4iLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJVc2VyIiwiZXhwIjoxNzY4NDA0OTY0LCJpc3MiOiJFdHNhc3lBUEkiLCJhdWQiOiJFdHNhc3lDbGllbnQifQ.3P-Pm2Gv50jTY9ycJQ-UivMzcf-50I2H8bRbjuIM9ks';

async function testGetUsers() {
  try {
    console.log('Test: GET /api/users...');
    const response = await fetch(`${API_URL}/api/users`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${BEARER_TOKEN}`,
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true',
      },
    });

    console.log('Status:', response.status);
    const data = await response.json();
    console.log('Response:', JSON.stringify(data, null, 2));

  } catch (error) {
    console.error('Error:', error.message);
  }
}

testGetUsers();
