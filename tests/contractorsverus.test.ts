import { test, expect } from '@playwright/test';

test('Contractors (Verus) Application end-to-end submission', async ({ page }) => {
  test.setTimeout(180_000); // Long multi-step form

  // Auto-accept any browser confirm dialogs
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept().catch(() => { });
  });

  const next = page.getByRole('button', { name: 'Continue >' });
  const ok = page.getByRole('button', { name: 'OK' });

  // ==========================================
  // STEP 1: Operations & Contracts
  // ==========================================
  await page.goto('https://contractors-verus.gratusinc.org/');

  await page.getByRole('textbox').first().fill('test');
  await page.getByRole('spinbutton').first().fill('2');
  await page.locator('textarea').fill('test');
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('textbox').nth(2).fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('textbox').nth(3).fill('test');
  await page.getByRole('textbox').nth(4).fill('test');
  await page.getByRole('textbox').nth(5).fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.locator('input[type="text"]').nth(4).fill('test');
  await page.getByRole('spinbutton').nth(1).fill('60');
  await page.locator('textarea').nth(2).fill('test');
  await page.getByRole('radio', { name: 'No' }).nth(3).check();
  await page.locator('input[type="text"]').nth(5).fill('123');
  await page.locator('div:nth-child(8) > div:nth-child(2) > input').fill('CA');
  await page.getByRole('spinbutton').nth(2).fill('25');
  await page.getByRole('spinbutton').nth(3).fill('25');
  await page.getByRole('spinbutton').nth(4).fill('50');
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('spinbutton').nth(5).fill('50');
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();

  // Contract requirements
  await page.locator('input[name="contractIncludesHoldHarmless"]').first().check();
  await page.locator('input[name="contractIncludesWaiverSubrogation"]').first().check();
  await page.locator('input[name="contractIncludesProductsCompleted"]').first().check();
  await page.locator('input[name="requiresExcessLimits"]').first().check();
  await page.locator('input[name="contractIncludesAdditionalInsured"]').first().check();
  await page.locator('input[name="contractIncludesLimitsEqual"]').first().check();
  await page.locator('.conditional-block.form-grid-2 > div > input').first().fill('100000');
  await page.locator('.conditional-block > div:nth-child(2) > input').fill('100000');
  await page.locator('input[name="employsTempLaborers"]').first().check();
  await page.locator('textarea').nth(3).fill('test');

  // The recording hit the form's percentage validation here (OK modal), corrected the
  // values, and continued. That path is kept so the test follows what the app did.
  await next.click();
  await next.click();
  await ok.click();
  await page.getByRole('spinbutton').first().fill('25');
  await page.getByRole('spinbutton').nth(3).fill('25');
  await page.getByRole('spinbutton').nth(1).fill('25');
  await page.getByRole('spinbutton').nth(4).fill('26');
  await next.click();
  await ok.click();
  await page.getByRole('spinbutton').nth(4).fill('25');
  await next.click();

  // ==========================================
  // STEP 2: Residential / Condo Work
  // ==========================================
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('spinbutton').first().fill('5');
  await page.getByRole('textbox').first().fill('5');
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('spinbutton').nth(1).fill('5');
  await page.getByRole('textbox').nth(1).fill('5');
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('spinbutton').nth(2).fill('2');
  await page.getByRole('textbox').nth(2).fill('2');
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('spinbutton').nth(3).fill('3');
  await page.getByRole('textbox').nth(3).fill('3');
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('textbox').nth(4).fill('2');
  await page.getByRole('spinbutton').nth(4).fill('2');
  await page.getByRole('textbox').nth(5).fill('3000');
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();
  await page.getByRole('spinbutton').nth(5).fill('47');

  // Past / upcoming project types
  await page.locator('input[name="pastPublicSchools"]').first().check();
  await page.locator('div:nth-child(7) > .conditional-block > .field-group > input').fill('57');
  await page.locator('input[name="upcomingNewCondo"]').first().check();
  await page.locator('div:nth-child(6) > div > .conditional-block > .field-group > input').fill('2');
  await page.locator('input[name="upcomingTownhome"]').first().check();
  await page.locator('div:nth-child(6) > div:nth-child(2) > .conditional-block > .field-group > input').fill('4');
  await page.locator('input[name="upcomingAptConversion"]').first().check();
  await page.locator('div:nth-child(6) > div:nth-child(3) > .conditional-block > .field-group > input').fill('-1');
  await page.locator('input[name="upcomingTractHome"]').first().check();
  await page.locator('div:nth-child(6) > div:nth-child(4) > .conditional-block > .field-group > input').fill('6');
  await page.locator('input[name="upcomingNewSFH"]').first().check();
  await page.locator('div:nth-child(6) > div:nth-child(5) > .conditional-block > .field-group > input').fill('4');
  await page.locator('input[name="upcomingHOA"]').first().check();
  await page.locator('div:nth-child(6) > div:nth-child(6) > .conditional-block > .field-group > input').fill('49');
  await page.locator('input[name="upcomingPublicSchools"]').first().check();
  await page.locator('div:nth-child(6) > div:nth-child(7) > .conditional-block > .field-group > input').fill('57');
  await page.locator('td:nth-child(2) > input').first().fill('test');
  await page.locator('td:nth-child(3) > input').first().fill('20000');
  await next.click();

  // ==========================================
  // STEP 3: Subcontractors & Insurance
  // ==========================================
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('textbox').fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.locator('.conditional-block.form-grid-2 > div > input').first().fill('60');
  await page.getByRole('textbox').nth(1).fill('50');
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.locator('textarea').fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();
  await page.getByRole('textbox').nth(3).fill('test');
  await next.click();
  await ok.click(); // information/validation modal shown after this step in the recording

  // ==========================================
  // STEP 4: Payroll / Receipts Tables
  // ==========================================
  await page.getByRole('spinbutton').nth(2).fill('5');
  await page.locator('div:nth-child(2) > .form-table > tbody > tr:nth-child(5) > td:nth-child(3) > .table-input-number').fill('5');
  await page.locator('div:nth-child(3) > .form-table > tbody > tr:nth-child(7) > td:nth-child(2) > .table-input-number').fill('5');
  await page.locator('tr:nth-child(8) > td:nth-child(2) > .table-input-number').first().fill('5');
  await page.locator('tr:nth-child(6) > td:nth-child(3) > .table-input-number').first().fill('5');
  await page.locator('div:nth-child(2) > .form-table > tbody > tr:nth-child(2) > td:nth-child(2) > .table-input-number').fill('5');
  await page.locator('div:nth-child(3) > .form-table > tbody > tr:nth-child(4) > td:nth-child(3) > .table-input-number').fill('5');
  await next.click();

  // ==========================================
  // STEP 5: Safety, Exposures & Loss History
  // ==========================================
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('row', { name: 'Hot tar' }).getByRole('checkbox').check();
  await page.getByRole('cell', { name: 'Yes No' }).getByLabel('Yes').check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('textbox').nth(1).fill('50');
  await page.getByRole('spinbutton').fill('40');
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();
  await page.locator('input[name="hasFormalSafetyProgram"]').first().check();
  await page.locator('input[name="hasWrapUpProjects"]').first().check();
  await page.locator('textarea').fill('test');
  await page.locator('input[name="hasOtherExposures"]').first().check();
  await page.getByRole('textbox').nth(3).fill('test');
  await page.locator('input[name="hasLossesClaimsSuits"]').first().check();
  await page.getByRole('textbox').nth(4).fill('test');
  await page.locator('input[name="hasClaimsPendingControlling"]').first().check();
  await page.getByRole('textbox').nth(5).fill('test');
  await page.locator('input[name="hasKnowledgeOfPreexistingDamage"]').first().check();
  await page.locator('textarea').nth(4).fill('test');
  await page.locator('input[name="accusedFaultyConstruction"]').first().check();
  await page.locator('textarea').nth(5).fill('test');
  await page.locator('input[name="accusedBreachingContract"]').first().check();
  await page.getByRole('textbox').filter({ hasText: /^$/ }).nth(2).fill('test');
  await page.locator('input[name="filedMechanicsLiens"]').first().check();
  await page.getByRole('textbox').filter({ hasText: /^$/ }).nth(2).fill('test');

  // ==========================================
  // STEP 6: Final Submission & Agency Info
  // ==========================================
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.getByRole('checkbox', { name: 'Final Submission Agreement I' }).check();
  await page.getByRole('button', { name: 'Confirm & Submit' }).click();

  await page.getByRole('textbox', { name: 'Enter agency name' }).fill('Neitclem Wholesale Insurance Inc.');
  await page.getByRole('textbox', { name: 'Enter address' }).fill('Test st, test sub, test add');
  await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angeles');
  await page.getByRole('textbox', { name: 'Enter state' }).fill('CA');
  await page.getByRole('textbox', { name: 'Enter postal code' }).fill('90909');
  await page.getByRole('textbox', { name: 'Enter agent name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter email' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter agent contact number' }).fill('69420');
  await page.getByRole('textbox', { name: 'Enter your full name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter your email address' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('button', { name: '⊞ Submit Application' }).click();
});
