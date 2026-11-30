import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test('Convenience & Gas Station Application end-to-end submission', async ({ page }) => {
  test.setTimeout(180_000);

  // Auto-accept any browser confirm dialogs (triggered by navigation/reset buttons)
  page.on('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.accept().catch(() => { });
  });

  // ============================= STEP 1: Applicant Information =============================
  await page.goto('https://gas-station.gratusinc.org/');

  await page.getByRole('textbox', { name: 'Enter insured name' }).fill('Test ND');
  await page.getByRole('textbox').nth(1).fill('2026-11-19');
  await page.getByRole('textbox', { name: 'Enter phone number' }).fill('69420');
  await page.getByRole('textbox', { name: 'Enter email address' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter address' }).fill('Test Stree, Test Suburb, Test');
  await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angeles');
  await page.getByRole('combobox').first().selectOption('CA');
  await page.getByRole('textbox', { name: 'Enter zip code' }).fill('6106');
  await page.getByRole('textbox', { name: 'Enter county' }).fill('Los Angeles');
  await page.locator('input[type="date"]').nth(1).fill('2026-11-19');
  await page.locator('input[type="date"]').nth(2).fill('2026-11-19');

  // Entity type — keep only final selection: Other
  await page.getByRole('radio', { name: 'Other' }).check();
  await page.getByRole('textbox', { name: '(please describe)' }).fill('Test Desc');

  await page.getByRole('textbox', { name: 'Enter website' }).fill('www.neitclem.com');
  await page.getByRole('textbox', { name: 'Contact name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Phone number', exact: true }).fill('69420');
  await page.getByRole('textbox', { name: 'Describe the primary business' }).fill('Test Description');
  await page.getByRole('textbox', { name: 'Agency name' }).fill('Test Input');
  await page.getByRole('textbox', { name: 'Agent name' }).fill('Test Input');
  await page.getByRole('textbox', { name: 'Agent phone' }).fill('420690');
  await page.getByRole('textbox', { name: 'Agent email' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Agency address' }).fill('Test St., Test Suburb, Test');
  await page.getByRole('textbox', { name: 'City', exact: true }).fill('Los Angeles');
  await page.getByRole('combobox').nth(1).selectOption('CA');
  await page.getByRole('textbox', { name: 'Zip code', exact: true }).fill('69420');

  // Include Property Coverage toggle — custom CSS switch, must click the visual .w-14 div
  // (the hidden <input> is covered by the div which intercepts pointer events)
  await page.locator('.w-14').click();

  await page.getByRole('button', { name: 'Next' }).click();

  // ============================= STEP 2: Location & Operations =============================
  await page.getByRole('textbox', { name: 'Enter street address' }).fill('Test St.,Test Suburb, Test');
  await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angeles');
  await page.getByRole('combobox').selectOption('CA');
  await page.getByRole('textbox', { name: 'Enter zip code' }).fill('69420');
  await page.getByRole('textbox', { name: 'Enter county' }).fill('Los Angeles');
  await page.getByRole('textbox', { name: 'Enter business age' }).fill('69');
  await page.getByRole('spinbutton', { name: 'Enter number of full-time' }).fill('5');
  await page.getByRole('spinbutton', { name: 'Enter number of part-time' }).fill('4');
  await page.getByRole('textbox').nth(5).fill('13:55');
  await page.locator('input[type="time"]').nth(1).fill('14:01');
  await page.locator('input[type="text"]').nth(5).fill('7');
  await page.locator('.grid.grid-cols-1.md\\:grid-cols-1 > div > .w-full').fill('Test');
  await page.getByRole('spinbutton', { name: 'Enter amount' }).first().fill('1000000');
  await page.getByRole('spinbutton', { name: 'Enter amount' }).nth(1).fill('10000');
  await page.getByRole('spinbutton', { name: 'Enter amount' }).nth(2).fill('10000');
  await page.getByRole('spinbutton', { name: 'Enter amount' }).nth(3).fill('10000');
  await page.getByRole('spinbutton', { name: 'Enter amount' }).nth(4).fill('10000');
  await page.getByRole('spinbutton', { name: 'Enter gallons' }).fill('10000');
  await page.getByRole('spinbutton', { name: 'Enter amount' }).nth(5).fill('10000');
  await page.locator('div:nth-child(2) > div:nth-child(3) > .flex > .flex-1').fill('100000');
  await page.locator('div:nth-child(2) > div:nth-child(4) > .flex > .flex-1').fill('1000000');
  await page.getByRole('textbox', { name: 'Enter area' }).first().fill('1000');
  await page.getByRole('textbox', { name: 'Enter area' }).nth(1).fill('1000');

  await page.getByRole('button', { name: 'Next' }).click();

  // ============================= STEP 3: Operations Questions =============================
  // Q1: Yes/No toggles — keep only final states
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('spinbutton', { name: 'Enter number' }).first().fill('9999');
  await page.getByRole('spinbutton', { name: 'Enter number' }).nth(1).fill('999');
  await page.getByRole('spinbutton', { name: 'Enter number' }).nth(2).fill('999');
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('textbox', { name: 'Provide coverage details' }).fill('Test');
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();

  // ATM type: Employee (final)
  await page.getByRole('radio', { name: 'Employee' }).check();

  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();

  // automobileTrailerRentals: Yes (first radio = Yes)
  await page.locator('input[name="automobileTrailerRentals"]').first().check();

  // selfStorageFacilities: Yes (first radio = Yes)
  await page.locator('input[name="selfStorageFacilities"]').first().check();

  // fireworksSales: Yes (first radio = Yes)
  await page.locator('input[name="fireworksSales"]').first().check();

  // cookingOnPremises: Yes (first radio = Yes)
  await page.locator('input[name="cookingOnPremises"]').first().check();

  // Cooking equipment checkboxes
  await page.getByRole('checkbox', { name: 'Microwave' }).check();
  await page.getByRole('checkbox', { name: 'Fryer' }).check();
  await page.getByRole('checkbox', { name: 'Other:' }).check();
  await page.getByRole('textbox', { name: 'Describe other' }).fill('test');
  await page.getByRole('checkbox', { name: 'Pizza oven' }).check();
  await page.getByRole('checkbox', { name: 'Deli' }).check();
  await page.getByRole('checkbox', { name: 'Grill' }).check();
  await page.getByRole('checkbox', { name: 'Salad bar' }).check();

  // ansulSystem: Yes (first radio = Yes)
  await page.locator('input[name="ansulSystem"]').first().check();
  await page.getByRole('textbox', { name: 'If yes frequency of service' }).fill('test');

  // hoodsOrDucts: Yes (first radio = Yes)
  await page.locator('input[name="hoodsOrDucts"]').first().check();
  await page.getByRole('textbox', { name: 'If yes frequency of cleaning' }).fill('test');

  // seatingAreaCustomers: No (nth(1) = No)
  await page.locator('input[name="seatingAreaCustomers"]').nth(1).check();

  // liquorLicenseHeld: Yes (first = Yes)
  await page.locator('input[name="liquorLicenseHeld"]').first().check();

  // liquorCoverageInPlace: Yes (first = Yes)
  await page.locator('input[name="liquorCoverageInPlace"]').first().check();

  // Liquor types
  await page.getByRole('checkbox', { name: 'Beer/wine' }).check();
  await page.getByRole('checkbox', { name: 'Liquor' }).check();

  // onPremisesAlcoholConsumption: No (nth(1) = No)
  await page.locator('input[name="onPremisesAlcoholConsumption"]').nth(1).check();

  // liquorLicenseViolations: No (nth(1) = No)
  await page.locator('input[name="liquorLicenseViolations"]').nth(1).check();

  await page.getByRole('button', { name: 'Next' }).click();

  // ============================= STEP 4: Loss Control =============================
  // Keep only final states for all radio groups
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();

  // aboveGroundTanks: Yes (first = Yes)
  await page.locator('input[name="aboveGroundTanks"]').first().check();

  // habitationalUnits: Yes (first = Yes)
  await page.locator('input[name="habitationalUnits"]').first().check();
  await page.getByRole('textbox', { name: 'Enter number of units' }).fill('test');

  // policeCallsLastThreeYears: Yes (first = Yes)
  await page.locator('input[name="policeCallsLastThreeYears"]').first().check();
  await page.getByRole('textbox', { name: 'Please provide full details...' }).fill('test');

  // centralStationAlarm: Yes (first = Yes)
  await page.locator('input[name="centralStationAlarm"]').first().check();

  // armedSecurityFirearms: Yes (first = Yes)
  await page.locator('input[name="armedSecurityFirearms"]').first().check();
  await page.getByRole('spinbutton', { name: 'Enter number of armed security' }).fill('69');
  await page.getByRole('spinbutton', { name: 'Enter number of unarmed' }).fill('420');

  // surveillanceCameras: Yes (first = Yes)
  await page.locator('input[name="surveillanceCameras"]').first().check();

  await page.getByRole('button', { name: 'Next' }).click();

  // ============================= STEP 5: Loss History =============================
  await page.getByRole('textbox', { name: 'Enter number' }).first().fill('99');
  await page.getByRole('textbox', { name: 'Enter number' }).nth(1).fill('99');
  await page.getByRole('textbox', { name: 'Enter number' }).nth(2).fill('99');
  await page.getByRole('textbox', { name: 'Enter number' }).nth(3).fill('99');

  // Keep only final states
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();

  await page.getByRole('button', { name: 'Next' }).click();

  // ============================= STEP 6: Coverage / Limits =============================
  await page.getByRole('combobox').first().selectOption('250,000');
  await page.getByRole('combobox').nth(1).selectOption('1,000');

  await page.getByRole('button', { name: 'Next' }).click();

  // ============================= STEP 7: Property Details =============================
  await page.getByRole('textbox').first().fill('1');
  await page.getByRole('textbox').nth(1).fill('Absolute');
  await page.getByRole('textbox', { name: 'e.g., 2020' }).fill('12');
  await page.getByRole('textbox', { name: 'e.g., 1' }).fill('99');
  await page.getByRole('combobox').first().selectOption('Fire Resistive');
  await page.getByRole('spinbutton', { name: 'YYYY' }).first().fill('12');
  await page.getByRole('spinbutton', { name: 'YYYY' }).nth(1).fill('12');
  await page.getByRole('spinbutton', { name: 'YYYY' }).nth(2).fill('12');
  await page.getByRole('spinbutton', { name: 'YYYY' }).nth(3).fill('12');
  await page.getByRole('combobox').nth(1).selectOption('1');
  await page.getByRole('combobox').nth(2).selectOption('Basic');

  // Exclusion checkboxes
  await page.getByRole('checkbox', { name: 'Excl Theft' }).check();
  await page.getByRole('checkbox', { name: 'Excl Vandalism' }).check();
  await page.getByRole('checkbox', { name: 'Excl Sprinkler Leakage' }).check();
  await page.getByRole('checkbox', { name: 'Central Station Burglar Alarm' }).check();
  await page.getByRole('checkbox', { name: 'Central Station Fire Alarm' }).check();
  await page.getByRole('checkbox', { name: 'Sprinkler System' }).check();

  await page.getByRole('textbox', { name: 'Enter crime score' }).fill('99');
  await page.getByRole('combobox').nth(3).selectOption('10,000');
  await page.getByRole('combobox').nth(4).selectOption('Incl');
  await page.getByRole('combobox').nth(5).selectOption('5,000');
  await page.getByRole('textbox', { name: '%' }).fill('99');
  await page.getByRole('textbox', { name: '$' }).fill('10000');
  await page.getByRole('textbox', { name: 'Description' }).fill('test');

  await page.getByRole('button', { name: '➕ Add Coverage' }).click();
  await page.locator('.mb-4 > .grid > div > .w-full').first().selectOption('Building - Condominium Association');
  await page.getByRole('textbox', { name: '$' }).nth(1).fill('9999');
  await page.locator('.mb-4 > .grid > div:nth-child(4) > .w-full').selectOption('RC');
  await page.locator('.mb-4 > .grid > div:nth-child(3) > .w-full').selectOption('90%');

  await page.getByRole('textbox', { name: 'Enter any additional property' }).fill('test');

  await page.getByRole('button', { name: 'Next' }).click();

  // ============================= STEP 8: Summary → Confirm Review modal =============================
  await expect(page.getByRole('heading', { name: 'Application Summary' })).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Proceed' }).click();

  // ============================= STEP 9: File Upload (Carrier Selection) =============================
  await expect(page.getByRole('heading', { name: 'Carrier Selection' })).toBeVisible({ timeout: 15_000 });

  // Upload files
  const testFile1 = path.resolve(__dirname, '../test-files/test-document.pdf');
  const testFile2 = path.resolve(__dirname, '../test-files/test-image.png');
  expect(fs.existsSync(testFile1), `Expected ${testFile1} to exist`).toBeTruthy();
  expect(fs.existsSync(testFile2), `Expected ${testFile2} to exist`).toBeTruthy();

  await page.locator('input[type="file"]').setInputFiles([testFile1, testFile2]);
  await expect(page.getByRole('heading', { name: 'Uploaded Files (2)' })).toBeVisible({ timeout: 15_000 });

  // ============================= STEP 10: Save / Submit =============================
  await page.getByRole('button', { name: 'Save Application' }).click();
  await page.getByRole('textbox', { name: 'Sender Full Name *' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Sender Email Address *' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter your agency name (' }).fill('Neitclem Wholesale Insurance Inc.');
  await page.getByRole('textbox', { name: 'Other Information' }).fill('This is a test. No further action required.');
  await page.getByRole('checkbox', { name: 'By checking this box you' }).check();
  await page.getByRole('button', { name: 'Save Application' }).nth(1).click();

  // Wait for saving overlay to disappear
  await expect(page.getByRole('heading', { name: 'Saving Application' })).toBeHidden({ timeout: 60_000 });

  // ============================= STEP 11: Post-submission verification =============================
  // Assert success: "Start New Application" button visible on the confirmation page
  const startNew = page.getByRole('button', { name: 'Start New Application' });
  try {
    await expect(startNew).toBeVisible({ timeout: 15_000 });
  } catch (e) {
    await page.screenshot({ path: 'test-results/convenience-gas-station-final-step.png', fullPage: true });
    throw e;
  }
  await startNew.click();
});
