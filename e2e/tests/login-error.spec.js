import { test, expect } from '@playwright/test';

test('login con contraseña incorrecta no entra y sigue en login', async ({ page }) => {
  await page.goto('/login');

  await page.getByRole('textbox', { name: 'Correo' }).fill('usuario.inexistente@example.com');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('clave-incorrecta-123');
  await page.locator('form').getByRole('button', { name: 'Entrar' }).click();

  // Sin auth configurado en CI no hay toast fiable; no debe redirigir al home
  await page.waitForTimeout(2000);
  await expect(page).toHaveURL(/login/);
  await expect(page.getByRole('heading', { name: /Entrar|Crear cuenta/i })).toBeVisible();
});