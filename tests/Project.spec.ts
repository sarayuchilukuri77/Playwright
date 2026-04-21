// import { test, expect } from '@playwright/test';
// import testData from '../testData.json';

//   test('@smoke TC01 - Upcoming Honda Bikes below 4 Lakh', async ({ page }, testInfo) => {
 
//   await page.goto(testData.baseURL);
//   await page.waitForLoadState('networkidle');
//   await page.screenshot({ path: 'screenshots/homepage.png' });
//   await testInfo.attach('homepage.png', { path:'screenshots/homepage.png', contentType: 'image/png' });
 
//   await page.getByText('NEW BIKES', { exact: true }).click();
//   await page.getByRole('link', { name: 'Upcoming Bikes' }).click();
//   await page.getByRole('link', { name: 'Honda' }).click();
//   await page.screenshot({ path: 'screenshots/Bikes_List.png' });
//   await testInfo.attach('Bikes_List.png', { path:'screenshots/Bikes_List.png', contentType: 'image/png' });
 
//   await page.waitForSelector('div.mke-ryt');
 
//   const bikes = page.locator('div.mke-ryt');
//   const bikeCount = await bikes.count();
 
//   console.log(`\nUpcoming Honda Bikes Found: ${bikeCount}\n`);
 
//   for (let i = 0; i < bikeCount; i++) {
//     const bike = bikes.nth(i);
 
//     const bikeName = await bike.locator('strong').innerText();
//     const priceText = await bike.locator('div.b.fnt-15').innerText();
//     const launchDate = await bike.locator('div.clr-try').innerText();
 
//     console.log(`Bike Name   : ${bikeName}`);
//     console.log(`Price       : ${priceText}`);
//     console.log(`Launch Date : ${launchDate}`);
//     console.log('--------------------------------');
    
//   }
// });

// test('@smoke TC02 - Used Cars in Chennai (Top 10 Popular Models)', async ({ page }, testInfo) => {
 
//   await page.goto(testData.baseURL);
//   await page.waitForLoadState('networkidle');
//   await page.getByText('MORE', { exact: true }).click();
//   await page.getByRole('link', { name: 'Used Cars' }).click();
//   await page.getByTitle('Chennai').click();
 
//   await page.screenshot({path:"screenshots/Used_Cars_Chennai.png"});
//   await testInfo.attach('Used_Cars_Chennai.png',{path:'screenshots/Used_Cars_Chennai.png',contentType:'image/png'},)
//   await page.waitForSelector('div.col-lg-8.zw-sr-GridWidth');
 
//   const cars = page.locator('div.col-lg-8.zw-sr-GridWidth');
//   const totalCars = await cars.count();
//   const carsToExtract = Math.min(10, totalCars);
 
//   console.log(`\nExtracting ${carsToExtract} Used Cars in Chennai\n`);
 
//   for (let i = 0; i < carsToExtract; i++) {
//     const car = cars.nth(i);
 
//     const carName = await car.locator('a.fnt-22').innerText();
 
//     const locationLocator = car.locator('span.zc-7');
//     const location =
//       (await locationLocator.count()) > 0
//         ? await locationLocator.innerText()
//         : 'Location Not Available';
 
//     const priceLocator = car.locator('span.zw-cmn-price');
//     const price =
//       (await priceLocator.count()) > 0
//         ? await priceLocator.innerText()
//         : 'Price Not Available';
 
//     const fuelLocator = car.locator('li[itemprop="fuelType"]');
//     const fuel =
//       (await fuelLocator.count()) > 0
//         ? await fuelLocator.innerText()
//         : 'Fuel Info Not Available';
 
//     console.log(`Car Name : ${carName}`);
//     console.log(`Location : ${location}`);
//     console.log(`Price    : ${price}`);
//     console.log(`Fuel     : ${fuel}`);
//     console.log('--------------------------------');
//   }
// });
// test('@smoke TC03 - Invalid Google Login Error Capture', async ({ page }, testInfo) => {
 
//   await page.goto(testData.baseURL);
//   await page.waitForLoadState('networkidle');
 
//   await page.locator('#des_lIcon').click();
 
//   // ✅ Correct popup handling
//   const [popup] = await Promise.all([
//     page.waitForEvent('popup'),
//     page.locator('.googleSignIn').click()
//   ]);
 
 
//   await popup.getByRole('textbox', { name: 'Email or phone' }).fill(testData.email);
 
//   await popup.getByRole('button', { name: 'Next' }).click();
 
//   await expect(popup.getByRole('heading', { name: /Couldn’t sign you in/i })).toBeVisible();
 
 
//   console.log('Invalid Google login error captured successfully');
// });
