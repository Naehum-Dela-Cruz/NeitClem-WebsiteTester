import { test, expect } from '@playwright/test';

test('Micro Cyber quote, proposal and PDF generation', async ({ page }) => {
  test.setTimeout(120_000);

  // Auto-accept any browser confirm dialogs
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept().catch(() => { });
  });

  // ==========================================
  // STEP 1: Quote Inputs
  // ==========================================
  await page.goto('https://micro-cyber.gratusinc.org/');

  await page.getByRole('textbox', { name: 'NATURE OF BUSINESS' }).fill('retail');
  await page.getByText('Automotive Parts and').click(); // pick from the suggestion list
  await page.getByRole('textbox', { name: 'ANNUAL REVENUE' }).fill('15000');
  await page.getByLabel('LIMITS').selectOption('100000');
  await page.getByLabel('RETENTION').selectOption('2500');
  await page.getByRole('checkbox', { name: 'I confirm that the applicant' }).check();

  // ==========================================
  // STEP 2: Select quote option and approve
  // ==========================================
  await page.getByText('2', { exact: true }).click();
  await page.getByRole('cell', { name: 'Authorize' }).click();
  await page.getByRole('button', { name: 'Approve' }).click();

  // ==========================================
  // STEP 3: Insured Information
  // ==========================================
  await page.locator('input[name="insured_name"]').fill('Test ND');
  await page.locator('input[name="street_address"]').fill('Test st, test sub, test add');
  await page.locator('input[name="city"]').fill('Los Angeles');
  await page.getByRole('combobox').selectOption('CA');
  await page.locator('input[name="zip"]').fill('90041');
  await page.locator('input[name="company_website"]').fill('test.com');
  await page.getByRole('button', { name: 'Generate Formal Proposal' }).click();
  await page.getByRole('button', { name: 'Save Application' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();

  // ==========================================
  // STEP 4: PDF download
  // ==========================================
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Generate PDF' }).click(),
  ]);
  expect(download.suggestedFilename()).toBeTruthy();

  // ==========================================
  // STEP 5: External links open in new tabs
  // ==========================================
  for (const open of [
    () => page.getByRole('button', { name: 'Contact Agent' }).click(),
    () => page.getByRole('button', { name: 'Visit Company Website' }).click(),
    () => page.getByRole('link', { name: 'Connect' }).click(),
  ]) {
    const [popup] = await Promise.all([page.waitForEvent('popup'), open()]);
    expect(popup).toBeTruthy();
    await popup.close();
  }
});
