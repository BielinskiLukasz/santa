import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

const PASSWORD = 'haslo-testowe-123';

async function configureEvent(page: Page, count: number, budget: number) {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Ustaw hasło' })).toBeVisible();
  await page.getByLabel('Hasło (min. 8 znaków)').fill(PASSWORD);
  await page.getByLabel('Powtórz hasło').fill(PASSWORD);
  await page.getByRole('button', { name: 'Zapisz hasło' }).click();
  await expect(page.getByRole('heading', { name: 'Strefa admina' })).toBeVisible();
  for (let index = 0; index < count; index += 1) {
    await page.getByRole('button', { name: 'Dodaj uczestnika' }).click();
  }
  const names = page.getByPlaceholder('Imię');
  await expect(names).toHaveCount(count);
  for (let index = 0; index < count; index += 1) {
    await names.nth(index).fill(`Osoba ${index + 1}`);
  }
  await page.getByRole('button', { name: 'Wylosuj zwierzęta' }).click();
  await page.getByRole('button', { name: 'Zapisz konfigurację' }).click();
  await page.getByRole('button', { name: 'Zatwierdź i zacznij' }).click();
  await expect(page.getByRole('heading', { name: 'Wspólny budżet' })).toBeVisible();
  await page.getByLabel('Kwota na jeden prezent').fill(String(budget));
  await page.getByRole('button', { name: 'Zatwierdź budżet' }).click();
  await page.getByRole('button', { name: 'Rozpocznij losowanie' }).click();
  await expect(page.locator('[data-animal-slot]')).toHaveCount(count);
}

async function drawOnce(page: Page, slotIndex: number, giverName: string) {
  // After a ceremony the actor needs a moment to walk back; the main button
  // becomes available again only when the circle is ready for the next draw.
  await expect(page.getByRole('button', { name: 'Wskaż, kto losuje' })).toBeEnabled();
  await page.locator('[data-animal-slot]').nth(slotIndex).click();
  await page.getByRole('button', { name: /Losuje:/ }).click();
  await expect(page.getByText(`Teraz losuje ${giverName}. Reszta odwraca wzrok.`)).toBeVisible();
  await page.getByRole('button', { name: 'Jestem gotowy/a' }).click();
  await page.getByRole('button', { name: 'Zamknij' }).last().click();
}

async function openAdmin(page: Page) {
  await page.getByRole('button', { name: 'Strefa admina' }).click();
  await page.getByLabel('Hasło operatora').fill(PASSWORD);
  await page.getByRole('button', { name: 'Otwórz strefę admina' }).click();
  // The gate dialog shares the "Strefa admina" heading; the close button only
  // exists once the zone itself is open and the gate is gone.
  await expect(page.getByRole('button', { name: 'Zamknij strefę' })).toBeVisible();
}

test.describe('scenariusz QA', () => {
  test.use({ viewport: { width: 3840, height: 2160 } });

  test('12 uczestników mieści się na polanie przy 3840×2160', async ({ page }) => {
    test.setTimeout(180_000);
    await configureEvent(page, 12, 150);
    await expect(page.locator('[data-nameplate]')).toHaveCount(12);
    await drawOnce(page, 11, 'Osoba 12');
    await drawOnce(page, 10, 'Osoba 11');
    await expect(page.getByText('Wylosowało 2 z 12 osób.')).toBeVisible();
    await expect(page.locator('[data-badge="drawn"]')).toHaveCount(2);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
  });
});

test('cofnięcie ostatniego losowania zwalnia przydział i pozwala losować ponownie', async ({ page }) => {
  test.setTimeout(180_000);
  await configureEvent(page, 7, 100);
  await drawOnce(page, 6, 'Osoba 7');
  await expect(page.locator('[data-badge="drawn"]')).toHaveCount(1);

  await openAdmin(page);
  await page.getByLabel('Hasło operatora').fill(PASSWORD);
  await page.getByRole('button', { name: 'Cofnij ostatnie losowanie' }).click();
  await page.getByRole('button', { name: 'Na pewno cofnąć ostatnie losowanie?' }).click();
  await expect(page.getByText('Cofnięto ostatnie losowanie.')).toBeVisible();
  await page.getByRole('button', { name: 'Zamknij strefę' }).click();
  await expect(page.locator('[data-badge="drawn"]')).toHaveCount(0);
  await expect(page.getByText('Wylosowało 0 z 7 osób.')).toBeVisible();

  await drawOnce(page, 6, 'Osoba 7');
  await expect(page.locator('[data-badge="drawn"]')).toHaveCount(1);
});

test('eksport i import kopii zapasowej odtwarza wydarzenie po resecie całości', async ({ page }) => {
  test.setTimeout(180_000);
  await configureEvent(page, 7, 100);
  await drawOnce(page, 6, 'Osoba 7');
  await expect(page.locator('[data-badge="drawn"]')).toHaveCount(1);

  await openAdmin(page);
  await page.getByLabel('Hasło operatora').fill(PASSWORD);
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Pobierz kopię' }).click();
  const download = await downloadPromise;
  const backupPath = await download.path();
  if (!backupPath) throw new Error('Brak pobranej kopii.');

  await page.getByLabel('Aby potwierdzić, wpisz RESET').nth(1).fill('RESET');
  await page.getByRole('button', { name: 'Usuń wszystko' }).click();
  await expect(page.getByRole('heading', { name: 'Ustaw hasło' })).toBeVisible();

  await page.getByLabel('Hasło (min. 8 znaków)').fill('zupełnie-inne-haslo');
  await page.getByLabel('Powtórz hasło').fill('zupełnie-inne-haslo');
  await page.getByRole('button', { name: 'Zapisz hasło' }).click();
  await expect(page.getByRole('heading', { name: 'Strefa admina' })).toBeVisible();

  await page.getByLabel('Hasło operatora').fill(PASSWORD);
  await page.locator('input[type="file"]').setInputFiles(backupPath);
  await page.getByLabel('Rozumiem, że import nadpisze obecny zapis.').check();
  await page.getByRole('button', { name: 'Importuj kopię' }).click();
  await expect(page.getByText('Zaimportowano kopię zapasową.')).toBeVisible();

  await page.getByRole('button', { name: 'Zamknij strefę' }).click();
  await expect(page.getByText('Wylosowało 1 z 7 osób.')).toBeVisible();
  await expect(page.locator('[data-badge="drawn"]')).toHaveCount(1);
});
