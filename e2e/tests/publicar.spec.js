import { test, expect } from '@playwright/test';
import { PublicarPage } from './support/pages/PublicarPage.js';

test.describe('Publicar anuncio (E2E)', () => {
  test('sin sesión: /publicar exige login y no muestra el formulario', async ({ page }) => {
    const publicar = new PublicarPage(page);
    await publicar.goto();

    await publicar.expectAuthGate();
    await expect(publicar.headingPublicar).toHaveCount(0);
    await expect(publicar.titleInput).toHaveCount(0);
  });

  test('desde el inicio, el enlace Publicar lleva a /publicar', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /^Publicar$/i }).first().click();
    await expect(page).toHaveURL(/\/publicar/);

    const publicar = new PublicarPage(page);
    await publicar.expectAuthGate();
  });

  test('sin sesión: permanece en flujo de auth (no hay submit de publicar)', async ({ page }) => {
    const publicar = new PublicarPage(page);
    await publicar.goto();
    await publicar.expectAuthGate();

    // El formulario de anuncio no debe estar disponible
    await expect(publicar.submit).toHaveCount(0);
    // Sí debe haber acción de entrar
    await expect(publicar.loginSubmit).toBeVisible();
  });
});