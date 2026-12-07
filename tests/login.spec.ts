import { test, expect } from '@playwright/test';

test.beforeEach('login with valid username and password', async ({ page }) => {
  await page.goto('https://tms.globaltranz.com/');

    await page.locator('#Username').fill("s.duan");
    await page.locator('#Password').fill("Duan1218!");
    await page.getByRole('button', { name: 'LOGIN' }).click();

  await expect(page).toHaveURL('https://tms.globaltranz.com/sales-order-board/ltl');
});

test('all navigation bars are visible', async ({ page }) => {
 
    await expect(page.getByText('Orders', { exact: true })).toBeVisible();
    await expect(page.getByText('Create', { exact: true })).toBeVisible();
    await expect(page.getByText('Expedite', { exact: true })).toBeVisible();
    await expect(page.getByText('EXP Orders', { exact: true })).toBeVisible();
    await expect(page.getByText('Customer')).toBeVisible();
    await expect(page.getByText('User MGMT', { exact: true })).toBeVisible();
    await expect(page.getByText('Vendor', { exact: true })).toBeVisible();
    await expect(page.getByText('Rate Admin', { exact: true })).toBeVisible();
    await expect(page.getByText('Power BI', { exact: true })).toBeVisible();
});

test('create order', async ({ page }) => {
    await page.getByText('Create').click();
    
    await page.locator('.customSelect__dropdown-indicator').click();
    await page.getByText('LTL', { exact: true }).click();
    await page.getByText('Enter customer name', { exact: true }).fill("53770");
    

  });
   
//Click Order button and verify that it has All orders, pending and quotes etc in the nav bars. Verify it has the table has Bill of Lading # column, Generated On and Pick up Date and Status column and verify the items are more than 10

test('order page', async ({ page }) => {
    await page.getByText('Create').click();
    
    await page.locator('.customSelect__dropdown-indicator').click();
    await page.getByText('LTL', { exact: true }).click();
    await page.getByText('Enter customer name', { exact: true }).fill("53770");
    

  });