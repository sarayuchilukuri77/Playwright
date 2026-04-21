import { test } from '@playwright/test';
import testData from '../testData.json';
import { HomePage } from '../pages/HomePage';
import { CarsPage } from '../pages/CarsPage';

test('Used Cars in Chennai (Top 10 Popular Models)', async ({ page }, testInfo) => {
  const homePage = new HomePage(page);
  const carsPage = new CarsPage(page);

  await homePage.goto(testData.baseURL);
  await homePage.clickMore();
  await homePage.clickUsedCars();
  await carsPage.selectCity('Chennai');

  await page.screenshot({ path: "screenshots/Used_Cars_Chennai.png" });
  await testInfo.attach('Used_Cars_Chennai.png', { path:'screenshots/Used_Cars_Chennai.png', contentType:'image/png' });

  await carsPage.waitForCarsList();
  const cars = await carsPage.getCars();
  const totalCars = await cars.count();
  const carsToExtract = Math.min(10, totalCars);

  console.log(`\nExtracting ${carsToExtract} Used Cars in Chennai\n`);

  for (let i = 0; i < carsToExtract; i++) {
    const carDetails = await carsPage.extractCarDetails(cars.nth(i));
    console.log(carDetails);
    console.log('--------------------------------');
  }
});
