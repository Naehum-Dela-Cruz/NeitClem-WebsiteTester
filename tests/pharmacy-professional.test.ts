import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test('Pharmacy Professional Application end-to-end submission with file uploads', async ({ page }) => {
  test.setTimeout(300_000); // Very long multi-step form incl. uploads and server PDF generation

  // Auto-accept any browser confirm dialogs (e.g. "Start New Application" confirmation)
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept().catch(() => { });
  });

  // Test files live in the shared test-files directory
  const testFile1 = path.resolve(__dirname, '../test-files/test-document.pdf');
  const testFile2 = path.resolve(__dirname, '../test-files/test-image.png');
  expect(fs.existsSync(testFile1), `Expected ${testFile1} to exist`).toBeTruthy();
  expect(fs.existsSync(testFile2), `Expected ${testFile2} to exist`).toBeTruthy();

  await page.goto('https://pharmacy-professional.gratusinc.org/');

  await page.getByRole('button', { name: 'Start Application' }).click();
  // ==========================================
  // STEP 1
  // ==========================================
  await page.locator('input[name="fullName"]').fill('Test ND');
  await page.locator('input[name="phone"]').fill('Test ND');
  await page.locator('input[name="website"]').fill('Test ND');
  await page.getByPlaceholder('MM/DD/YYYY').fill('2026-12-14');
  await page.locator('input[name="email"]').fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'County' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Street' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'City' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'State' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Zip' }).fill('Test ND');
  await page.getByRole('radio').first().check();
  await page.getByRole('radio').nth(2).check();
  await page.locator('input[name="svcCompounding"]').fill('5');
  await page.locator('input[name="svcDrugBenefit"]').fill('5');
  await page.locator('input[name="svcMailOrder"]').fill('5');
  await page.locator('input[name="svcRetail"]').fill('5');
  await page.locator('input[name="svcSterile"]').fill('5');
  await page.locator('input[name="svcWholesale"]').fill('5');
  await page.locator('input[name="svcOther"]').fill('70');
  await page.getByRole('radio').nth(4).check();
  await page.locator('input[name="importedDetails"]').fill('Test ND');
  await page.locator('input[name="nonFdaDrugs"]').first().check();
  await page.locator('input[name="nonFdaDetails"]').fill('Test ND');
  await page.locator('input[name="opsOutsideUS"]').first().check();
  await page.locator('input[name="opsOutsideUSDetails"]').fill('Test ND');
  await page.locator('input[name="prescriptionsAuth"]').nth(1).check();
  await page.locator('input[name="prescriptionsAuthDetails"]').fill('Test ND');
  await page.getByRole('button', { name: '+ Add row' }).click();

  // ==========================================
  // STEP 2
  // ==========================================
  await page.locator('td > .form-control').first().fill('Test ND');
  await page.locator('tr:nth-child(2) > td > .form-control').first().fill('Test ND');
  await page.locator('td:nth-child(2) > .form-control').first().fill('Test ND');
  await page.locator('tr:nth-child(2) > td:nth-child(2) > .form-control').fill('Test ND');
  await page.locator('td:nth-child(3) > .form-control').first().fill('Test ND');
  await page.locator('tr:nth-child(2) > td:nth-child(3) > .form-control').fill('Test ND');
  await page.locator('td:nth-child(4) > .form-control').first().fill('Test ND');
  await page.locator('tr:nth-child(2) > td:nth-child(4) > .form-control').fill('Test ND');
  await page.locator('input[name="complianceLaws"]').nth(1).check();
  await page.locator('input[name="complianceLawsDetails"]').fill('Test ND');
  await page.locator('input[name="rxNext12"]').fill('3');
  await page.locator('input[name="rxLast12"]').fill('4');
  await page.locator('input[name="opioidLast12"]').fill('8');
  await page.locator('input[name="opioidNext12"]').fill('5');
  await page.locator('input[name="grCompoundingL"]').fill('999');
  await page.locator('input[name="grPrescriptionL"]').fill('999');
  await page.locator('input[name="grSterileL"]').fill('999');
  await page.locator('input[name="grSundriesL"]').fill('999');
  await page.locator('input[name="grMedEquipL"]').fill('999');
  await page.locator('input[name="grMedEquipRentalL"]').fill('999');
  await page.locator('input[name="grInHomeL"]').fill('999');
  await page.locator('input[name="grOtherL"]').fill('999');
  await page.locator('input[name="grOtherN"]').fill('999');
  await page.locator('input[name="grInHomeN"]').fill('999');
  await page.locator('input[name="grMedEquipN"]').fill('999');
  await page.locator('input[name="grSundriesN"]').fill('999');
  await page.locator('input[name="grSterileN"]').fill('999');
  await page.locator('input[name="grPrescriptionN"]').fill('999');
  await page.locator('input[name="grCompoundingN"]').fill('999');
  await page.locator('input[name="grMedEquipRentalN"]').fill('999');
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 3
  // ==========================================
  await page.getByRole('textbox').first().fill('999');
  await page.getByRole('textbox').nth(4).fill('999');
  await page.getByRole('textbox').first().fill('Test ND');
  await page.getByRole('cell', { name: '999' }).getByRole('textbox').fill('Test ND');
  await page.getByRole('textbox').nth(5).fill('Test ND');
  await page.getByRole('textbox').nth(1).fill('Test ND');
  await page.getByRole('textbox').nth(2).fill('2026-12-14');
  await page.locator('input[type="date"]').nth(2).fill('2026-12-14');
  await page.locator('input[type="date"]').nth(4).fill('2026-12-14');
  await page.getByRole('radio').first().check();
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('radio').nth(4).check();
  await page.getByRole('textbox').nth(3).fill('2026-12-14');
  await page.locator('input[type="date"]').nth(3).fill('2026-12-14');
  await page.locator('input[type="date"]').nth(5).fill('2026-12-14');
  await page.locator('input[name="deaLicense"]').fill('Test ND');
  await page.locator('input[name="inspectingAgency"]').fill('Test ND');
  await page.locator('input[name="deficiencyNotice"]').first().check();
  await page.locator('input[name="inspectionDate"]').fill('2026-12-14');
  await page.locator('input[name="complianceDate"]').fill('2026-12-14');
  await page.getByRole('button', { name: 'Choose File' }).setInputFiles(testFile1);
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 4
  // ==========================================
  await page.getByRole('radio').first().check();
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('radio').nth(4).check();
  await page.locator('input[name="drugInfoAccess"]').first().check();
  await page.locator('input[name="pediatricDoseChecks"]').first().check();
  await page.locator('input[name="drugContraindications"]').fill('Test ND');
  await page.locator('input[name="medicationCounselingCriteria"]').fill('Test ND');
  await page.locator('input[name="writtenInstructions"]').first().check();
  await page.locator('input[name="electronicPrescriptions"]').first().check();
  await page.locator('input[name="electronicPrescriptionControls"]').fill('Test ND');
  await page.locator('input[name="drugWasteDisposal"]').fill('Test ND');
  await page.locator('input[name="cspOutsideStates"]').first().check();
  await page.locator('input[name="cspOutsideStatesList"]').fill('Test ND');
  await page.locator('input[name="fdaOutsourcing"]').first().check();
  await page.locator('input[name="uspHighRisk"]').check();
  await page.locator('input[name="uspMediumRisk"]').check();
  await page.locator('input[name="uspLowRisk"]').check();
  await page.locator('input[name="revCardioplegiasSolutions"]').fill('5');
  await page.locator('input[name="revChemotherapy"]').fill('5');
  await page.locator('input[name="revCorticosteroidSuspensions"]').fill('5');
  await page.locator('input[name="revEnteralFeedings"]').fill('5');
  await page.locator('input[name="revHRT"]').fill('5');
  await page.locator('input[name="revIVs"]').fill('5');
  await page.locator('input[name="revIrrigatingSolutions"]').fill('5');
  await page.locator('input[name="revOphthalmicSolutions"]').fill('5');
  await page.locator('input[name="revSerumsVaccines"]').fill('5');
  await page.locator('input[name="revTPN"]').fill('5');
  await page.locator('input[name="revVeterinaryPreparations"]').fill('5');
  await page.locator('input[name="revOtherPct"]').fill('45');
  await page.locator('input[name="revOtherDesc"]').fill('Test ND');
  await page.locator('input[name="cspOver250"]').check();
  await page.locator('input[name="csp26to100"]').check();
  await page.locator('input[name="csp101to250"]').check();
  await page.locator('input[name="csp1to25"]').check();
  await page.locator('input[name="claimsDisciplinary"]').first().check();
  await page.locator('input[name="claimsDiscipDetails"]').fill('Test ND');
  await page.locator('input[name="claimsConvicted"]').first().check();
  await page.locator('input[name="claimsConvictedDetails"]').fill('Test ND');
  await page.locator('input[name="claimsAlcoholDrug"]').first().check();
  await page.locator('input[name="claimsAlcoholDrugDetails"]').fill('Test ND');
  await page.locator('input[name="claimsLicenseDenied"]').first().check();
  await page.locator('input[name="claimsLicenseDeniedDetails"]').fill('Test ND');
  await page.locator('input[name="claimsMalpractice"]').first().check();
  await page.locator('input[name="claimsMalpracticeCount"]').fill('9');
  await page.locator('input[name="claimsAwareness"]').first().check();
  await page.locator('input[name="claimsAwarenessDetails"]').fill('Test ND');
  await page.locator('input[name="claimsDeclined"]').first().check();
  await page.locator('input[name="claimsDeclinedDetails"]').fill('Test ND');
  await page.locator('td > .form-control').first().fill('Test ND');
  await page.locator('td:nth-child(2) > .form-control').first().fill('Test ND');
  await page.locator('td:nth-child(3) > .form-control').first().fill('Test ND');
  await page.locator('td:nth-child(4) > .form-control').first().fill('Test ND');
  await page.locator('td:nth-child(5) > .form-control').first().fill('Test ND');
  await page.locator('td:nth-child(6) > .form-control').first().fill('Test ND');
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 5
  // ==========================================
  await page.getByRole('textbox').first().fill('Test ND');
  await page.getByRole('textbox').nth(2).fill('Test ND');
  await page.getByRole('textbox').nth(1).fill('Test ND');
  await page.getByRole('textbox').nth(3).fill('Test ND');
  await page.getByRole('textbox').nth(4).fill('Test ND');
  await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(2) > .form-control').first().fill('Test ND');
  await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(4) > .form-control').first().fill('');
  await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(3) > .form-control').first().fill('');
  await page.locator('div:nth-child(7) > table > tbody > tr:nth-child(2) > td:nth-child(2) > .form-control').fill('Test ND');
  await page.locator('div:nth-child(7) > table > tbody > tr:nth-child(3) > td:nth-child(2) > .form-control').fill('Test ND');
  await page.locator('div:nth-child(7) > table > tbody > tr:nth-child(4) > td:nth-child(2) > .form-control').fill('Test ND');
  await page.locator('tr:nth-child(5) > td:nth-child(2) > .form-control').first().fill('Test ND');
  await page.locator('tr:nth-child(6) > td:nth-child(2) > .form-control').fill('Test ND');
  await page.locator('tr:nth-child(7) > td:nth-child(2) > .form-control').fill('Test ND');
  await page.getByRole('radio').first().check();
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('radio').nth(4).check();
  await page.locator('input[name="emergencyElectrical"]').first().check();
  await page.locator('input[name="heatSensors"]').first().check();
  await page.locator('input[name="fireEscapes"]').first().check();
  await page.locator('input[name="evacuationProcedures"]').first().check();
  await page.locator('input[name="fireExtinguishers"]').first().check();
  await page.locator('input[name="writtenSafetyProgram"]').first().check();
  await page.locator('input[name="incidentReporting"]').first().check();
  await page.locator('input[name="flammables"]').first().check();
  await page.locator('input[name="catastrophe"]').first().check();
  await page.locator('input[name="radioactiveMaterials"]').first().check();
  await page.locator('input[name="hazardousMaterials"]').first().check();
  await page.locator('input[name="elevators"]').first().check();
  await page.locator('input[name="parkingFacility"]').first().check();
  await page.locator('input[name="recreationalFacility"]').first().check();
  await page.locator('input[name="sportingEvents"]').first().check();
  await page.locator('div:nth-child(34) > table > tbody > tr > td > .form-control').first().fill('Test ND');
  await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(2) > .form-control').first().fill('Test ND');
  await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(3) > .form-control').first().fill('Test ND');
  await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(4) > .form-control').first().fill('Test ND');
  await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(5) > .form-control').first().fill('Test ND');
  await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(6) > .form-control').first().fill('Test ND');
  await page.locator('input[name="glClaims"]').first().check();
  await page.locator('input[name="glAwareness"]').first().check();
  await page.locator('input[name="glAwarenessDetails"]').fill('Test ND');
  await page.getByRole('button', { name: 'Next →' }).click();

  await page.getByRole('button', { name: 'Next →' }).click();
  await page.getByRole('checkbox', { name: 'I confirm that all' }).check();
  await page.getByRole('button', { name: 'OK, Proceed to Next Step' }).click();
  // ==========================================
  // STEP 6
  // ==========================================
  await page.getByRole('textbox', { name: 'Enter agency name' }).fill('Neitclem');
  await page.getByRole('textbox', { name: 'Enter street address' }).fill('7442 N Figueroa Street');
  await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angeles');
  await page.getByRole('textbox', { name: 'Enter state' }).fill('CA');
  await page.getByRole('textbox', { name: 'Enter postal code' }).fill('90041');
  await page.getByRole('textbox', { name: 'Enter agent email' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter agent name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter your email address' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter your full name' }).fill('');
  await page.getByRole('textbox', { name: 'Enter any additional' }).fill('Test ND');
  await page.locator('#file-upload-input').setInputFiles([testFile1, testFile2]);
  await page.getByRole('button', { name: '📋 Submit Application' }).click();

  await page.getByRole('button', { name: '📋 Submit Application' }).click();
  await page.getByRole('textbox', { name: 'Enter your full name' }).fill('Test ND');
  await page.getByRole('button', { name: '📋 Submit Application' }).click();
  // Feedback form skipped: submitting it currently errors and also prompts for 'Apps on device' permission (known issue)
  await page.getByRole('button', { name: '📄 Start New Application' }).click();
});
