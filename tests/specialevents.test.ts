import { test, expect } from '@playwright/test';

test('Special Events Application end-to-end submission', async ({ page }) => {
  test.setTimeout(180_000); // Long multi-step form incl. slow save/PDF generation

  // Auto-accept any browser confirm dialogs (e.g. "Start New Application" confirmation)
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept().catch(() => { });
  });

  // ==========================================
  // STEP 1: Applicant Information
  // ==========================================
  await page.goto('https://special-events.gratusinc.org/');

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
  // STEP 2: Event Details & Operations
  // ==========================================
  await page.getByRole('textbox').first().fill('2026-11-19');
  await page.getByRole('textbox').nth(1).fill('2026-11-21');
  await page.getByRole('textbox').nth(2).fill('test');
  await page.getByRole('spinbutton').first().fill('100');
  await page.getByRole('spinbutton').nth(1).fill('300');
  await page.getByRole('spinbutton').nth(2).fill('100000');
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('textbox').nth(3).fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Applicant' }).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('textbox').nth(4).fill('test');
  await page.getByRole('textbox').nth(5).fill('test');
  await page.locator('textarea').nth(3).fill('test');
  await page.locator('input[type="text"]').nth(1).fill('test');
  await page.locator('textarea').nth(4).fill('test');

  // Security / staffing
  await page.getByRole('checkbox', { name: 'Independent Contractor' }).check();
  await page.getByRole('checkbox', { name: 'Your Employees' }).check();
  await page.getByRole('checkbox', { name: 'On/Off Duty Police' }).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();
  await page.getByRole('radio', { name: 'Applicant' }).nth(1).check();
  await page.getByRole('radio', { name: 'Paved' }).check();
  await page.locator('textarea').nth(5).fill('test');
  await page.locator('input[name="certificatesRequired"]').first().check();
  await page.locator('input[name="mobileEquipmentUsed"]').first().check();
  await page.getByRole('textbox').filter({ hasText: /^$/ }).nth(4).fill('test');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 3: Premises & Event-Type Questionnaires
  // ==========================================
  await page.getByRole('textbox', { name: 'Enter premise address' }).fill('Test st, test sub, test add');
  await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angeles');
  await page.getByRole('textbox', { name: 'Enter county' }).fill('Los Angeles');
  await page.getByRole('combobox').selectOption('CA');
  await page.getByRole('textbox', { name: 'Enter zip code' }).fill('90048');
  await page.getByRole('radio', { name: 'Convention Center' }).check();
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();

  // Animal rides / petting zoo
  await page.getByRole('textbox', { name: 'Enter animal ride types' }).fill('test');
  await page.getByRole('textbox', { name: 'Enter area description' }).fill('test');
  await page.getByRole('textbox', { name: 'Enter safety apparatus details' }).fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('textbox', { name: 'Enter petting zoo description' }).fill('test');
  await page.getByRole('textbox', { name: 'Enter animal types' }).fill('test');
  await page.getByRole('textbox', { name: 'Enter setup description' }).fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('textbox', { name: 'Enter event description' }).fill('test');

  // Amusement rides / vendors
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();
  await page.getByRole('textbox', { name: 'Enter list of amusement' }).fill('test');
  await page.locator('input[name="applicantProperlyLicensed"]').first().check();
  await page.locator('input[name="ridesSupervised"]').first().check();
  await page.getByRole('textbox', { name: 'Enter vendor name and details' }).fill('test');
  await page.getByRole('textbox', { name: 'Enter facility description' }).first().fill('test');
  await page.getByRole('textbox', { name: 'Enter facility description' }).nth(1).fill('test');

  // Rodeo / fireworks
  await page.locator('input[name="spectatorsAllowedNearAnimals"]').first().check();
  await page.locator('input[name="livestockContractorsInsured"]').first().check();
  await page.locator('input[name="seatingTenFeetFromArena"]').first().check();
  await page.locator('input[name="pyrotechniciansLicensedInsured"]').first().check();
  await page.locator('input[name="volunteersUsedAtFireworks"]').first().check();
  await page.getByRole('textbox', { name: 'Enter crowd control' }).fill('test');
  await page.getByRole('textbox', { name: 'Enter volunteer duties' }).fill('test');

  // Concert
  await page.getByRole('textbox', { name: 'Enter performer name and' }).fill('test');
  await page.locator('input[name="concertPerformerInsurance"]').first().check();
  await page.getByRole('textbox', { name: 'Enter seating description' }).fill('test');
  await page.locator('input[name="concertSeatingAssigned"]').first().check();
  await page.getByRole('radio', { name: 'indoor' }).check();

  // Parade
  await page.getByRole('textbox', { name: 'Enter parade description' }).fill('test');
  await page.getByRole('textbox', { name: 'Enter number and type of' }).fill('test');
  await page.locator('div:nth-child(9) > .space-y-4 > div:nth-child(3) > .flex.gap-6 > label').first().click();
  await page.locator('input[name="paradeAnimalsPresent"]').first().check();
  await page.getByRole('textbox', { name: 'Describe animals in parade' }).fill('test');
  await page.locator('input[name="paradeParticipantsInsured"]').first().check();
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
  await page.getByText('Submit').nth(1).click();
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
    await page.screenshot({ path: 'test-results/specialevents-final-step.png', fullPage: true });
    throw e;
  }
  await startNew.click();
});
