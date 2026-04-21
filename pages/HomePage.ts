import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto(baseURL: string) {
    await this.page.goto(baseURL);
    await this.page.waitForLoadState('networkidle');
  }

  async clickNewBikes() {
    await this.page.getByText('NEW BIKES', { exact: true }).click();
  }

  async clickUpcomingBikes() {
    await this.page.getByRole('link', { name: 'Upcoming Bikes' }).click();
  }

  async clickHonda() {
    await this.page.getByRole('link', { name: 'Honda' }).click();
  }

  async clickMore() {
    await this.page.getByText('MORE', { exact: true }).click();
  }

  async clickUsedCars() {
    await this.page.getByRole('link', { name: 'Used Cars' }).click();
  }

  async clickLoginIcon() {
    await this.page.locator('#des_lIcon').click();
  }
}
