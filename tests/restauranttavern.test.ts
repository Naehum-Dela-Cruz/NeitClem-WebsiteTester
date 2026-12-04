import { test, expect } from '@playwright/test';

test('Restaurant/Tavern Application end-to-end submission', async ({ page }) => {
  test.setTimeout(180_000); // Long multi-step form incl. slow save/PDF generation

  // Auto-accept any browser confirm dialogs (e.g. "Start New Application" confirmation)
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept().catch(() => { });
  });

  // ==========================================
  // STEP 1: Applicant Information
  // ==========================================
  await page.goto('https://restaurant-tavern.gratusinc.org/');

  await page.getByRole('textbox', { name: 'Enter insured name' }).fill('Test ND');
  await page.getByRole('textbox').nth(1).fill('2026-11-19');
  await page.getByRole('textbox', { name: 'Enter phone number' }).fill('69420');
  await page.getByRole('textbox', { name: 'Enter email address' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter address' }).fill('Test st, test sub, test add');
  await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angeles');
  await page.getByRole('combobox').first().selectOption('CA');
  await page.getByRole('textbox', { name: 'Enter zip code' }).fill('90048');
  await page.locator('input[type="date"]').nth(1).fill('2026-11-19');
  await page.locator('input[type="date"]').nth(2).fill('2027-11-19');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 2: Premises & Operations
  // ==========================================
  await page.getByRole('textbox', { name: 'Enter street address' }).fill('Test st, test sub, test add');
  await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angeles');
  await page.getByRole('textbox', { name: 'Enter county' }).fill('Los Angeles');
  await page.getByRole('combobox').selectOption('CA');
  await page.getByRole('textbox', { name: 'Enter ZIP code' }).fill('90048');
  await page.getByRole('spinbutton', { name: 'Enter total square footage' }).fill('500');

  // Type of establishment
  await page.getByRole('checkbox', { name: 'Tavern' }).check();
  await page.getByRole('checkbox', { name: 'Restaurant' }).check();
  await page.getByRole('checkbox', { name: 'Casual/Family Dining' }).check();

  // Sales / receipts
  const amounts = ['10000', '8500', '2000', '1500', '5000', '4500'];
  for (const [i, value] of amounts.entries()) {
    await page.getByRole('spinbutton', { name: '0' }).nth(i).fill(value);
  }
  await page.locator('tr:nth-child(4) > td:nth-child(2) > .flex > .w-full').fill('1500');
  await page.locator('tr:nth-child(4) > td:nth-child(3) > .flex > .w-full').fill('500');

  // Location & clientele
  await page.getByRole('checkbox', { name: 'Downtown district' }).check();
  await page.getByRole('checkbox', { name: 'Shopping center' }).check();
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('checkbox', { name: 'Local residents' }).check();
  await page.getByRole('checkbox', { name: 'Families' }).check();
  await page.getByRole('checkbox', { name: 'College students' }).check();

  // Age groups and percentages
  await page.getByRole('checkbox', { name: '- 25' }).check();
  await page.getByRole('checkbox', { name: '- 30' }).check();
  await page.getByRole('checkbox', { name: '- 40' }).check();
  await page.getByRole('checkbox', { name: 'over' }).check();
  await page.locator('.w-20').first().fill('40');
  await page.locator('div:nth-child(2) > .w-20').fill('20');
  await page.locator('div:nth-child(3) > .w-20').fill('25');
  await page.locator('div:nth-child(4) > .w-20').fill('15');
  await page.getByRole('textbox', { name: 'Enter details' }).fill('test');

  // Entertainment & activities
  await page.getByRole('checkbox', { name: 'Karaoke' }).check();
  await page.getByRole('checkbox', { name: 'Pool Table' }).check();
  await page.getByRole('checkbox', { name: 'Open Mic' }).check();
  await page.getByRole('radio', { name: 'No' }).first().check();
  await page.getByRole('radio', { name: 'No' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.locator('.w-32.px-3').fill('2');
  await page.getByRole('textbox', { name: 'Enter description' }).nth(1).fill('test');
  await page.getByRole('radio', { name: 'No' }).nth(3).check();
  await page.getByRole('radio', { name: 'No' }).nth(4).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('radio', { name: 'No' }).nth(5).check();
  await page.locator('input[name="sportsSponsoredOffPremises"]').nth(1).check();
  await page.locator('div:nth-child(8) > .space-y-3 > div:nth-child(4) > .w-32').fill('1');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 3: Operations, Liquor, Safety & Employees
  // ==========================================
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('spinbutton').first().fill('10');
  await page.getByRole('spinbutton').nth(1).fill('100');
  await page.getByRole('textbox').first().fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('textbox').nth(1).fill('test');
  await page.getByRole('spinbutton').nth(2).fill('2');
  await page.getByRole('spinbutton').nth(3).fill('8');
  await page.getByRole('textbox').nth(2).fill('08:00');
  await page.getByRole('textbox').nth(3).fill('16:00');
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('spinbutton', { name: 'Enter seating capacity' }).fill('50');
  await page.getByRole('checkbox', { name: 'Full meals' }).check();
  await page.getByRole('checkbox', { name: 'Short order' }).check();
  await page.getByRole('radio', { name: 'Average' }).first().check();
  await page.getByRole('radio', { name: 'Average' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();

  // Liquor license & ownership
  await page.locator('input[name="liquorLicense"]').first().check();
  await page.getByRole('textbox').nth(4).fill('test');
  await page.getByRole('textbox').nth(5).fill('123');
  await page.locator('input[type="date"]').fill('2026-03-04');
  await page.locator('input[name="originalOwner"]').first().check();
  await page.locator('input[name="liensEncumbrances"]').first().check();
  await page.locator('div:nth-child(11) > .mb-3 > .flex.space-x-6 > label').first().click();
  await page.locator('input[name="liquorControlCitation"]').first().check();
  await page.locator('input[type="text"]').nth(4).fill('test');
  await page.locator('input[type="text"]').nth(5).fill('test');

  // Insurance history
  await page.locator('input[name="securityInsurance"]').first().check();
  await page.locator('input[name="workersCompensation"]').first().check();
  await page.locator('input[name="insuranceDeclined"]').first().check();
  await page.locator('div:nth-child(14) > .mt-3 > .w-full').fill('test');

  // Employees / cooking & fire protection
  await page.getByRole('spinbutton').nth(5).fill('20');
  await page.locator('.grid.grid-cols-2 > div > .w-full').first().fill('1');
  await page.locator('.grid.grid-cols-2 > div:nth-child(2) > .w-full').fill('2');
  await page.locator('.grid > div:nth-child(3) > .w-full').fill('1');
  await page.locator('div:nth-child(4) > .w-full').fill('2');
  await page.locator('div:nth-child(5) > .w-full').first().fill('1');
  await page.locator('div:nth-child(16) > .space-y-4 > div > .flex.space-x-6 > label').first().click();
  await page.locator('input[name="cookingWithHoods"]').first().check();
  await page.locator('input[name="fireSuppressionSystem"]').first().check();
  await page.locator('input[name="fireSuppressionServiceAgreement"]').first().check();
  await page.locator('input[name="ventilationDuctsServiceAgreement"]').first().check();
  await page.locator('.space-y-4 > div:nth-child(5) > .w-full').fill('test');
  await page.locator('input[name="ul300Compliant"]').first().check();
  await page.locator('input[name="ul300ServicedCommercial"]').first().check();
  await page.getByRole('radio', { name: 'Annually', exact: true }).check();
  await page.locator('input[name="ul300ManualRelease"]').first().check();
  await page.locator('div:nth-child(17) > div > div:nth-child(3) > .flex.space-x-6 > label').first().click();
  await page.locator('input[name="bbqHotPotTableSuppression"]').first().check();
  await page.locator('div:nth-child(18) > .flex.space-x-6 > label').first().click();
  await page.locator('input[name="singleStory"]').first().check();

  // Parking, egress & alarms
  await page.locator('input[name="valetParking"]').first().check();
  await page.getByRole('radio', { name: 'Employees' }).check();
  await page.locator('input[name="valetInsuranceEvidence"]').first().check();
  await page.locator('div:nth-child(20) > .mb-3 > .flex.space-x-6 > label').first().click();
  await page.locator('input[name="publicParkingAdjacent"]').first().check();
  await page.locator('input[name="publicParkingLiabilityCoverage"]').first().check();
  await page.locator('input[name="meansOfEgress"]').first().check();
  await page.locator('input[name="fireAlarm"]').first().check();
  await page.getByRole('radio', { name: 'Local' }).check();
  await page.locator('input[name="burglarAlarm"]').first().check();
  await page.getByRole('radio', { name: 'Local' }).nth(1).check();
  await page.locator('div:nth-child(21) > .space-y-4 > div:nth-child(4) > .flex.space-x-6 > label').first().click();
  await page.locator('input[name="firearmsPermitted"]').first().check();
  await page.locator('input[name="evacuationTraining"]').first().check();

  // Staffing & background checks
  await page.locator('input[name="leaseEmployees"]').first().check();
  await page.locator('.grid.grid-cols-1.md\\:grid-cols-2.gap-6 > div:nth-child(2) > .w-full').fill('6');
  await page.locator('input[name="backgroundChecks"]').first().check();

  // Employee count table (column 2) and training table (column 4)
  await page.locator('.w-full.px-2').first().fill('1');
  await page.locator('td:nth-child(4) > .w-full').first().fill('1');
  for (const row of [2, 3, 4, 5, 6]) {
    await page.locator(`tr:nth-child(${row}) > td:nth-child(2) > .w-full`).fill('1');
    await page.locator(`tr:nth-child(${row}) > td:nth-child(4) > .w-full`).fill('1');
  }
  await page.locator('input[name="bartendersTraining"]').first().check();
  await page.locator('input[name="bouncersTraining"]').nth(1).check();
  await page.locator('input[name="cashiersTraining"]').first().check();
  await page.locator('input[name="hostTraining"]').nth(1).check();
  await page.locator('input[name="managersTraining"]').first().check();
  await page.locator('input[name="serversTraining"]').first().check();

  await page.locator('input[name="specialEvents"]').first().check();
  await page.locator('div:nth-child(25) > .mt-3 > .w-full').fill('test');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 4: Liability Limits (pre-filled, nothing to enter)
  // ==========================================
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 5: Application Summary → Confirm Review modal
  // ==========================================
  await expect(page.getByRole('heading', { name: 'Application Summary' })).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByRole('button', { name: 'Proceed' })).toBeVisible({ timeout: 10_000 });
  await page.getByRole('button', { name: 'Proceed' }).click();

  // ==========================================
  // STEP 6: Submit / Save
  // ==========================================
  // Recorded as a text locator (likely a carrier/option selector); kept as-is
  await page.getByText('Submit').first().click();
  await page.getByRole('button', { name: 'Save Application' }).click();
  await page.getByRole('textbox', { name: 'Sender Full Name *' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Sender Email Address *' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('checkbox', { name: 'By checking this box you' }).check();
  await page.getByRole('button', { name: 'Save Application' }).nth(1).click();

  // Wait for the save overlay to finish
  await expect(page.getByRole('heading', { name: 'Saving Application' })).toBeHidden({ timeout: 60_000 });

  // ==========================================
  // STEP 7: Post-submission verification
  // ==========================================
  const startNew = page.getByRole('button', { name: 'Start New Application' });
  try {
    await expect(startNew).toBeVisible({ timeout: 15_000 });
  } catch (e) {
    await page.screenshot({ path: 'test-results/restauranttavern-final-step.png', fullPage: true });
    throw e;
  }
  await startNew.click();
});
