import { expect, test } from '@playwright/test';

test.describe('Posts API', () => {
  test('GET /posts/1 returns a post with the expected schema', async ({ request }) => {
    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({
      userId: expect.any(Number),
      id: 1,
      title: expect.any(String),
      body: expect.any(String),
    });
  });

  test('POST /posts creates a post and echoes the payload', async ({ request }) => {
    const payload = { title: 'QA assignment', body: 'Created by Playwright', userId: 1 };

    const response = await request.post('/posts', { data: payload });

    expect(response.status()).toBe(201);
    expect(await response.json()).toEqual({ ...payload, id: expect.any(Number) });
  });
});
