import { test, expect } from '@playwright/test';

test('login con contraseña incorrecta muestra error', async ({ page }) => {
  await page.goto('/login');

  await page.getByRole('textbox', { name: 'Correo' }).fill('usuario.inexistente@example.com');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('clave-incorrecta-123');
  await page.locator('form').getByRole('button', { name: 'Entrar' }).click();

  // Mensaje de error en párrafo o toast de sonner
  await expect(
    page.locator('p.text-danger')
      .or(page.getByText(/incorrectos|inválid|error|falló|no se pudo|credenciales|invalid|failed/i))
      .or(page.locator('[data-sonner-toast]'))
  ).toBeVisible({ timeout: 15_000 });
});