import { test, expect } from '@playwright/test';

test('Wrap-Up Application end-to-end submission', async ({ page }) => {
  test.setTimeout(180_000); // Long multi-step form incl. slow save/PDF generation

  // Auto-accept any browser confirm dialogs (e.g. "Start New Application" confirmation)
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept().catch(() => { });
  });

  // ==========================================
  // STEP 1: Applicant Information
  // ==========================================
  await page.goto('https://wrap-up.gratusinc.org/');

  await page.getByRole('textbox', { name: 'Enter insured name' }).fill('Test ND');
  await page.getByRole('textbox').nth(1).fill('2026-11-19');
  await page.getByRole('textbox', { name: 'Enter phone number' }).fill('69420');
  await page.getByRole('textbox', { name: 'Enter email address' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter address' }).fill('Test st, test sub, test add');
  await page.getByRole('textbox', { name: 'Enter city' }).first().fill('Los Angeles');
  await page.getByRole('combobox').first().selectOption('CA');
  await page.getByRole('textbox', { name: 'Enter zip code' }).first().fill('90048');
  await page.locator('input[type="date"]').nth(1).fill('2026-11-19');
  await page.locator('input[type="date"]').nth(2).fill('2027-11-19');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 2: Project Information & Contacts
  // ==========================================
  await page.getByRole('textbox', { name: 'Enter project name' }).fill('test');
  await page.getByRole('textbox').nth(1).fill('2026-11-19');
  await page.getByRole('textbox').nth(2).fill('2026-11-30');
  await page.getByRole('radio', { name: 'Yes' }).check();
  await page.getByRole('textbox', { name: 'Enter source of financing' }).fill('test');
  for (const i of [0, 1, 2]) {
    await page.getByRole('textbox', { name: 'Enter name' }).nth(i).fill('test');
    await page.getByRole('textbox', { name: 'Enter phone number' }).nth(i).fill('69420');
    await page.getByRole('textbox', { name: 'Enter mailing address' }).nth(i).fill('test');
  }
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 3: Project Description, Costs & Site
  // ==========================================
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('textbox', { name: 'Describe the project...' }).fill('test');
  await page.getByRole('textbox').nth(1).fill('1');
  await page.getByRole('textbox').nth(3).fill('3');
  await page.getByRole('textbox').nth(4).fill('test');
  await page.getByRole('textbox').nth(5).fill('1');
  await page.locator('input[type="text"]').nth(5).fill('2');
  await page.locator('tr:nth-child(2) > td:nth-child(4) > .w-full').fill('3');
  await page.getByRole('textbox').nth(2).fill('2');
  await page.locator('tr:nth-child(3) > td:nth-child(2) > .w-full').fill('1');
  await page.locator('tr:nth-child(3) > td:nth-child(3) > .w-full').fill('2');
  await page.locator('tr:nth-child(3) > td:nth-child(4) > .w-full').fill('3');
  await page.locator('tr:nth-child(4) > td:nth-child(2) > .w-full').fill('1');
  await page.locator('tr:nth-child(4) > td:nth-child(3) > .w-full').fill('2');
  await page.locator('tr:nth-child(4) > td:nth-child(4) > .w-full').fill('3');
  await page.locator('tr:nth-child(4) > td:nth-child(5) > .w-full').fill('test');
  await page.locator('tr:nth-child(3) > td:nth-child(5) > .w-full').fill('test');
  await page.locator('tr:nth-child(2) > td:nth-child(5) > .w-full').fill('test');
  await page.locator('.w-full.pl-7').first().fill('100000');
  await page.locator('div:nth-child(2) > .relative > .w-full').fill('200000');
  await page.locator('div:nth-child(3) > .relative > .w-full').fill('500000');
  await page.locator('.grid > div > .w-full').first().fill('test');
  await page.locator('.grid > div:nth-child(2) > .w-full').fill('test');
  await page.locator('.grid > div:nth-child(3) > .w-full').fill('test');
  await page.locator('.grid > div:nth-child(4) > .w-full').fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.locator('.bg-gray-50 > .w-full').first().fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.locator('div:nth-child(6) > .w-full').fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.locator('div:nth-child(7) > .w-full').fill('test');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 4: Project Team (Architect, Engineer, etc.)
  // ==========================================
  await page.getByRole('textbox').first().fill('test');
  await page.getByRole('textbox').nth(1).fill('test');
  await page.getByRole('textbox').nth(2).fill('test');
  await page.getByRole('textbox').nth(3).fill('123');
  await page.getByRole('textbox').nth(4).fill('test');
  await page.getByRole('textbox').nth(5).fill('test');
  await page.locator('input[type="text"]').nth(5).fill('test');
  await page.locator('input[type="tel"]').nth(1).fill('69420');
  await page.locator('input[type="text"]').nth(4).fill('test');
  await page.locator('textarea').nth(1).fill('test');
  await page.locator('div:nth-child(3) > div > div > .w-full').first().fill('test');
  await page.locator('div:nth-child(3) > div > div:nth-child(2) > .w-full').first().fill('test');
  await page.locator('div:nth-child(3) > div:nth-child(3) > div > .w-full').first().fill('test');
  await page.locator('input[type="tel"]').nth(2).fill('69420');
  await page.locator('textarea').nth(2).fill('test');
  await page.locator('div:nth-child(5) > div > .w-full').first().fill('2');
  await page.locator('div:nth-child(5) > div:nth-child(2) > .w-full').first().fill('2');
  await page.locator('.w-full.px-2').first().fill('1');
  await page.locator('td:nth-child(3) > .w-full').first().fill('2');
  await page.locator('td:nth-child(5) > .w-full').first().fill('1');
  await page.locator('td:nth-child(6) > .w-full').first().fill('1');
  await page.getByRole('row', { name: 'Current Year 1 2 1' }).locator('input[type="date"]').fill('2026-11-12');
  // Recorded interaction: removes a row/item on this page; kept as-is
  await page.getByRole('button', { name: 'Remove' }).click();
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 5: Risk Management, Safety & Warranty
  // ==========================================
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('textbox').first().fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('textbox').nth(1).fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('textbox').nth(2).fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('textbox').nth(3).fill('test');
  await page.getByRole('textbox').nth(4).fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('textbox').nth(5).fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();
  await page.locator('input[type="text"]').nth(2).fill('test');
  await page.locator('input[type="text"]').nth(3).fill('test');
  await page.locator('textarea').nth(4).fill('test');
  await page.locator('input[name="independentInspections"]').first().check();
  await page.locator('input[type="text"]').nth(4).fill('test');
  await page.locator('textarea').nth(5).fill('test');
  await page.locator('input[type="text"]').nth(5).fill('test');

  // Safety program
  await page.locator('input[name="writtenSafetyProgram"]').first().check();
  await page.locator('div:nth-child(3) > .bg-white.p-4.rounded.border.border-gray-200.mb-4 > .space-y-3 > div > .w-full').fill('test');
  await page.locator('input[name="safetyManagerFullTime"]').first().check();
  await page.locator('div:nth-child(2) > .flex.items-center.justify-between > .flex.space-x-4 > label').first().click();
  await page.locator('input[name="scaffoldingFallProtection"]').first().check();
  await page.locator('.mt-2 > .w-full').fill('test');
  await page.locator('input[name="safetyAddressesSiteSecurity"]').first().check();
  await page.locator('input[name="safetyAddressesAttractiveNuisance"]').first().check();
  await page.locator('input[name="safetyAddressesPowerLines"]').first().check();
  await page.locator('input[name="safetyAddressesTrafficControl"]').first().check();
  await page.locator('input[name="safetyAddressesUtilityIdentification"]').first().check();
  await page.locator('div:nth-child(3) > div:nth-child(3) > .flex.space-x-6 > label').first().click();
  await page.locator('input[name="thirdPartiesAllowedOnSite"]').first().check();
  await page.locator('.bg-white > .ml-4 > .w-full').fill('test');

  // Inspections
  await page.locator('input[name="finalInspectionProcedure"]').first().check();
  await page.locator('div:nth-child(4) > div > .space-y-3 > div > .w-full').first().fill('test');
  await page.locator('input[name="finalInspectionsDocumented"]').first().check();
  await page.locator('div:nth-child(4) > div > .space-y-3 > div:nth-child(3) > .w-full').fill('test');
  await page.locator('input[name="walkThroughInspections"]').first().check();
  await page.locator('div:nth-child(4) > div:nth-child(3) > .space-y-3 > div > .w-full').first().fill('test');
  await page.locator('input[name="walkThroughChecklistUsed"]').first().check();
  await page.locator('div:nth-child(4) > div:nth-child(3) > .space-y-3 > div:nth-child(3) > .w-full').fill('test');
  await page.locator('div:nth-child(4) > div:nth-child(4) > .flex.space-x-6 > label').first().click();

  // Customer service & warranty
  await page.locator('input[name="homeownersManualProvided"]').first().check();
  await page.locator('input[name="customerServiceDepartment"]').first().check();
  await page.locator('div:nth-child(5) > div > .space-y-3 > div > .w-full').first().fill('test');
  await page.locator('div:nth-child(5) > div > .space-y-3 > div:nth-child(2) > .w-full').fill('test');
  await page.locator('input[name="customerServiceResponsibleFullTime"]').first().check();
  await page.locator('input[name="homeownerSurveys"]').first().check();
  await page.locator('div:nth-child(3) > .mt-2 > .w-full').fill('test');
  await page.locator('input[name="homeWarrantyProvided"]').first().check();
  await page.locator('div:nth-child(5) > div:nth-child(3) > .ml-4 > .flex.items-center.justify-between > .flex.space-x-4 > label').first().click();
  await page.locator('input[name="homeWarrantyThirdPartyInsured"]').first().check();
  await page.locator('.space-y-3.mt-3 > div > .w-full').first().fill('test');
  await page.locator('.space-y-3.mt-3 > div:nth-child(2) > .w-full').fill('test');
  await page.locator('input[name="homeWarrantyRenewable"]').first().check();
  await page.locator('.bg-white > textarea').fill('test');
  await page.locator('div:nth-child(5) > div:nth-child(4) > .space-y-3 > div > .w-full').fill('test');
  await page.locator('input[name="warrantyDatabaseMonitoring"]').first().check();
  await page.locator('.space-y-3.mt-3 > div:nth-child(2) > .mt-2 > .w-full').fill('test');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 6: Liability Limits (pre-filled, nothing to enter)
  // ==========================================
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 7: Application Summary → Confirm Review modal
  // ==========================================
  await expect(page.getByRole('heading', { name: 'Application Summary' })).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByRole('button', { name: 'Proceed' })).toBeVisible({ timeout: 10_000 });
  await page.getByRole('button', { name: 'Proceed' }).click();

  // ==========================================
  // STEP 8: Save / Submit
  // ==========================================
  await page.getByRole('button', { name: 'Save Application' }).click();
  await page.getByRole('textbox', { name: 'Sender Full Name *' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Sender Email Address *' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('checkbox', { name: 'By checking this box you' }).check();
  await page.getByRole('button', { name: 'Save Application' }).nth(1).click();

  // Wait for the save overlay to finish
  await expect(page.getByRole('heading', { name: 'Saving Application' })).toBeHidden({ timeout: 60_000 });

  // ==========================================
  // STEP 9: Post-submission verification
  // ==========================================
  const startNew = page.getByRole('button', { name: 'Start New Application' });
  try {
    await expect(startNew).toBeVisible({ timeout: 15_000 });
  } catch (e) {
    await page.screenshot({ path: 'test-results/wrapup-final-step.png', fullPage: true });
    throw e;
  }
  await startNew.click();
});
