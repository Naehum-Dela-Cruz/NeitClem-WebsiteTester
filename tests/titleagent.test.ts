import { test, expect } from '@playwright/test';

test('Title Agent Application end-to-end submission', async ({ page }) => {
  test.setTimeout(180_000); // Long multi-step form

  // Auto-accept any browser confirm dialogs
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept().catch(() => { });
  });

  // Custom box-indicator widgets toggle on click, so every click below is kept
  // exactly as recorded; only focus clicks, overwritten fills and key presses were removed.
  const next = page.getByRole('button', { name: 'Continue →' });

  // ==========================================
  // STEP 1: Business Information
  // ==========================================
  await page.goto('https://title-agent.gratusinc.org/');
  await page.getByRole('button', { name: 'Start Application' }).click();

  await page.getByRole('textbox', { name: 'Enter legal business name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter address' }).fill('Test st, test sub, test add');
  await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angeles');
  await page.getByRole('textbox', { name: 'Enter state' }).fill('California');
  await page.getByRole('textbox', { name: 'Enter zip code' }).fill('90041');
  await page.locator('input[type="date"]').first().fill('2026-11-17');
  await page.getByRole('textbox', { name: 'Enter phone number' }).fill('69420');
  await page.locator('.box-indicator').first().click();
  await next.click();

  // ==========================================
  // STEP 2: Operations & Yes/No Questions
  // ==========================================
  await page.locator('span').filter({ hasText: 'If none, check here' }).locator('span').click();
  await page.locator('span').nth(4).click();
  await page.locator('span:nth-child(2) > .box-indicator').first().click();
  await page.locator('.choice-option > .box-indicator').first().click();
  await page.locator('div:nth-child(3) > .choice-list > span > .box-indicator').first().click();
  await page.locator('div:nth-child(3) > .choice-list > span:nth-child(2) > .box-indicator').click();

  await page.locator('div:nth-child(3) > .field-grid > div > .yesno-group > span > .box-indicator').first().click();
  await page.locator('div:nth-child(3) > .field-grid > div > .yesno-group > span:nth-child(2) > .box-indicator').first().click();
  await page.locator('div:nth-child(2) > .yesno-group > span > .box-indicator').first().click();
  await page.getByText('No').nth(3).click();
  await page.locator('div:nth-child(3) > .yesno-group > span > .box-indicator').first().click();
  await page.locator('div:nth-child(3) > .yesno-group > span:nth-child(2) > .box-indicator').click();
  await page.locator('div:nth-child(4) > .yesno-group > span > .box-indicator').first().click();
  await page.locator('div:nth-child(4) > .yesno-group > span:nth-child(2) > .box-indicator').click();
  await next.click();

  // ==========================================
  // STEP 3: Ownership & Employee Counts
  // ==========================================
  const ownerRow = page.getByRole('row').filter({ has: page.getByPlaceholder('Full name') }).first();
  await ownerRow.getByPlaceholder('Full name').fill('test');
  await ownerRow.getByPlaceholder('%').fill('50');
  await ownerRow.getByPlaceholder('Years').fill('4');

  await page.locator('.field > .input').first().fill('1');
  await page.locator('div:nth-child(2) > .input').fill('2');
  await page.locator('div:nth-child(3) > .input').fill('1');
  await page.locator('div:nth-child(4) > .input').fill('2');
  await page.locator('div:nth-child(5) > .input').fill('1');
  await page.locator('div:nth-child(6) > .input').fill('2');
  await page.locator('span').filter({ hasText: 'Surety (Performance Bond)' }).locator('span').click();
  await page.locator('span').filter({ hasText: 'Fidelity (Crime, Employee' }).locator('span').click();
  await next.click();

  // ==========================================
  // STEP 4: Revenue & Premium Breakdown
  // ==========================================
  await page.getByRole('textbox').first().fill('100000');
  await page.getByRole('textbox').nth(1).fill('150000');
  await page.getByRole('textbox').nth(2).fill('20');
  await page.getByRole('textbox').nth(3).fill('20');
  await page.getByRole('textbox').nth(4).fill('20');

  await page.getByRole('textbox', { name: 'Label' }).first().fill('test');
  await page.getByRole('textbox', { name: '%' }).first().fill('40');
  await page.locator('input[type="text"]').nth(5).fill('20');
  await page.locator('div:nth-child(4) > .field-grid > div:nth-child(2) > .input-prefix-group > .input').fill('20');
  await page.locator('div:nth-child(4) > .field-grid > div:nth-child(3) > .input-prefix-group > .input').fill('20');
  await page.locator('div:nth-child(4) > .input-prefix-group > .input').first().fill('20');
  await page.locator('div:nth-child(5) > .input-prefix-group > .input').fill('10');

  await page.getByRole('textbox', { name: 'Label' }).nth(1).fill('test');
  await page.getByRole('textbox', { name: '%' }).nth(1).fill('10');
  for (const n of [1, 2, 3, 4]) {
    const field = page.locator(`div:nth-child(5) > .field-grid > div${n === 1 ? '' : `:nth-child(${n})`} > .input-prefix-group > .input`);
    await (n === 1 ? field.first() : field).fill('20');
  }

  await page.getByRole('textbox', { name: 'Label' }).nth(2).fill('test');
  await page.getByRole('textbox', { name: '%' }).nth(2).fill('20');
  await page.locator('div:nth-child(6) > .field-grid > div > .input-prefix-group > .input').first().fill('100000');
  await page.locator('div:nth-child(6) > .field-grid > div:nth-child(2) > .input-prefix-group > .input').fill('150000');

  await page.locator('.box-indicator').first().click();
  await page.locator('textarea').fill('test');

  const companyRow = page.getByRole('row').filter({ has: page.getByPlaceholder('Company name') }).first();
  await companyRow.getByPlaceholder('Company name').fill('test');
  await companyRow.getByPlaceholder('%').fill('15');
  await companyRow.getByPlaceholder('Year').fill('1');

  await page.locator('div:nth-child(9) > .field-grid > .field > .yesno-group > span > .box-indicator').first().click();
  await page.locator('textarea').nth(1).fill('test');
  for (const n of [1, 2, 3, 4]) {
    const field = page.locator(`div:nth-child(10) > .field-grid > div${n === 1 ? '' : `:nth-child(${n})`} > .input-prefix-group > .input`);
    await (n === 1 ? field.first() : field).fill('25');
  }
  await page.locator('div:nth-child(11) > .field-grid > div > .yesno-group > span > .box-indicator').first().click();
  await page.locator('div:nth-child(11) > .field-grid > div:nth-child(2) > .input').fill('test');
  await page.locator('div:nth-child(3) > .yesno-group > span > .box-indicator').first().click();
  await page.locator('div:nth-child(4) > .input').fill('test');
  await next.click();

  // ==========================================
  // STEP 5: Risk Questions
  // ==========================================
  await page.locator('span').nth(2).click();
  for (const n of [2, 3, 4, 5, 6, 7, 8, 9]) {
    await page.locator(`div:nth-child(${n}) > .yesno-group > span > .box-indicator`).first().click();
  }
  await page.locator('input[type="text"]').fill('test');
  await page.locator('textarea').fill('test');
  await next.click();

  // ==========================================
  // STEP 6: Claims / Loss History
  // ==========================================
  await page.locator('span').nth(2).click();
  await page.locator('textarea').fill('test');
  await page.locator('div:nth-child(3) > .yesno-group > span > .box-indicator').first().click();
  await page.getByRole('textbox').nth(1).fill('test');
  await page.locator('div:nth-child(5) > .yesno-group > span > .box-indicator').first().click();
  await page.getByRole('textbox').nth(2).fill('test');

  const lossRow = page.getByRole('row').filter({ has: page.getByPlaceholder('mm/dd/yyyy') }).first();
  await lossRow.getByPlaceholder('mm/dd/yyyy').fill('11/17/2021');
  await lossRow.getByPlaceholder('Describe the incident').fill('test');
  await lossRow.getByPlaceholder('Amount').fill('5000');

  await page.locator('div:nth-child(4) > .field > .yesno-group > span > .box-indicator').first().click();
  await page.locator('textarea').nth(3).fill('test');

  // ==========================================
  // STEP 7: Review & Submit
  // ==========================================
  await page.getByRole('button', { name: 'Review Application' }).click();
  await page.getByRole('button', { name: 'Submit Application' }).click();

  // Agency information wizard
  await page.getByRole('button', { name: 'Next →' }).click();
  await page.getByRole('textbox', { name: 'Agency name' }).fill('Neitclem Wholesale Insurance Inc.');
  await page.getByRole('textbox', { name: 'Full name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'name@agency.com' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('button', { name: 'Next →' }).click();

  // Final confirmation dialog
  await page.getByRole('checkbox', { name: 'I confirm that all' }).check();
  await page.getByRole('dialog').getByRole('button', { name: 'Submit Application' }).click();
});
