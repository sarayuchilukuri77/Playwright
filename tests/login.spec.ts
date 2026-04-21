import { test } from '@playwright/test';
import testData from '../testData.json';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

test('Invalid Google Login Error Capture', async ({ page }) => {
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  await homePage.goto(testData.baseURL);
  await homePage.clickLoginIcon();

  const popup = await loginPage.clickGoogleSignIn();
  await loginPage.loginWithInvalidEmail(popup, testData.email);

  console.log('Invalid Google login error captured successfully');
});
