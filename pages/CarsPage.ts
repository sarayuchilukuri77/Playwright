import { Page } from '@playwright/test';

export class CarsPage {
  constructor(private page: Page) {}

  async selectCity(city: string) {
    await this.page.getByTitle(city).click();
  }

  async waitForCarsList() {
    await this.page.waitForSelector('div.col-lg-8.zw-sr-GridWidth');
  }

  async getCars() {
    return this.page.locator('div.col-lg-8.zw-sr-GridWidth');
  }

  async extractCarDetails(carLocator: any) {
    const carName = await carLocator.locator('a.fnt-22').innerText();

    const locationLocator = carLocator.locator('span.zc-7');
    const location =
      (await locationLocator.count()) > 0? await locationLocator.innerText(): 'Location Not Available';

    const priceLocator = carLocator.locator('span.zw-cmn-price');
    const price =
      (await priceLocator.count()) > 0
        ? await priceLocator.innerText()
        : 'Price Not Available';

    const fuelLocator = carLocator.locator('li[itemprop="fuelType"]');
    const fuel =
      (await fuelLocator.count()) > 0
        ? await fuelLocator.innerText()
        : 'Fuel Info Not Available';

    return { carName, location, price, fuel };
  }
}
