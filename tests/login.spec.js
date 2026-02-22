import { test, expect } from '@playwright/test';
import {loginPage} from '../pages/login.js';
test('test', async ({ page }) => {
  const LoginPage=new loginPage(page);
  await page.goto('https://the-internet.herokuapp.com/login ');
  await LoginPage.login('Tomsmith','SuperSecretPassword');
});