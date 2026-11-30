
import { test, expect } from '@playwright/test';

test('GET - Verify user details', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/users/1'
    );

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.id).toBe(1);

    expect(data.name).toBeTruthy();

    expect(data.email).toContain('@');

});


test('POST - Create a new user', async ({ request }) => {

    const response = await request.post(
        'https://jsonplaceholder.typicode.com/users',
        {
            data: {
                name: 'Nandana',
                username: 'nandana123',
                email: 'nandana@example.com'
            }
        }
    );

    expect(response.status()).toBe(201);

    const data = await response.json();

    expect(data.name).toBe('Nandana');

    expect(data.username).toBe('nandana123');

});


test('PUT - Update user details', async ({ request }) => {

    const response = await request.put(
        'https://jsonplaceholder.typicode.com/users/1',
        {
            data: {
                name: 'Nandana Updated',
                email: 'updated@example.com'
            }
        }
    );

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.name).toBe('Nandana Updated');

});


test('PUT - Update user details - Verify updated user', async ({ request }) => {
    const response = await request.put(
        'https://jsonplaceholder.typicode.com/users/1',
        {
            data: {
                name: 'Nandana Updated',
                email: 'updated@example.com'
            }
        }
    );

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.name).toBe('Nandana Updated');

});
