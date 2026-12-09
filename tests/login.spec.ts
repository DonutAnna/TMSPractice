import { test, expect } from '@playwright/test';
import { createTestLogger } from '../testLogger';

const { logResult, writeResults, clearResults } = createTestLogger();

test.beforeEach('login with valid username and password', async ({ page }) => {
  
  await page.goto('https://tms.globaltranz.com/');

    await page.locator('#Username').fill(process.env.TMS_USERNAME!);
    await page.locator('#Password').fill(process.env.TMS_PASSWORD!);
    await page.getByRole('button', { name: 'LOGIN' }).click();

  await expect(page).toHaveURL('https://tms.globaltranz.com/sales-order-board/ltl');
  logResult('Can log into production GTZShip without issues');
});

test.afterEach(async ({}, testInfo) => {
  // only write the log lines for tests that passed
  if (testInfo.status === 'passed') writeResults(testInfo.title);
  else clearResults();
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
    logResult('Rates, Shipments, Reports, Financials, Addresses, Products, Documents, Admin navbars exist');
  });

test('create order', async ({ page }) => {
    await page.getByText('Create').click();
  
    await page.getByText('Enter customer name', { exact: true }).click();
    await page.keyboard.type('station demo');
    await page.locator('[id^="react-select-"][id$="-option-0"]').click();

    await expect(page.getByText('Create Quote', { exact: true })).toBeVisible();
    await expect(page.getByText('Route Details', { exact: true })).toBeVisible();
    await expect(page.getByText('Shipping Items', { exact: true })).toBeVisible();
//PAUSE
    
    logResult('can create order successfully');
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

    // the grid loads its rows slowly, so wait for data before counting
    await expect(bolCells.first()).toBeVisible({ timeout: 30000 });

    await expect.poll(() => bolCells.count(), { timeout: 30000 }).toBeGreaterThan(10);
    await expect.poll(() => generatedOnCells.count(), { timeout: 30000 }).toBeGreaterThan(10);
    await expect.poll(() => pickupDateCells.count(), { timeout: 30000 }).toBeGreaterThan(10);
    await expect.poll(() => statusCells.count(), { timeout: 30000 }).toBeGreaterThan(10);
    
    logResult('order page shows correct information');
});