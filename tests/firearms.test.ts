import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test('Firearms Application end-to-end submission with file uploads', async ({ page }) => {
  test.setTimeout(240_000); // Very long multi-step form, uploads, and server PDF generation

  // Auto-accept any browser confirm dialogs (e.g. "Start New Application" confirmation)
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept().catch(() => { });
  });

  // Helpers for the repetitive table fills
  const rows = [2, 3, 4, 5, 6];
  const AMOUNT = '100000';

  // ==========================================
  // STEP 1: Applicant & Agency Information
  // ==========================================
  await page.goto('https://firearms.gratusinc.org/');

  await page.getByRole('textbox', { name: 'Enter insured name' }).fill('Test ND');
  await page.getByRole('textbox').nth(1).fill('2026-12-03');
  await page.getByRole('textbox', { name: 'Enter phone number' }).fill('123456789');
  await page.getByRole('textbox', { name: 'Enter email address' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter address' }).fill('test adress, test st, test county, test state, 6100');
  await page.getByRole('textbox', { name: 'Enter city' }).first().fill('Los Angeles');
  await page.getByRole('combobox').first().selectOption('CA');
  await page.getByRole('textbox', { name: 'Enter zip code' }).first().fill('6100');
  await page.getByRole('textbox', { name: 'Enter county' }).first().fill('Los Angeles');
  await page.locator('input[type="date"]').nth(1).fill('2026-12-03');
  await page.locator('input[type="date"]').nth(2).fill('2026-12-03');
  await page.getByRole('radio', { name: 'Other' }).check();
  await page.getByRole('textbox', { name: '(please describe)' }).fill('test input');
  await page.getByRole('textbox', { name: 'Enter FEIN' }).fill('123456');
  await page.getByRole('textbox', { name: 'Enter premise address' }).fill('test st, test district, test city, test state, 6100');
  await page.getByRole('textbox', { name: 'Enter city' }).nth(1).fill('Los Angeles');
  await page.getByRole('combobox').nth(1).selectOption('CA');
  await page.getByRole('textbox', { name: 'Enter zip code' }).nth(1).fill('6100');
  await page.getByRole('textbox', { name: 'Enter county' }).nth(1).fill('Los Angeles');
  await page.getByRole('textbox', { name: 'Enter website' }).fill('neitclem.com');
  await page.getByRole('textbox', { name: 'Contact name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Phone number', exact: true }).fill('123456789');
  await page.getByRole('textbox', { name: 'Describe the primary business' }).fill('Test Input');
  await page.getByRole('textbox', { name: 'Agency name' }).fill('test agency');
  await page.getByRole('textbox', { name: 'Agent name' }).fill('test agent');
  await page.getByRole('textbox', { name: 'Agent phone' }).fill('123456789');
  await page.getByRole('textbox', { name: 'Agent email' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Agency address' }).fill('test address, test st, test district, test city, test state, 6100');
  await page.getByRole('textbox', { name: 'City', exact: true }).fill('Los Angeles');
  await page.getByRole('combobox').nth(2).selectOption('CA');
  await page.getByRole('textbox', { name: 'Zip code', exact: true }).fill('6100');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 2: Type of Business & Products
  // ==========================================
  await page.getByRole('checkbox', { name: 'Manufacturer, wholesale' }).check();
  await page.getByRole('checkbox', { name: 'Firearms training center' }).check();
  await page.getByRole('checkbox', { name: 'Gun range' }).check();
  await page.getByRole('checkbox', { name: 'Gunsmith' }).check();
  await page.getByRole('textbox', { name: 'Years in business under the' }).fill('99');
  await page.getByRole('textbox', { name: 'Provide other names under' }).fill('Test input');
  await page.getByRole('checkbox', { name: '-D printed products' }).check();
  await page.getByRole('checkbox', { name: 'Armor-piercing ammunition' }).check();
  await page.getByRole('checkbox', { name: 'Binary explosives' }).check();
  await page.getByRole('checkbox', { name: 'Bump fire stocks, slide-fire' }).check();
  await page.getByRole('checkbox', { name: 'Destructive devices' }).check();
  await page.getByRole('checkbox', { name: 'Incendiary ammunition' }).check();
  await page.getByRole('checkbox', { name: 'Muzzleloaders and related' }).check();
  await page.getByRole('checkbox', { name: '"Green tip" ammunition other' }).check();
  await page.getByRole('checkbox', { name: 'Gun show sponsorships and/or' }).check();
  await page.getByRole('checkbox', { name: 'Novelty guns' }).check();
  await page.getByRole('checkbox', { name: 'Pawn shops / pawn brokers (' }).check();
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 3: Manufacturer / Distributor Operations
  // ==========================================
  await page.getByRole('checkbox', { name: 'Manufacturer' }).check();
  await page.getByRole('checkbox', { name: 'Wholesaler' }).check();
  await page.getByRole('checkbox', { name: 'Importer' }).check();

  // Revenue table 1
  await page.getByRole('textbox').first().fill(AMOUNT);
  await page.getByRole('textbox').nth(5).fill(AMOUNT);
  for (const r of [3, 4, 5, 6]) {
    await page.locator(`tr:nth-child(${r}) > td:nth-child(2) > .w-full`).first().fill(AMOUNT);
  }
  for (const r of rows) {
    await page.locator(`tr:nth-child(${r}) > td:nth-child(3) > .w-full`).fill(AMOUNT);
  }
  await page.getByRole('textbox').nth(1).fill(AMOUNT);
  await page.getByRole('textbox').nth(2).fill(AMOUNT);
  for (const r of rows) {
    await page.locator(`tr:nth-child(${r}) > td:nth-child(4) > .w-full`).first().fill(AMOUNT);
  }
  await page.getByRole('textbox').nth(3).fill(AMOUNT);
  for (const r of rows) {
    await page.locator(`tr:nth-child(${r}) > td:nth-child(5) > .w-full`).fill(AMOUNT);
  }

  // Revenue table 2
  const table2 = 'div:nth-child(3) > .overflow-x-auto > .w-full.border-collapse > tbody';
  await page.locator(`${table2} > tr > td:nth-child(2) > .w-full`).first().fill(AMOUNT);
  for (const r of rows) {
    await page.locator(`${table2} > tr:nth-child(${r}) > td:nth-child(2) > .w-full`).fill(AMOUNT);
  }
  await page.locator(`${table2} > tr > td:nth-child(4) > .w-full`).first().fill(AMOUNT);
  for (const r of rows) {
    await page.locator(`${table2} > tr:nth-child(${r}) > td:nth-child(4) > .w-full`).fill(AMOUNT);
  }

  // Sales questions (all answered Yes)
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('textbox', { name: 'List your top five customers' }).fill('test input');
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();

  // Distributor questions
  await page.locator('input[name="distribCertificatesFromSuppliers"]').first().check();
  await page.locator('.mt-3 > .w-full').fill(AMOUNT);
  await page.locator('input[name="distribIncludedAsAdditionalInsured"]').first().check();
  await page.locator('input[name="obtainCertificatesFromSuppliers"]').first().check();
  await page.locator('.mt-4 > .w-full').fill(AMOUNT);

  // Manufacturer questions
  // (No → reveals "Describe component parts")
  await page.locator('input[name="designManufactureCompleteProduct"]').nth(1).check();
  await page.getByRole('textbox', { name: 'Describe component parts' }).fill('test input');
  await page.locator('input[name="allProductsUnderApplicantLabel"]').first().check();
  await page.locator('input[name="manufactureProductsToSpecs"]').first().check();
  await page.locator('input[name="testProductsUponReceipt"]').first().check();
  await page.locator('input[name="othersManufactureUnderApplicantName"]').first().check();
  await page.locator('input[name="manufactureUnderLabelOfOthers"]').first().check();
  await page.locator('input[name="maintainFormalQualityControl"]').first().check();
  await page.locator('input[name="recordsManufacturingWhenWhere"]').first().check();
  await page.locator('input[name="recordsSoldToWhomAndDate"]').first().check();
  await page.locator('input[name="recordsSuppliedParts"]').first().check();
  await page.locator('input[name="recordsDesignChanges"]').first().check();
  await page.locator('input[name="recordsAdvertisingChanges"]').first().check();
  await page.locator('input[name="warningLabelsReviewedByCounsel"]').first().check();
  await page.locator('input[name="designsSubjectToIndependentReview"]').first().check();
  await page.getByRole('textbox', { name: 'Describe discontinued' }).fill('test input');
  await page.locator('input[name="formalRecallProcedures"]').first().check();
  await page.locator('input[name="writtenComplaintsHandlingProcedure"]').first().check();
  await page.locator('input[name="productsSubjectToGovernmentInvestigation"]').first().check();
  await page.locator('input[name="productDesignedToMeetStandards"]').first().check();
  // (No → reveals "Describe if no safety devices")
  await page.locator('input[name="safetyDevicesPreventUnauthorizedUse"]').nth(1).check();
  await page.getByRole('textbox', { name: 'Describe if no safety devices' }).fill('test input');
  await page.locator('input[name="ammoStorageInResidentialOrSchool"]').first().check();
  await page.getByRole('textbox', { name: 'Enter maximum amount of' }).fill(AMOUNT);
  await page.locator('input[name="manufactureExplodingTargets"]').first().check();
  await page.getByRole('textbox', { name: 'Describe security and safety' }).fill('test input');
  await page.locator('input[name="offerTrainingOrInstruction"]').first().check();
  await page.locator('input[name="productsInvolvedInMassShooting"]').first().check();
  await page.locator('input[name="atypicalSpecialtyAmmunition"]').first().check();
  await page.locator('input[name="lessLethalWeaponrySold"]').first().check();
  await page.locator('input[name="citedByRegulatoryAgency"]').first().check();
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 4: Range, Retail, Gunsmithing & Training
  // ==========================================
  // Revenue / exposure
  await page.getByRole('textbox').first().fill(AMOUNT);
  await page.getByRole('textbox').nth(2).fill(AMOUNT);
  await page.getByRole('textbox').nth(4).fill(AMOUNT);
  await page.locator('tr:nth-child(4) > td:nth-child(2) > .flex > .w-full').fill(AMOUNT);
  await page.locator('tr:nth-child(5) > td:nth-child(2) > .flex > .w-full').fill(AMOUNT);
  await page.locator('tr:nth-child(5) > td:nth-child(4) > .flex > .w-full').fill(AMOUNT);
  await page.locator('tr:nth-child(4) > td:nth-child(4) > .flex > .w-full').fill(AMOUNT);
  await page.getByRole('textbox').nth(5).fill(AMOUNT);
  await page.getByRole('textbox').nth(3).fill(AMOUNT);
  await page.getByRole('cell', { name: '$', exact: true }).getByRole('textbox').fill(AMOUNT);

  // Shooting range questions (all answered Yes)
  for (const i of [0, 1, 2, 3, 4, 5]) {
    await page.getByRole('radio', { name: 'Yes' }).nth(i).check();
  }
  await page.locator('input[name="writtenSafetyPoliciesShooters"]').first().check();
  await page.locator('input[name="liabilityWaivers"]').first().check();
  await page.locator('input[name="firstAidKitsLocated"]').first().check();
  await page.getByRole('textbox', { name: 'Enter number of employees' }).fill(AMOUNT);
  await page.getByRole('textbox', { name: 'Enter distance' }).fill(AMOUNT);
  await page.locator('input[name="tournamentsOrSpecialEventsThisYear"]').first().check();
  await page.getByRole('textbox', { name: 'Describe security precautions' }).fill('test input');
  await page.getByRole('textbox', { name: 'Describe ammunition storage' }).fill('test input');
  await page.getByRole('textbox', { name: 'Enter number of lanes' }).fill(AMOUNT);
  await page.locator('input[name="explodingTargetsPermitted"]').first().check();
  await page.getByRole('textbox', { name: 'Enter minimum age' }).fill(AMOUNT);
  await page.locator('input[name="allowRapidFire"]').first().check();
  await page.getByRole('textbox', { name: 'Enter hours of operation' }).fill('test input');
  await page.locator('input[name="backstopOrBermUsed"]').first().check();
  await page.getByRole('textbox', { name: 'Enter maximum distance' }).fill(AMOUNT);

  // Retail product categories
  for (const name of [
    'Ammunition - except green tip',
    'Ammunition - green tip',
    'Aftermarket parts',
    'Handguns - revolvers',
    'Handguns - semi-automatic',
    'Accessories*',
    'Airsoft, pellet, bb gun',
    'Kits',
    'Parts - sales to OEMs',
    'Shotguns - pump action and',
    'Rifles - semi-automatic',
    'Rifles - bolt action',
  ]) {
    await page.getByRole('checkbox', { name }).check();
  }

  // Retail questions
  await page.locator('input[name="retailFullyAutomaticWeapons"]').first().check();
  await page.locator('.flex.items-center.max-w-xs > .w-full').first().fill(AMOUNT);
  await page.locator('div:nth-child(4) > .flex > .w-full').fill(AMOUNT);
  await page.locator('input[name="retailStrawSalesTrainingProcedure"]').first().check();
  await page.locator('input[name="retailEmployeesSignOffPolicies"]').first().check();
  await page.locator('input[name="retailCitedForStrawSales"]').first().check();

  // Gunsmithing
  await page.locator('input[name="gunsmithingOperations"]').first().check();
  await page.locator('.mt-4 > .flex > .w-full').fill(AMOUNT);
  await page.locator('input[name="gunsmithsEmployedOrSubcontracted"]').first().check();
  await page.locator('#gunsmithing-content textarea').fill('test input');
  await page.locator('input[name="gunsmithingAltersFactorySpecifications"]').first().check();
  await page.locator('input[name="gunsmithingBuildsOrAssemblesFirearms"]').first().check();
  await page.locator('input[name="gunsmithingChecksActionsReceivers"]').first().check();

  // Firearms training matrix
  await page.locator('.h-4.w-4.cursor-pointer').first().check();
  for (const r of [2, 3, 4, 5, 6, 7]) {
    await page.locator(`tr:nth-child(${r}) > td:nth-child(2) > .h-4`).check();
  }
  await page.locator('td:nth-child(4) > .h-4').first().check();
  for (const r of [2, 3, 4, 5, 6]) {
    await page.locator(`tr:nth-child(${r}) > td:nth-child(4) > .h-4`).check();
  }
  await page.getByRole('textbox', { name: 'If Other, describe:' }).fill('test input');
  await page.locator('tr:nth-child(8) > td:nth-child(2) > .h-4').uncheck();
  await page.locator('input[name="trainingCertifiedInstructorOrCoach"]').first().check();
  await page.locator('textarea').nth(3).fill('test input');
  await page.locator('div:nth-child(5) > .w-full').fill('test input');
  await page.locator('textarea').nth(4).fill('test input');

  // Product incident / complaint / safety study awareness
  await page.locator('input[name="productIncidentAwareness"]').first().check();
  await page.locator('textarea').nth(5).fill('test input');
  await page.locator('input[name="productComplaintAwareness"]').first().check();
  await page.locator('div:nth-child(2) > .mt-4 > .w-full').fill('test input');
  await page.locator('input[name="productSafetyStudyAwareness"]').first().check();
  await page.locator('div:nth-child(3) > .mt-4 > .w-full').fill('test input');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 5: Liability Limits
  // ==========================================
  await page.getByRole('combobox').first().selectOption('250,000');
  await page.getByRole('combobox').nth(1).selectOption('10,000');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 6: Application Summary → Confirm Review modal
  // ==========================================
  await expect(page.getByRole('heading', { name: 'Application Summary' })).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByRole('button', { name: 'Proceed' })).toBeVisible({ timeout: 10_000 });
  await page.getByRole('button', { name: 'Proceed' }).click();

  // ==========================================
  // STEP 7: Document Uploads
  // ==========================================
  await expect(page.getByRole('heading', { name: 'Upload Documents' })).toBeVisible({ timeout: 15_000 });

  const testFile1 = path.resolve(__dirname, '../test-files/test-document.pdf');
  const testFile2 = path.resolve(__dirname, '../test-files/test-image.png');
  expect(fs.existsSync(testFile1), `Expected ${testFile1} to exist`).toBeTruthy();
  expect(fs.existsSync(testFile2), `Expected ${testFile2} to exist`).toBeTruthy();

  await page.locator('input[type="file"]').setInputFiles([testFile1, testFile2]);
  await expect(page.getByRole('heading', { name: 'Uploaded Files (2)' })).toBeVisible({ timeout: 15_000 });

  // ==========================================
  // STEP 8: Save / Submit
  // ==========================================
  await page.getByRole('button', { name: 'Save Application' }).click();
  await page.getByRole('textbox', { name: 'Sender Full Name *' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Sender Email Address *' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter your agency name (' }).fill('Neitclem Wholesale Insurance Inc.');
  await page.getByRole('textbox', { name: 'Other Information' }).fill('This is a test. No further action required.');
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
    await page.screenshot({ path: 'test-results/firearms-final-step.png', fullPage: true });
    throw e;
  }
  await startNew.click();
});
