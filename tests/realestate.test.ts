import { test, expect } from '@playwright/test';

test('Real Estate Application end-to-end submission', async ({ page }) => {
  test.setTimeout(180_000); // Long multi-step form incl. slow save/PDF generation

  // Auto-accept any browser confirm dialogs (e.g. "Start New Application" confirmation)
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept().catch(() => { });
  });

  // ==========================================
  // STEP 1: Applicant & Agency Information
  // ==========================================
  await page.goto('https://real-estate.gratusinc.org/');

  await page.getByRole('textbox', { name: 'Enter insured name' }).fill('Test ND');
  await page.getByRole('textbox').nth(1).fill('2026-11-19');
  await page.getByRole('textbox', { name: 'Enter phone number' }).fill('69420');
  await page.getByRole('textbox', { name: 'Enter email address' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter address' }).fill('Test st, test sub, test add');
  await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angeles');
  await page.getByRole('combobox').first().selectOption('CA');
  await page.getByRole('textbox', { name: 'Enter zip code' }).fill('90041');
  await page.locator('input[type="date"]').nth(1).fill('2026-11-19');
  await page.locator('input[type="date"]').nth(2).fill('2027-11-19');
  await page.getByRole('textbox', { name: 'Enter website' }).fill('www.neitclem.com');
  await page.getByRole('textbox', { name: 'Contact name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Phone number', exact: true }).fill('69420');
  await page.getByRole('textbox', { name: 'Describe the primary business' }).fill('Test');
  await page.getByRole('textbox', { name: 'Agency name' }).fill('Neitclem Wholesale Insurance Inc.');
  await page.getByRole('textbox', { name: 'Agent name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Agent phone' }).fill('69420');
  await page.getByRole('textbox', { name: 'Agent email' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Agency address' }).fill('Test st, test sub, test add');
  await page.getByRole('textbox', { name: 'City', exact: true }).fill('Los Angeles');
  await page.getByRole('combobox').nth(1).selectOption('CA');
  await page.getByRole('textbox', { name: 'Zip code', exact: true }).fill('90041');
  await page.locator('.w-14').click();
  await page.getByRole('checkbox', { name: 'Include Property Coverage' }).check();
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 2: Premise Information & Questionnaire
  // ==========================================
  await page.getByRole('textbox', { name: 'Enter premise address' }).fill('Test st, test sub, test add');
  await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angeles');
  await page.getByRole('textbox', { name: 'Enter county' }).fill('Los Angeles');
  await page.getByRole('combobox').selectOption('CA');
  await page.getByRole('textbox', { name: 'Enter zip code' }).fill('90041');

  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.locator('textarea').fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();

  await page.getByRole('spinbutton').first().fill('5');
  await page.getByRole('spinbutton').nth(1).fill('3');
  await page.getByRole('spinbutton').nth(2).fill('5');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 3: Real Estate Agent / Property Management Operations
  // ==========================================
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();
  await page.locator('input[name="fairHousingProcedures"]').first().check();
  await page.getByRole('spinbutton').first().fill('60');
  await page.getByRole('spinbutton').nth(1).fill('20');
  await page.locator('input[name="dualAgentDisclosure"]').first().check();
  await page.getByRole('spinbutton').nth(2).fill('100000');
  await page.getByRole('spinbutton').nth(3).fill('60000');
  await page.locator('input[name="writtenPropertyManagementAgreements"]').first().check();
  await page.locator('input[name="writtenRentalAgreements"]').first().check();
  await page.locator('div:nth-child(17) > .flex.space-x-6 > label').first().click();
  await page.locator('input[name="fairHousingProceduresPM"]').first().check();
  await page.locator('input[name="inHousePoliciesManualPM"]').first().check();
  await page.locator('input[name="responsibleForInsurancePlacement"]').first().check();
  await page.locator('div:nth-child(19) > .space-y-4 > .ml-6 > .flex.space-x-6 > label').first().click();
  await page.locator('input[name="usesLicensedInsuranceAgent"]').first().check();
  await page.locator('input[name="managesVacationRentals"]').first().check();
  await page.locator('input[name="vacationRentalsCompliant"]').first().check();
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 4: Revenue / Exposure Tables
  // ==========================================
  await page.getByRole('spinbutton').first().fill('100000');
  await page.getByRole('spinbutton').nth(1).fill('100');
  await page.getByRole('spinbutton').nth(2).fill('200000');
  await page.getByRole('spinbutton').nth(3).fill('200');

  await page.locator('tr:nth-child(4) > td:nth-child(2) > .flex > .w-full').first().fill('150000');
  await page.locator('tr:nth-child(4) > td:nth-child(3) > .w-full').first().fill('50');
  await page.locator('tr:nth-child(4) > td:nth-child(4) > .flex > .w-full').first().fill('300000');
  await page.locator('tr:nth-child(4) > td:nth-child(5) > .w-full').first().fill('25');

  const table2 = 'div:nth-child(2) > .overflow-x-auto > .w-full.border-collapse > tbody';
  await page.locator(`${table2} > tr > td:nth-child(2) > .flex > .w-full`).first().fill('100000');
  await page.locator(`${table2} > tr > td:nth-child(3) > .w-full`).first().fill('10');
  await page.locator(`${table2} > tr > td:nth-child(4) > .flex > .w-full`).first().fill('200000');
  await page.locator(`${table2} > tr > td:nth-child(5) > .w-full`).first().fill('5');
  await page.locator(`${table2} > tr:nth-child(4) > td:nth-child(2) > .flex > .w-full`).fill('100000');
  await page.locator(`${table2} > tr:nth-child(4) > td:nth-child(3) > .w-full`).fill('2');
  await page.locator(`${table2} > tr:nth-child(4) > td:nth-child(4) > .flex > .w-full`).fill('30000');
  await page.locator(`${table2} > tr:nth-child(4) > td:nth-child(5) > .w-full`).fill('55');

  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('textbox').fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('textbox').filter({ hasText: /^$/ }).fill('test');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 5: Additional Questions
  // ==========================================
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('textbox').fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 6: Liability Limits (pre-filled, nothing to enter)
  // ==========================================
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 7: Property Coverage
  // ==========================================
  await page.getByRole('textbox').first().fill('1');
  await page.getByRole('textbox').nth(1).fill('Test');
  await page.getByRole('textbox', { name: 'e.g., 2020' }).fill('2020');
  await page.getByRole('textbox', { name: 'sq. ft.' }).fill('100');
  await page.getByRole('textbox', { name: 'e.g., 1' }).fill('2');
  await page.getByRole('combobox').first().selectOption('Frame');
  await page.getByRole('spinbutton', { name: 'YYYY' }).first().fill('2020');
  await page.getByRole('spinbutton', { name: 'YYYY' }).nth(1).fill('2021');
  await page.getByRole('spinbutton', { name: 'YYYY' }).nth(2).fill('2022');
  await page.getByRole('spinbutton', { name: 'YYYY' }).nth(3).fill('2023');
  await page.getByRole('combobox').nth(1).selectOption('1');
  await page.getByRole('combobox').nth(2).selectOption('Special');
  await page.getByRole('checkbox', { name: 'Excl Theft' }).check();
  await page.getByRole('checkbox', { name: 'Excl Vandalism' }).check();
  await page.getByRole('checkbox', { name: 'Excl Sprinkler Leakage' }).check();
  await page.getByRole('checkbox', { name: 'Sprinkler System' }).check();
  await page.getByRole('checkbox', { name: 'Central Station Fire Alarm' }).check();
  await page.getByRole('checkbox', { name: 'Central Station Burglar Alarm' }).check();
  await page.getByRole('textbox', { name: 'Enter crime score' }).fill('1');
  await page.getByRole('combobox').nth(4).selectOption('Incl');
  await page.getByRole('textbox', { name: '%' }).fill('10');
  await page.getByRole('textbox', { name: '$' }).fill('5000');
  await page.getByRole('textbox', { name: 'Description' }).fill('Test');
  await page.getByRole('textbox', { name: 'Enter any additional property' }).fill('Test');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 8: Application Summary → Confirm Review modal
  // ==========================================
  await expect(page.getByRole('heading', { name: 'Application Summary' })).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByRole('button', { name: 'Proceed' })).toBeVisible({ timeout: 10_000 });
  await page.getByRole('button', { name: 'Proceed' }).click();

  // ==========================================
  // STEP 9: Save / Submit
  // ==========================================
  await page.getByRole('button', { name: 'Save Application' }).click();
  await page.getByRole('textbox', { name: 'Sender Full Name *' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Sender Email Address *' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('checkbox', { name: 'By checking this box you' }).check();
  await page.getByRole('button', { name: 'Save Application' }).nth(1).click();

  // Wait for the save overlay to finish
  await expect(page.getByRole('heading', { name: 'Saving Application' })).toBeHidden({ timeout: 60_000 });

  // ==========================================
  // STEP 10: Post-submission verification
  // ==========================================
  const startNew = page.getByRole('button', { name: 'Start New Application' });
  try {
    await expect(startNew).toBeVisible({ timeout: 15_000 });
  } catch (e) {
    await page.screenshot({ path: 'test-results/realestate-final-step.png', fullPage: true });
    throw e;
  }
  await startNew.click();
});
