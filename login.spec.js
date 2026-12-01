import { test, expect } from '@playwright/test';

export const test('HBSU Admin Login', async ({ page }) => {

    // Open login page
    await page.goto('https://hbsuadmin.wagonslms.com/login');

    // Enter email
    await page.locator('#email').fill('admin@hbsu.ac.in');

    //click on continue
   await page.locator('button[type="submit"]').click();

    // Enter password
    await page.locator('#password').fill('admin123');

    // Click login
    await page.locator('button[type="submit"]').click();

    // Wait for dashboard or verify login success
    await page.waitForLoadState('networkidle');

    console.log('Login operation completed');

});