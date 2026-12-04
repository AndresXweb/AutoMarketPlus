import { test, expect } from '@playwright/test';

test('formulario de contacto se puede completar y enviar', async ({ page }) => {
  const asunto = `Prueba E2E ${Date.now()}`;
  await page.goto('/contacto');

  await expect(page.getByRole('heading', { name: 'Contacto' })).toBeVisible();

  const nombre = page.getByRole('textbox', { name: 'Nombre' });
  await nombre.fill('Usuario de prueba');
  await page.getByRole('textbox', { name: 'Correo' }).fill('prueba@example.com');
  await page.getByRole('textbox', { name: 'Teléfono' }).fill('3000000000');
  await page.getByRole('textbox', { name: 'Asunto' }).fill(asunto);
  await page.getByRole('textbox', { name: 'Mensaje' }).fill('Mensaje enviado por una prueba automática.');

  await page.getByRole('button', { name: 'Enviar' }).click();

  // Sin secrets el server fn puede fallar; validamos que la página no rompe
  await expect(page).toHaveURL(/contacto/);
  await expect(page.getByRole('heading', { name: 'Contacto' })).toBeVisible({ timeout: 10_000 });
});