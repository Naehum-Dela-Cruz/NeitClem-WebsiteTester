import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test('Liquor Liability Application end-to-end submission with file uploads', async ({ page }) => {
  test.setTimeout(240_000); // Very long multi-step form, uploads, multi-carrier saves, and PDF generation

  // Auto-accept any browser confirm dialogs (e.g. "Back to Carrier Selection", "Start New Application")
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept().catch(() => { });
  });

  // ==========================================
  // STEP 1: Applicant & Agency Information
  // ==========================================
  await page.goto('https://liquor-liability.gratusinc.org/');

  await page.getByRole('textbox', { name: 'Enter insured name' }).fill('Test ND');
  await page.getByRole('textbox').nth(1).fill('2026-12-03');
  await page.getByRole('textbox', { name: 'Enter phone number' }).fill('123456789');
  await page.getByRole('textbox', { name: 'Enter email address' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter address' }).fill('Test address, test st, test district, test city, 6100');
  await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angeles');
  await page.getByRole('combobox').first().selectOption('CA');
  await page.getByRole('textbox', { name: 'Enter zip code' }).fill('6100');
  await page.getByRole('textbox', { name: 'Enter county' }).fill('Los Angeles');
  await page.locator('input[type="date"]').nth(1).fill('2026-12-03');
  await page.locator('input[type="date"]').nth(2).fill('2026-12-03');
  await page.getByRole('radio', { name: 'Other' }).check();
  await page.getByRole('textbox', { name: '(please describe)' }).fill('Test input');
  await page.getByRole('textbox', { name: 'Enter website' }).fill('neitclem.com');
  await page.getByRole('textbox', { name: 'Contact name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Phone number', exact: true }).fill('123456789');
  await page.getByRole('textbox', { name: 'Describe the primary business' }).fill('Test input');
  await page.getByRole('textbox', { name: 'Agency name' }).fill('Neitclem');
  await page.getByRole('textbox', { name: 'Agent name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Agent email' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Agent phone' }).fill('123456789');
  await page.getByRole('textbox', { name: 'Agency address' }).fill('test address, test st, test district, test city, 6100');
  await page.getByRole('textbox', { name: 'City', exact: true }).fill('Los Angeles');
  await page.getByRole('combobox').nth(1).selectOption('CA');
  await page.getByRole('textbox', { name: 'Zip code', exact: true }).fill('6100');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 2: Operations
  // ==========================================
  // Premise address
  await page.getByRole('textbox', { name: 'Enter street address' }).fill('Test Address, Test St, test disctrict, test city, 6100');
  await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angeles');
  await page.getByRole('textbox', { name: 'Enter county' }).fill('Los Angeles');
  await page.getByRole('combobox').selectOption('CA');
  await page.getByRole('textbox', { name: 'Enter ZIP code' }).fill('61000');

  // Type of risk
  for (const name of [
    'Bar/Tavern', 'Comedy Clubs', 'Fraternal Clubs', 'Liquor Manufacturer/', 'Restaurants',
    'Auditorium', 'Concession Stand', 'Fairground', 'Special Event', 'Sports Field',
    'Hotel/Motel', 'Exercise Studio', 'Banquet Hall', 'Wholesale/Distributor', 'Night Clubs',
    "Gentlemen's/Strip Clubs (", 'Convenience/Grocery Store', 'Casino', 'Catering Service',
    'Drive-through Daiquiri Shop', 'Gun Clubs Or Lodges', 'Package Store', 'Arena/Stadium',
    'Bowling Alley', 'Exhibit Hall', 'Social Club', 'Winery',
  ]) {
    await page.getByRole('checkbox', { name }).check();
  }
  await page.getByRole('checkbox', { name: 'Other (describe):' }).first().check();
  await page.getByRole('textbox', { name: 'Describe other type of risk' }).fill('test input');

  // License & premises
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('textbox', { name: 'Provide details' }).fill('test input');
  await page.getByRole('textbox', { name: 'Enter name on license' }).fill('test input');
  await page.getByRole('textbox', { name: 'Enter license type' }).fill('test input');
  await page.getByRole('spinbutton', { name: 'Enter square footage' }).fill('9999');
  await page.getByRole('spinbutton', { name: 'Enter maximum occupancy' }).fill('10000');

  // Alcohol service / server training
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('textbox', { name: 'Enter course type' }).fill('test input');
  await page.getByRole('textbox', { name: 'Enter frequency', exact: true }).fill('test input');
  await page.getByRole('spinbutton', { name: 'Enter number of servers' }).fill('3');
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('textbox', { name: 'Enter frequency (e.g.,' }).fill('test input');

  // Clientele
  await page.getByRole('checkbox', { name: 'Area residents' }).check();
  await page.getByRole('checkbox', { name: 'Area workers' }).check();
  await page.getByRole('checkbox', { name: 'Tourists' }).check();
  await page.getByRole('checkbox', { name: 'College Students' }).check();
  await page.getByRole('checkbox', { name: 'Other (describe):' }).nth(1).check();
  await page.getByRole('textbox', { name: 'Describe other clientele type' }).fill('test input');
  await page.getByRole('spinbutton', { name: '0' }).first().fill('30');
  await page.getByRole('spinbutton', { name: '0' }).nth(1).fill('20');
  await page.getByRole('spinbutton', { name: '0' }).nth(2).fill('50');
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();

  // Area type
  await page.getByRole('checkbox', { name: 'Rural' }).check();
  await page.getByRole('checkbox', { name: 'Residential' }).check();
  await page.getByRole('checkbox', { name: 'Industrial or commercial' }).check();
  await page.getByRole('checkbox', { name: 'Other (describe):', exact: true }).check();
  await page.getByRole('textbox', { name: 'Describe other area type' }).fill('test input');
  await page.locator('input[name="nearCollegeCampus"]').first().check();

  // Hours, cover charge, happy hour
  await page.getByRole('textbox', { name: 'Enter years' }).nth(1).fill('999');
  await page.getByRole('textbox', { name: 'Enter years' }).first().fill('999');
  await page.getByRole('textbox', { name: 'e.g., 11 AM - 2 AM' }).fill('test input');
  await page.getByRole('textbox', { name: 'e.g., 2:00 AM' }).fill('test input');
  await page.getByRole('textbox', { name: 'Enter days' }).fill('99');
  await page.locator('input[name="hasCoverCharge"]').first().check();
  await page.getByRole('spinbutton', { name: '0.00' }).first().fill('999');
  await page.locator('input[name="hasHappyHour"]').first().check();
  await page.getByRole('textbox', { name: 'e.g., 2 hours' }).fill('99');
  await page.locator('input[name="lastCallAnnounced"]').first().check();
  await page.locator('input[name="multipleDrinksAtLastCall"]').first().check();
  await page.locator('input[name="allowsBYOB"]').first().check();
  await page.locator('input[name="byobCorkageFee"]').first().check();
  await page.getByRole('spinbutton', { name: '0.00' }).nth(1).fill('0.01');

  // Security
  for (const name of ['Contracted security firm', 'Unarmed', 'Off-duty police', 'Outside', 'Doorman', 'Bouncers', 'Inside']) {
    await page.getByRole('checkbox', { name }).check();
  }
  await page.getByRole('checkbox', { name: 'Armed', exact: true }).check();
  await page.locator('input[name="securityFirearmsOnPremises"]').first().check();
  await page.locator('input[name="securityTraining"]').first().check();
  await page.getByRole('textbox', { name: 'Describe security training' }).fill('test input');

  // Entertainment & activities
  for (const name of ['Juke Box', 'Exotic Dancing', 'DJ', 'Darts', 'Dance Floor']) {
    await page.getByRole('checkbox', { name }).check();
  }
  await page.getByRole('textbox', { name: 'e.g., 500 sq ft' }).fill('999');
  await page.getByRole('checkbox', { name: 'Electronic Games' }).check();
  await page.getByRole('textbox', { name: 'e.g., Video poker, arcade' }).fill('test input');
  await page.getByRole('checkbox', { name: 'Live Entertainment' }).check();
  await page.getByRole('textbox', { name: 'e.g., Weekends, 3 times per' }).fill('test input');
  await page.getByRole('checkbox', { name: 'Mechanical Devices' }).check();
  await page.getByRole('textbox', { name: 'e.g., Mechanical bull, rides' }).fill('test input');
  await page.getByRole('checkbox', { name: 'Pool Table' }).check();
  await page.getByRole('textbox', { name: 'e.g., 3' }).fill('999');
  await page.getByRole('checkbox', { name: 'Other activities that apply:' }).check();
  await page.getByRole('textbox', { name: 'List all that apply' }).fill('test input');
  await page.locator('input[name="entertainmentSpecialPromotions"]').first().check();
  await page.getByRole('textbox', { name: 'Describe special promotions' }).fill('test input');

  // Receipts
  await page.getByRole('spinbutton', { name: '0.00' }).nth(2).fill('99999');
  await page.getByRole('spinbutton', { name: '0.00' }).nth(3).fill('99999');
  await page.getByRole('spinbutton', { name: '0.00' }).nth(4).fill('99999');
  await page.getByRole('textbox', { name: 'Describe other receipts' }).fill('test input');
  await page.getByRole('spinbutton', { name: '0', exact: true }).nth(3).fill('50');
  await page.getByRole('spinbutton', { name: '0', exact: true }).nth(4).fill('50');

  // Manufacturer / distributor / caterer
  await page.locator('input[name="isManufacturer"]').first().check();
  await page.locator('input[name="manufacturerToursGiven"]').first().check();
  await page.locator('input[name="manufacturerFreeSamples"]').first().check();
  await page.getByRole('textbox', { name: 'Describe quantity control' }).fill('test input');
  await page.locator('input[name="isDistributor"]').first().check();
  await page.locator('input[name="distributorSponsoredEvents"]').first().check();
  await page.getByRole('textbox', { name: 'Describe sponsored events' }).fill('test input');
  await page.locator('input[name="distributorGiveawayPolicy"]').first().check();
  await page.getByRole('textbox', { name: 'Describe giveaway policy' }).fill('test input');
  await page.locator('input[name="isCaterer"]').first().check();
  await page.locator('input[name="catererClientsMixDrinks"]').first().check();
  await page.locator('input[name="catererProvidesLiquorBartending"]').first().check();
  await page.getByRole('spinbutton', { name: '0', exact: true }).nth(5).fill('99');
  await page.locator('.space-y-4.border-t > .grid > div:nth-child(2) > .w-full').fill('94');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 3: Liability Limits
  // ==========================================
  await page.getByRole('combobox').first().selectOption('250,000');
  await page.getByRole('combobox').nth(1).selectOption('10,000');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 4: Application Summary → Confirm Review modal
  // ==========================================
  await expect(page.getByRole('heading', { name: 'Application Summary' })).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByRole('button', { name: 'Proceed' })).toBeVisible({ timeout: 10_000 });
  await page.getByRole('button', { name: 'Proceed' }).click();

  // ==========================================
  // STEP 5: File Upload & Carrier Selection
  // ==========================================
  const testFile1 = path.resolve(__dirname, '../test-files/test-document.pdf');
  const testFile2 = path.resolve(__dirname, '../test-files/test-image.png');
  expect(fs.existsSync(testFile1), `Expected ${testFile1} to exist`).toBeTruthy();
  expect(fs.existsSync(testFile2), `Expected ${testFile2} to exist`).toBeTruthy();

  await page.locator('input[type="file"]').setInputFiles([testFile1, testFile2]);
  await expect(page.getByRole('heading', { name: 'Uploaded Files (2)' })).toBeVisible({ timeout: 15_000 });

  // Select carriers (first card is recorded as a generic "Submit" text locator)
  await page.getByText('Submit').first().click();
  await page.getByText('Ategrity Ins Co.Submit').click();
  await page.getByText('Evanston Ins Co.Submit').click();

  // ==========================================
  // STEP 6: Save / Submit
  // ==========================================
  await page.getByRole('button', { name: 'Save Application' }).click();
  await page.getByRole('textbox', { name: 'Sender Full Name *' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Sender Email Address *' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter your agency name (' }).fill('Neitclem Wholesale Insurance');
  await page.getByRole('textbox', { name: 'Other Information' }).fill('This is a test. No further action required.');
  await page.getByRole('checkbox', { name: 'By checking this box you' }).check();
  await page.getByRole('button', { name: 'Save Application' }).nth(1).click();

  await expect(page.getByRole('heading', { name: 'Saving Application' })).toBeHidden({ timeout: 60_000 });
  await expect(page.getByRole('button', { name: 'Preview Application PDF' })).toBeVisible({ timeout: 30_000 });

  // ==========================================
  // STEP 7: Go back and submit to a second carrier
  // ==========================================
  await page.getByRole('button', { name: '← Back to Carrier Selection' }).click();
  await page.getByText('Ategrity Ins Co.Submit').click();
  await page.getByRole('button', { name: 'Save Application' }).click();
  await page.getByRole('checkbox', { name: 'By checking this box you' }).check();
  await page.getByRole('button', { name: 'Save Application' }).nth(1).click();
  await expect(page.getByRole('heading', { name: 'Saving Application' })).toBeHidden({ timeout: 60_000 });

  // ==========================================
  // STEP 8: PDF previews & confirmation
  // ==========================================
  await expect(page.getByRole('button', { name: 'Preview Application PDF' })).toBeVisible({ timeout: 30_000 });
  await page.getByRole('button', { name: 'Preview Application PDF' }).click();
  await page.getByRole('button').filter({ hasText: /^$/ }).click(); // close preview
  await page.getByRole('button', { name: 'Preview ACORD PDF' }).click();
  await page.getByRole('button').filter({ hasText: /^$/ }).click(); // close preview
  await page.getByRole('button', { name: 'Print Confirmation' }).click();

  // ==========================================
  // STEP 9: Post-submission verification
  // ==========================================
  const startNew = page.getByRole('button', { name: 'Start New Application' });
  try {
    await expect(startNew).toBeVisible({ timeout: 15_000 });
  } catch (e) {
    await page.screenshot({ path: 'test-results/liquor-liability-final-step.png', fullPage: true });
    throw e;
  }
  await startNew.click();
});
