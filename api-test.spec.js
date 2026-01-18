const { test, expect } = require('@playwright/test');

// GET request test
test('API Test - GET request', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1'); // Ubah URL sesuai API yang Anda gunakan

  // Verifikasi status code
  expect(response.status()).toBe(200);

  // Verifikasi struktur data JSON yang diterima
  const data = await response.json();
  expect(data).toHaveProperty('id', 1);
  expect(data).toHaveProperty('title');
});

// POST request test
test('API Test - POST request', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'foo',
      body: 'bar',
      userId: 1
    }
  })

  // Verifikasi status code
  expect(response.status()).toBe(201);

  // Verifikasi data yang dikirim
  const data = await response.json();
  expect(data).toHaveProperty('title', 'foo');
  expect(data).toHaveProperty('body', 'bar');
});
