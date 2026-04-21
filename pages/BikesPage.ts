import { Page } from '@playwright/test';

export class BikesPage {
  constructor(private page: Page) {}

  async waitForBikesList() {
    await this.page.waitForSelector('div.mke-ryt');
  }

  async getBikes() {
    return this.page.locator('div.mke-ryt');
  }

  async extractBikeDetails(bikeLocator: any) {
    const bikeName = await bikeLocator.locator('strong').innerText();
    const priceText = await bikeLocator.locator('div.b.fnt-15').innerText();
    const launchDate = await bikeLocator.locator('div.clr-try').innerText();

    return { bikeName, priceText, launchDate };
  }
}
