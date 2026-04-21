import { test } from '@playwright/test';
import testData from '../testData.json';
import { HomePage } from '../pages/HomePage';
import { BikesPage } from '../pages/BikesPage';

test('Upcoming Honda Bikes below 4 Lakh', async ({ page }, testInfo) => {
  const homePage = new HomePage(page);
  const bikesPage = new BikesPage(page);

  await homePage.goto(testData.baseURL);
  await page.screenshot({ path: 'screenshots/homepage.png' });
  await testInfo.attach('homepage.png', { path:'screenshots/homepage.png', contentType: 'image/png' });

  await homePage.clickNewBikes();
  await homePage.clickUpcomingBikes();
  await homePage.clickHonda();

  await page.screenshot({ path: 'screenshots/Bikes_List.png' });
  await testInfo.attach('Bikes_List.png', { path:'screenshots/Bikes_List.png', contentType: 'image/png' });

  await bikesPage.waitForBikesList();
  const bikes = await bikesPage.getBikes();
  const bikeCount = await bikes.count();

  console.log(`\nUpcoming Honda Bikes Found: ${bikeCount}\n`);

  for (let i = 0; i < bikeCount; i++) {
    const bikeDetails = await bikesPage.extractBikeDetails(bikes.nth(i));
    console.log(bikeDetails);
    console.log('--------------------------------');
  }
});
