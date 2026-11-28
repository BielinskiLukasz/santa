import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { expect, test } from '@playwright/test';

test('aplikacja nie wykonuje zapytań sieciowych poza własnym serwerem', async ({ page, baseURL }) => {
  const external: string[] = [];
  page.on('request', (request) => {
    const url = request.url();
    const allowed =
      (baseURL !== undefined && url.startsWith(baseURL)) ||
      url.startsWith('data:') ||
      url.startsWith('blob:') ||
      url.startsWith('ws:') ||
      url.startsWith('wss:');
    if (!allowed) external.push(url);
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Ustaw hasło' })).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(external).toEqual([]);
});

test('aplikacja działa z pliku dist/index.html (file://) i przeżywa ponowne otwarcie', async ({ page }) => {
  const fileUrl = pathToFileURL(resolve(process.cwd(), 'dist/index.html')).href;
  await page.goto(fileUrl);
  await expect(page.getByRole('heading', { name: 'Ustaw hasło' })).toBeVisible();
  await page.getByLabel('Hasło (min. 8 znaków)').fill('haslo-testowe-123');
  await page.getByLabel('Powtórz hasło').fill('haslo-testowe-123');
  await page.getByRole('button', { name: 'Zapisz hasło' }).click();
  await expect(page.getByRole('heading', { name: 'Strefa admina' })).toBeVisible();
  await page.getByRole('button', { name: 'Zamknij strefę' }).click();
  await page.getByRole('button', { name: 'Zablokuj aplikację' }).click();
  await expect(page.getByRole('heading', { name: 'Odblokuj wydarzenie' })).toBeVisible();
  await page.getByLabel('Hasło operatora').fill('haslo-testowe-123');
  await page.getByRole('button', { name: 'Odblokuj', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Przygotujmy wydarzenie' })).toBeVisible();
});
