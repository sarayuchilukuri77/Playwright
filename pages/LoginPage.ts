import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async clickGoogleSignIn() {
    const [popup] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.page.locator('.googleSignIn').click()
    ]);
    return popup;
  }

  async loginWithInvalidEmail(popup: Page, email: string) {
    await popup.getByRole('textbox', { name: 'Email or phone' }).fill(email);
    await popup.getByRole('button', { name: 'Next' }).click();
    await expect(popup.getByRole('heading', { name: /Couldn’t sign you in/i })).toBeVisible();
  }
}
