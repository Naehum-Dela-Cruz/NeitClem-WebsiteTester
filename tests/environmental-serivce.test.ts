import { test, expect } from '@playwright/test';

test('Environmental Services Application end-to-end submission', async ({ page }) => {
  test.setTimeout(180_000);

  // Auto-accept any browser confirm dialogs (harmless if unused)
  page.on('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.accept().catch(() => { });
  });

  // ============================= STEP 1: Applicant Information =============================
  await page.goto('https://environmental-services.gratusinc.org/');

  await page.getByRole('textbox', { name: 'Enter insured name' }).fill('Test ND');
  await page.locator('input[type="date"]').fill('2026-11-19');
  await page.getByRole('textbox', { name: 'Enter address' }).fill('Test address, test st, test sub');
  await page.getByRole('textbox', { name: 'Enter email address' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angles');
  await page.getByRole('combobox').selectOption('CA');
  await page.getByRole('textbox', { name: 'Enter zip code' }).fill('6100');
  await page.getByRole('textbox', { name: 'Enter phone number' }).fill('69420');

  // Entity type — keep only final selection: Other
  await page.getByRole('radio', { name: 'Other' }).check();
  await page.getByRole('textbox', { name: '(please describe)' }).fill('test');

  await page.getByRole('button', { name: 'Next' }).click();

  // ============================= STEP 2: Coverage Information =============================
  // Business type — keep final: New Business
  await page.getByRole('radio', { name: 'New Business' }).check();

  // Coverage checkboxes + sub-options
  await page.getByRole('checkbox', { name: 'Commercial General Liability' }).check();
  // Claims Made (final selection)
  await page.getByRole('radio', { name: 'Claims Made' }).check();

  await page.getByRole('checkbox', { name: 'Contractors Pollution' }).check();
  // Claims Made (final selection for CPC)
  await page.getByRole('radio', { name: 'Claims Made' }).nth(1).check();

  await page.getByRole('checkbox', { name: 'Errors and Omissions (Claims' }).check();
  await page.getByRole('checkbox', { name: 'Pollution Legal Liability (' }).check();
  // On-site Cleanup (final)
  await page.getByRole('radio', { name: 'On-site Cleanup' }).check();

  // Date fields for PLL
  await page.getByRole('textbox').first().fill('2026-11-19');
  await page.getByRole('textbox').nth(1).fill('2026-11-19');
  await page.getByRole('textbox').nth(2).fill('2026-11-19');

  await page.getByRole('textbox', { name: 'Enter limits requested' }).first().fill('1,000,005');
  await page.getByRole('textbox', { name: 'Enter limits requested' }).nth(1).fill('2,000,005');
  await page.getByRole('textbox', { name: 'Enter deductibles requested' }).fill('10,005');
  await page.getByRole('textbox', { name: 'Enter other coverages and' }).fill('test');

  await page.getByRole('button', { name: 'Next' }).click();

  // ============================= STEP 3: Revenues =============================
  // Revenue dollar amounts (top tables — first 3 textboxes with name '$')
  await page.getByRole('textbox', { name: '$' }).first().fill('999999');
  await page.getByRole('textbox', { name: '$' }).nth(1).fill('9999999');
  await page.getByRole('textbox', { name: '$' }).nth(2).fill('999999');

  // Date fields (use input[type="date"] locators for stability)
  await page.locator('input[type="date"]').nth(4).fill('2026-11-19');
  await page.locator('input[type="date"]').nth(5).fill('2026-11-19');

  // Revenue table rows — $ column (dollar amounts, table 1 rows 1-6 with named rows)
  await page.getByRole('row', { name: 'Above Ground Storage Tank Installation $ %' }).getByPlaceholder('0.00').fill('9999');
  await page.getByRole('row', { name: 'Above Ground Storage Tank Removal $ %' }).getByPlaceholder('0.00').fill('9999');
  await page.getByRole('row', { name: 'Asbestos Abatement $ %' }).getByPlaceholder('0.00').fill('9999');
  await page.getByRole('row', { name: 'Bio Remediation $ %' }).getByPlaceholder('0.00', { exact: true }).fill('9999');
  await page.getByRole('row', { name: 'Drilling (not oil/gas) $ %' }).getByPlaceholder('0.00', { exact: true }).fill('9999');
  await page.getByRole('row', { name: 'Emergency Response $ %' }).getByPlaceholder('0.00', { exact: true }).fill('9999');

  // Revenue table rows 7-18 by CSS (after named rows run out)
  await page.locator('tr:nth-child(7) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(8) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(9) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(10) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(11) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(12) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(13) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(14) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(15) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(16) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(17) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(18) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');

  // % column rows 1-6 (named rows)
  await page.getByRole('row', { name: 'Above Ground Storage Tank Installation $ 9999 %' }).getByPlaceholder('0', { exact: true }).fill('50');
  await page.getByRole('row', { name: 'Above Ground Storage Tank Removal $ 9999 %' }).getByPlaceholder('0', { exact: true }).fill('50');
  await page.getByRole('row', { name: 'Asbestos Abatement $ 9999 %' }).getByPlaceholder('0', { exact: true }).fill('50');
  await page.getByRole('row', { name: 'Bio Remediation $ 9999 %' }).getByPlaceholder('0', { exact: true }).fill('50');
  await page.getByRole('row', { name: 'Drilling (not oil/gas) $ 9999' }).getByPlaceholder('0', { exact: true }).fill('50');
  await page.getByRole('row', { name: 'Emergency Response $ 9999 %' }).getByPlaceholder('0', { exact: true }).fill('50');

  // % column rows 7-18 by CSS
  await page.locator('tr:nth-child(7) > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('tr:nth-child(8) > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('tr:nth-child(9) > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('tr:nth-child(10) > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('tr:nth-child(11) > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('tr:nth-child(12) > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('tr:nth-child(13) > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('tr:nth-child(14) > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('tr:nth-child(15) > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('tr:nth-child(16) > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('tr:nth-child(17) > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('tr:nth-child(18) > td:nth-child(3) > .flex > .flex-1').first().fill('50');

  // 2nd revenue table (div:nth-child(4)) — $ column rows 1-18
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(2) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(3) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(4) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(5) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(6) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(7) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(8) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(9) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(10) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(11) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(12) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(13) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(14) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(15) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(16) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(17) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(18) > td:nth-child(2) > .flex > .flex-1').fill('9999');

  // 2nd revenue table — % column rows 1-15
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(2) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(3) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(4) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(5) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(6) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(7) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(8) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(9) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(10) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(11) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(12) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(13) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(14) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(15) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(16) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(17) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(4) > .overflow-x-auto > .w-full > tbody > tr:nth-child(18) > td:nth-child(3) > .flex > .flex-1').fill('50');

  // Extra rows 19-22
  await page.locator('tr:nth-child(19) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(20) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(21) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(22) > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('tr:nth-child(19) > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('tr:nth-child(20) > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('tr:nth-child(21) > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('tr:nth-child(22) > td:nth-child(3) > .flex > .flex-1').first().fill('50');

  // Description + custom row (div:nth-child(5) = custom rows table)
  await page.getByRole('textbox', { name: 'Enter description' }).first().fill('test');
  await page.locator('div:nth-child(5) > .overflow-x-auto > .w-full > tbody > .hover\\:bg-gray-50 > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(5) > .overflow-x-auto > .w-full > tbody > .hover\\:bg-gray-50 > td:nth-child(3) > .flex > .flex-1').fill('50');

  await page.getByRole('button', { name: 'Add Row' }).first().click();
  await page.locator('div:nth-child(5) > .overflow-x-auto > .w-full > tbody > tr:nth-child(2) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(5) > .overflow-x-auto > .w-full > tbody > tr:nth-child(2) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.getByRole('row', { name: 'Describe: $ 9999 50 % Remove' }).getByPlaceholder('Enter description').fill('test2');

  // 3rd revenue table (div:nth-child(6)) — $ column rows 1-26
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(2) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(3) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(4) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(5) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(6) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(7) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(8) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(9) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(10) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(11) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(12) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(13) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(14) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(15) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(16) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(17) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(18) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(19) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(20) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(21) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(22) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('tr:nth-child(23) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('tr:nth-child(24) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('tr:nth-child(25) > td:nth-child(2) > .flex > .flex-1').fill('9999');
  await page.locator('tr:nth-child(26) > td:nth-child(2) > .flex > .flex-1').fill('9999');

  // 3rd revenue table — % column rows 1-26
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(2) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(3) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(4) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(5) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(6) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(7) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(8) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(9) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(10) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(11) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(12) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(13) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(14) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(15) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(16) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(17) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(18) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(19) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(20) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(21) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('div:nth-child(6) > .overflow-x-auto > .w-full > tbody > tr:nth-child(22) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('tr:nth-child(23) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('tr:nth-child(24) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('tr:nth-child(25) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.locator('tr:nth-child(26) > td:nth-child(3) > .flex > .flex-1').fill('50');

  // Add custom row to 3rd table
  await page.getByRole('button', { name: 'Add Row' }).nth(1).click();
  await page.getByRole('textbox', { name: 'Enter description' }).nth(2).fill('test');
  await page.locator('div:nth-child(7) > .overflow-x-auto > .w-full > tbody > tr > td:nth-child(2) > .flex > .flex-1').first().fill('9999');
  await page.locator('div:nth-child(7) > .overflow-x-auto > .w-full > tbody > tr > td:nth-child(3) > .flex > .flex-1').first().fill('50');
  await page.locator('div:nth-child(7) > .overflow-x-auto > .w-full > tbody > tr:nth-child(2) > td:nth-child(3) > .flex > .flex-1').fill('50');
  await page.getByRole('row', { name: 'Describe: $ 50 % Remove' }).getByPlaceholder('Enter description').fill('test2');
  await page.locator('div:nth-child(7) > .overflow-x-auto > .w-full > tbody > tr:nth-child(2) > td:nth-child(2) > .flex > .flex-1').fill('9999');

  // Summary amount fields at bottom
  await page.getByRole('textbox', { name: 'Enter amount' }).first().fill('999999');
  await page.getByRole('textbox', { name: 'Enter amount' }).nth(1).fill('9999999');

  await page.getByRole('button', { name: 'Next' }).click();

  // ============================= STEP 4: Scope of Work / Services =============================
  await page.getByRole('textbox', { name: 'Enter service description' }).first().fill('test');
  await page.getByRole('textbox', { name: 'Enter service description' }).nth(1).fill('test');
  await page.getByRole('textbox', { name: 'Enter service description' }).nth(2).fill('test');
  await page.getByRole('textbox', { name: 'Enter cost (e.g., $0 - $50,' }).first().fill('999999');
  await page.getByRole('textbox', { name: 'Enter cost (e.g., $0 - $50,' }).nth(1).fill('999999');
  await page.getByRole('textbox', { name: 'Enter cost (e.g., $0 - $50,' }).nth(2).fill('999999');
  await page.getByRole('textbox', { name: '0', exact: true }).fill('50');

  // Keep final states for all Yes/No questions
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();

  // Subcontractor contract requirements checkboxes
  await page.getByRole('checkbox', { name: 'Hold Harmless and' }).check();
  await page.getByRole('checkbox', { name: 'Detailed Scope of Services' }).check();
  await page.getByRole('checkbox', { name: 'Requirement that Applicant be named as an Additional Insured on consultant\'s /' }).check();
  await page.getByRole('checkbox', { name: 'Requirement that Applicant be granted a Waiver of Subrogation on sub-consultant' }).check();

  // Dollar amounts (keeping final fill values)
  await page.getByRole('textbox', { name: '$' }).nth(3).fill('9999');
  await page.getByRole('textbox', { name: '$' }).nth(4).fill('9999');
  await page.getByRole('textbox', { name: '$' }).nth(5).fill('9999');

  // Final radio
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();

  await page.getByRole('button', { name: 'Next' }).click();

  // ============================= STEP 5: General Information =============================
  await expect(page.getByRole('heading', { name: 'General Information' })).toBeVisible({ timeout: 15_000 });
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('textbox', { name: '0', exact: true }).fill('50');
  for (let i = 1; i <= 8; i++) {
    await page.getByRole('radio', { name: 'No' }).nth(i).check();
  }
  await page.getByRole('textbox', { name: 'Please provide full details...' }).fill('test');
  for (let i = 9; i <= 13; i++) {
    await page.getByRole('radio', { name: 'No' }).nth(i).check();
  }
  await page.getByRole('button', { name: 'Next' }).click();

  // ============================= STEP 6: Prior Acts / Loss History =============================
  await page.getByRole('textbox').fill('2026-11-19');

  // Keep final states for all Yes/No questions
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('textbox', { name: 'Please provide explanation...' }).click();
  await page.getByRole('textbox', { name: 'Please provide explanation...' }).fill('test');

  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('textbox', { name: 'Please provide explanation...' }).nth(1).fill('test');

  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('textbox', { name: 'Please provide explanation...' }).nth(2).fill('test');

  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('textbox', { name: 'Please list predecessors...' }).fill('test');

  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('textbox', { name: 'Please provide explanation...' }).nth(3).fill('test');

  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();
  await page.getByRole('textbox', { name: 'Please provide explanation...' }).nth(4).fill('test');

  await page.getByRole('button', { name: 'Next' }).click();

  // ============================= STEP 6: Prior Insurance / Loss Runs =============================
  // Keep final state: Yes
  await page.getByRole('radio', { name: 'Yes' }).check();
  await page.getByRole('textbox', { name: 'Please provide explanation...' }).fill('test');

  // Insurance history table
  await page.getByRole('textbox', { name: 'Coverage' }).first().fill('testt');
  await page.getByRole('textbox', { name: 'Coverage' }).nth(1).fill('test');
  await page.getByRole('textbox', { name: 'Coverage' }).nth(2).fill('test');
  await page.getByRole('textbox', { name: 'Carrier' }).first().fill('test');
  await page.getByRole('textbox', { name: 'Carrier' }).nth(1).fill('test');
  await page.getByRole('textbox', { name: 'Carrier' }).nth(2).fill('test');
  await page.getByRole('textbox', { name: 'Receipts' }).first().fill('test');
  await page.getByRole('textbox', { name: 'Receipts' }).nth(1).fill('test');
  await page.getByRole('textbox', { name: 'Receipts' }).nth(2).fill('test');
  await page.getByRole('textbox', { name: 'Occurrence' }).first().fill('9999');
  await page.getByRole('textbox', { name: 'Occurrence' }).nth(1).fill('9999');
  await page.getByRole('textbox', { name: 'Occurrence' }).nth(2).fill('9999');
  await page.getByRole('textbox', { name: 'Aggregate' }).first().fill('9999');
  await page.getByRole('textbox', { name: 'Aggregate' }).nth(1).fill('9999');
  await page.getByRole('textbox', { name: 'Aggregate' }).nth(2).fill('9999');
  await page.getByRole('textbox', { name: 'Deductible' }).first().fill('99');
  await page.getByRole('textbox', { name: 'Deductible' }).nth(1).fill('99');
  await page.getByRole('textbox', { name: 'Deductible' }).nth(2).fill('99');
  await page.getByRole('textbox', { name: 'Rate' }).first().fill('9');
  await page.getByRole('textbox', { name: 'Rate' }).nth(1).fill('9');
  await page.getByRole('textbox', { name: 'Rate' }).nth(2).fill('9');
  await page.getByRole('textbox', { name: 'Policy Type' }).first().fill('test');
  await page.getByRole('textbox', { name: 'Policy Type' }).nth(1).fill('test');
  await page.getByRole('textbox', { name: 'Policy Type' }).nth(2).fill('test');
  await page.getByRole('textbox', { name: 'Premium' }).first().fill('999');
  await page.getByRole('textbox', { name: 'Premium' }).nth(1).fill('999');
  await page.getByRole('textbox', { name: 'Premium' }).nth(2).fill('999');

  await page.getByRole('button', { name: 'Next' }).click();

  // ============================= STEP 7: Summary → Confirm Review modal =============================
  await expect(page.getByRole('heading', { name: 'Application Summary' })).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Proceed' }).click();

  // ============================= STEP 8: Save / Submit =============================
  await page.getByRole('button', { name: 'Save Application' }).click();
  await page.getByRole('textbox', { name: 'Enter your full name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter your email address' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter your agency name (' }).fill('Neitclem Wholesale Insurance Inc.');
  await page.getByRole('textbox', { name: 'Enter any additional' }).fill('This is a test. No further action required.');
  await page.getByRole('checkbox', { name: 'By checking this box you' }).check();
  await page.getByRole('button', { name: 'Save Application' }).nth(1).click();

  // Wait for saving overlay to disappear
  await expect(page.getByRole('heading', { name: 'Saving Application' })).toBeHidden({ timeout: 60_000 });

  // ============================= STEP 9: Post-submission navigation =============================
  await page.getByRole('button', { name: 'Print Confirmation' }).click();
  await page.getByRole('button', { name: 'Preview Application PDF' }).click();
  // Close the PDF preview modal (button with no text label = close/X button)
  await page.getByRole('button').filter({ hasText: /^$/ }).click();

  // "Start New Application" button — UI modal version (not browser dialog)
  const startNew = page.getByRole('button', { name: 'Start New Application' });
  try {
    await expect(startNew).toBeVisible({ timeout: 15_000 });
  } catch (e) {
    await page.screenshot({ path: 'test-results/environmental-serivce-final-step.png', fullPage: true });
    throw e;
  }
  await startNew.click();

  // Confirm the UI modal prompt
  await page.getByRole('button', { name: 'Yes, Start New' }).click();
});
