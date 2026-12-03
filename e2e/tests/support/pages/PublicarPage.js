// e2e/tests/support/pages/PublicarPage.js
export class PublicarPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/publicar');
  }

  get headingPublicar() {
    return this.page.getByRole('heading', { name: /publicar anuncio/i });
  }

  get loginHeading() {
    return this.page.getByRole('heading', { name: /^Entrar$/i });
  }

  get loginSubmit() {
    return this.page.locator('form').getByRole('button', { name: /^Entrar$/i });
  }

  get titleInput() {
    return this.page.getByRole('textbox', { name: /^Título$/i });
  }

  get modelInput() {
    return this.page.getByRole('textbox', { name: /Línea de vehículo/i });
  }

  get description() {
    return this.page.getByRole('textbox', { name: /^Descripción$/i });
  }

  get submit() {
    return this.page.locator('form').getByRole('button', { name: /publicar|enviar/i });
  }

  /** Gate de auth: o bien heading Entrar o submit del login */
  async expectAuthGate() {
    await this.loginHeading
      .or(this.loginSubmit)
      .first()
      .waitFor({ state: 'visible', timeout: 15_000 });
  }
}