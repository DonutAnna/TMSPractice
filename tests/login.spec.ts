import { test, expect } from '@playwright/test';

test.beforeEach('login with valid username and password', async ({ page }) => {
  await page.goto('https://tms.globaltranz.com/');

    await page.locator('#Username').fill("s.duan");
    await page.locator('#Password').fill("Duan1218!");
    await page.getByRole('button', { name: 'LOGIN' }).click();

  await expect(page).toHaveURL('https://tms.globaltranz.com/sales-order-board/ltl');
});

test.skip('all navigation bars are visible', async ({ page }) => {
 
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

test.skip('create order', async ({ page }) => {
    await page.getByText('Create').click();
    
    await page.locator('.customSelect__dropdown-indicator').click();
    await page.getByText('LTL', { exact: true }).click();
    await page.getByText('Enter customer name', { exact: true }).fill("53770");
    

  });
   
//Click Order button and verify that it has All orders, pending and quotes etc in the nav bars. Verify it has the table has Bill of Lading # column, Generated On and Pick up Date and Status column and verify the items are more than 10

test('order page', async ({ page }) => {
    await page.getByText('Orders', { exact: true }).click();
    await expect(page.getByRole('tab', { name: 'All Orders' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Pending' })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Quotes' })).toBeVisible();
   
    const bolColumn = page.getByRole('columnheader', {name: 'Bill of Lading (BOL) #'});
    const generatedOnColumn = page.getByRole('columnheader', { name: 'Generated On' });
    const pickupDateColumn = page.getByRole('columnheader', { name: 'Pick up Date' });
    const statusColumn = page.getByRole('columnheader', { name: 'Status' });
  
    await expect(bolColumn).toBeVisible();
    await expect(generatedOnColumn).toBeVisible();
    await expect(pickupDateColumn).toBeVisible();
    await expect(statusColumn).toBeVisible();

    const generatedOnCells = page.locator('.ag-cell[col-id="generatedOn"]');
    const pickupDateCells = page.locator('.ag-cell[col-id="pickupDate"]');
    const statusCells = page.locator('.ag-cell[col-id="status"]');
    const bolCells = page.locator('.ag-cell[col-id="billOfLading"]');

    expect(await bolCells.count()).toBeGreaterThan(10);
    expect(await generatedOnCells.count()).toBeGreaterThan(10);
    expect(await pickupDateCells.count()).toBeGreaterThan(10);
    expect(await statusCells.count()).toBeGreaterThan(10);
    
});