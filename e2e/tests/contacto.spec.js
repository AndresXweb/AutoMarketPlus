import { test, expect } from '@playwright/test';

test('enviar el formulario de contacto muestra la confirmación', async ({ page }) => {
  const asunto = `Prueba E2E ${Date.now()}`;
  const nombre = page.getByRole('textbox', { name: 'Nombre' });
  await page.goto('/contacto');

  await expect(async () => {
    await nombre.fill('Usuario de prueba');
    await page.getByRole('textbox', { name: 'Correo' }).fill('prueba@example.com');
    await page.getByRole('textbox', { name: 'Teléfono' }).fill('3000000000');
    await page.getByRole('textbox', { name: 'Asunto' }).fill(asunto);
    await page.getByRole('textbox', { name: 'Mensaje' }).fill('Mensaje enviado por una prueba automática.');
    await expect(nombre).toHaveValue('Usuario de prueba');
  }).toPass({ timeout: 10_000 });

  await page.getByRole('button', { name: 'Enviar' }).click();

  // Éxito en UI o toast; si el server falla, al menos no debe quedar el botón "Enviando…"
  await expect(
    page.getByText(/Gracias\. Te respondemos|Mensaje enviado/i)
  ).toBeVisible({ timeout: 15_000 });
});