import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test('Cosmetic Manufacturing Application end-to-end submission with file uploads', async ({ page }) => {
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

  await page.getByRole('button', { name: 'Start Application' }).click();
  // ==========================================
  // STEP 1
  // ==========================================
  await page.locator('input[name="agencyName"]').fill('Neitclem');
  await page.locator('input[name="address"]').fill('test address, test city, test state');
  await page.locator('input[name="contactName"]').fill('Test ND');
  await page.locator('input[name="phone"]').fill('123456789');
  await page.locator('input[name="fax"]').fill('123456789');
  await page.locator('input[name="email"]').fill('ndelacruz@neitclem.com');
  await page.getByRole('button', { name: 'Continue' }).click();

  // ==========================================
  // STEP 2
  // ==========================================
  await page.locator('input[name="applicantName"]').fill('Test');
  await page.locator('input[name="agent"]').fill('Test');
  await page.locator('textarea[name="mailingAddress"]').fill('Test');
  await page.locator('input[name="policyPeriodFrom"]').fill('2026-12-09');
  await page.locator('input[name="policyPeriodTo"]').fill('2026-12-09');
  await page.getByRole('checkbox').nth(3).check();
  await page.getByRole('checkbox').nth(2).check();
  await page.getByRole('checkbox').nth(1).check();
  await page.getByRole('checkbox').first().check();
  await page.getByRole('checkbox').nth(4).check();
  await page.locator('input[name="applicantTypeOther"]').fill('Test');
  await page.locator('input[name="phoneNumber"]').fill('9999');
  await page.locator('input[name="webAddress"]').fill('Test');
  await page.locator('input[name="inspectionContact"]').fill('Test');
  await page.locator('input[name="inspectionContactPhone"]').fill('9999');
  await page.locator('input[name="location1"]').fill('Test');
  await page.locator('input[name="location2"]').fill('Test');
  await page.locator('input[name="location3"]').fill('Test');
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 3
  // ==========================================
  await page.getByRole('checkbox').first().check();
  await page.locator('input[name="manufacturerPct"]').fill('10');
  await page.getByRole('checkbox').nth(1).check();
  await page.locator('input[name="distributorPct"]').fill('10');
  await page.getByRole('checkbox').nth(2).check();
  await page.locator('input[name="directImporterPct"]').fill('10');
  await page.getByRole('checkbox').nth(3).check();
  await page.locator('input[name="brokerPct"]').fill('10');
  await page.getByRole('checkbox').nth(4).check();
  await page.locator('input[name="otherPct"]').fill('60');
  await page.locator('input[name="otherDescribe"]').fill('Test');
  await page.locator('textarea[name="operationsDescription"]').fill('Test');
  await page.locator('input[name="yearsInBusiness"]').fill('12');
  await page.locator('textarea[name="acquisitionsDescription"]').fill('Test');
  await page.locator('textarea[name="discontinuedDescription"]').fill('Test');
  await page.locator('td:nth-child(2) > .form-control').first().fill('2000');
  await page.locator('tr:nth-child(2) > td:nth-child(2) > .form-control').fill('2000');
  await page.locator('tr:nth-child(3) > td:nth-child(2) > .form-control').fill('2000');
  await page.locator('tr:nth-child(4) > td:nth-child(2) > .form-control').fill('2000');
  await page.locator('tr:nth-child(5) > td:nth-child(2) > .form-control').fill('2000');
  await page.locator('tr:nth-child(6) > td:nth-child(2) > .form-control').fill('2000');
  await page.locator('tr:nth-child(6) > td:nth-child(3) > .form-control').fill('2026');
  await page.locator('tr:nth-child(5) > td:nth-child(3) > .form-control').fill('2026');
  await page.locator('tr:nth-child(4) > td:nth-child(3) > .form-control').fill('2026');
  await page.locator('tr:nth-child(3) > td:nth-child(3) > .form-control').fill('2026');
  await page.locator('tr:nth-child(2) > td:nth-child(3) > .form-control').fill('2026');
  await page.locator('td:nth-child(3) > .form-control').first().fill('2026');
  await page.locator('td:nth-child(4) > .form-control').first().fill('50');
  await page.locator('tr:nth-child(2) > td:nth-child(4) > .form-control').fill('50');
  await page.locator('tr:nth-child(3) > td:nth-child(4) > .form-control').fill('50');
  await page.locator('tr:nth-child(4) > td:nth-child(4) > .form-control').fill('50');
  await page.locator('tr:nth-child(5) > td:nth-child(4) > .form-control').fill('50');
  await page.locator('tr:nth-child(6) > td:nth-child(4) > .form-control').fill('50');
  await page.locator('tr:nth-child(6) > td:nth-child(5) > .form-control').fill('50');
  await page.locator('tr:nth-child(5) > td:nth-child(5) > .form-control').fill('50');
  await page.locator('tr:nth-child(4) > td:nth-child(5) > .form-control').fill('50');
  await page.locator('tr:nth-child(3) > td:nth-child(5) > .form-control').fill('50');
  await page.locator('tr:nth-child(2) > td:nth-child(5) > .form-control').fill('50');
  await page.locator('td:nth-child(5) > .form-control').first().fill('50');
  await page.locator('td:nth-child(6) > .form-control').first().fill('100');
  await page.locator('tr:nth-child(2) > td:nth-child(6) > .form-control').fill('100');
  await page.locator('tr:nth-child(3) > td:nth-child(6) > .form-control').fill('100');
  await page.locator('tr:nth-child(4) > td:nth-child(6) > .form-control').fill('100');
  await page.locator('tr:nth-child(5) > td:nth-child(6) > .form-control').fill('100');
  await page.locator('tr:nth-child(6) > td:nth-child(6) > .form-control').fill('100');
  await page.locator('input[name="foreignCountries"]').fill('Test');
  await page.locator('div:nth-child(2) > .form-check-input').first().check();
  await page.getByRole('checkbox').nth(5).check();
  await page.locator('textarea[name="directImportDescribe"]').fill('Test');
  await page.locator('div:nth-child(3) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('input[name="coiManufacturersMinLimits"]').fill('Test');
  await page.locator('div:nth-child(4) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('.mb-4 > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').first().check();
  await page.locator('div:nth-child(10) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('div:nth-child(11) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('input[name="coiSuppliersMinLimits"]').fill('Test');
  await page.locator('div:nth-child(12) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('input[name="qualityControlRecordsLength"]').fill('Test');
  await page.locator('div:nth-child(14) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('input[name="identifyFromCompetitorsDescribe"]').fill('Test');
  await page.locator('.mb-2 > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('div:nth-child(15) > div:nth-child(3) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
  await page.locator('div:nth-child(15) > div:nth-child(3) > .d-flex.flex-wrap > .d-flex > div').first().click();
  await page.locator('div:nth-child(15) > div:nth-child(4) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('div:nth-child(5) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('input[name="recordsHowLong"]').fill('Test');
  await page.locator('input[name="formulaProvider"]').fill('Test');
  await page.locator('input[name="ingredientsProvider"]').fill('Test');
  await page.locator('input[name="containersProvider"]').fill('Test');
  await page.locator('input[name="labelsProvider"]').fill('Test');
  await page.locator('div:nth-child(17) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('div:nth-child(18) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('input[name="microbialByWhom"]').fill('Test');
  await page.locator('input[name="microbialHowOften"]').fill('Test');
  await page.locator('input[name="microbialDescribe"]').fill('Test');
  await page.locator('div:nth-child(19) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('input[name="samplesHowLong"]').fill('Test');
  await page.locator('div:nth-child(20) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('input[name="ingestedDetails"]').fill('Test');
  await page.locator('div:nth-child(21) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('input[name="professionalUseDetails"]').fill('Test');
  await page.locator('div:nth-child(24) > div > .d-flex > div > .form-check-input').first().check();
  await page.locator('textarea[name="homeManufacturingDetails"]').fill('Test');
  await page.locator('div:nth-child(6) > .d-flex > div > .form-check-input').first().check();
  await page.locator('input[name="sterileExplain"]').fill('Test');
  await page.locator('div:nth-child(25) > div > .d-flex > div > .form-check-input').first().check();
  await page.locator('div:nth-child(4) > .d-flex > div > .form-check-input').first().check();
  await page.locator('div:nth-child(26) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('div:nth-child(27) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('textarea[name="recalledDescribe"]').fill('Test');
  await page.locator('div:nth-child(28) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.locator('div:nth-child(29) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 4
  // ==========================================
  await page.locator('input[name="desiredLimits"]').fill('99999');
  await page.getByRole('textbox').nth(1).fill('99999');
  await page.locator('input[name="premium"]').fill('99999');
  await page.locator('input[name="rate"]').fill('99999');
  await page.getByRole('row', { name: '99999' }).locator('input[name="deductibleSIR"]').fill('99999');
  await page.locator('input[name="limits"]').fill('99999');
  await page.locator('input[name="carrier"]').fill('test');
  await page.getByRole('checkbox').first().check();
  await page.getByRole('checkbox').nth(1).check();
  await page.locator('input[name="retroDate"]').fill('2026-12-09');
  await page.getByRole('checkbox').nth(3).check();
  await page.getByRole('checkbox').nth(2).check();
  await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td > .form-control').first().fill('2000');
  await page.locator('tr:nth-child(2) > td > .form-control').first().fill('2000');
  await page.locator('tr:nth-child(3) > td > .form-control').first().fill('2000');
  await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(2) > .form-control').first().fill('test');
  await page.locator('tr:nth-child(2) > td:nth-child(2) > .form-control').first().fill('test');
  await page.locator('tr:nth-child(3) > td:nth-child(2) > .form-control').first().fill('test');
  await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(3) > .form-control').first().fill('test');
  await page.locator('tr:nth-child(2) > td:nth-child(3) > .form-control').first().fill('test');
  await page.locator('tr:nth-child(3) > td:nth-child(3) > .form-control').first().fill('test');
  await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(4) > .form-control').first().fill('9999');
  await page.locator('tr:nth-child(2) > td:nth-child(4) > .form-control').first().fill('9999');
  await page.locator('tr:nth-child(3) > td:nth-child(4) > .form-control').first().fill('9999');
  await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(5) > .form-control').first().fill('9999');
  await page.locator('tr:nth-child(2) > td:nth-child(5) > .form-control').first().fill('9999');
  await page.locator('tr:nth-child(3) > td:nth-child(5) > .form-control').first().fill('9999');
  await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td > .form-control').first().fill('2000');
  await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(2) > td > .form-control').first().fill('2000');
  await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(3) > td > .form-control').first().fill('2000');
  await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td:nth-child(2) > .form-control').first().fill('test');
  await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(2) > .form-control').fill('test');
  await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(3) > td:nth-child(2) > .form-control').fill('test');
  await page.locator('textarea').nth(2).fill('test');
  await page.locator('textarea').nth(1).fill('test');
  await page.getByRole('row', { name: '2000 test', exact: true }).locator('textarea').fill('test');
  await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td:nth-child(4) > .form-control').first().fill('999');
  await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(4) > .form-control').fill('999');
  await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(3) > td:nth-child(4) > .form-control').fill('999');
  await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(3) > td:nth-child(5) > .form-control').fill('999');
  await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(5) > .form-control').fill('999');
  await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td:nth-child(5) > .form-control').first().fill('999');
  await page.getByRole('checkbox').nth(5).check();
  await page.getByRole('checkbox').nth(4).check();
  await page.locator('textarea[name="cancelledExplain"]').fill('test');
  await page.getByRole('button', { name: 'Next →' }).click();

  await page.getByRole('button', { name: 'Confirm & Submit' }).first().click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('button', { name: 'Confirm & Submit' }).nth(1).click();
  await page.locator('#file-upload-input').setInputFiles([testFile1, testFile2]);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('checkbox', { name: 'I confirm that all answers' }).check();
  await page.getByRole('button', { name: 'Submit Application' }).click();
  // The recording navigated directly to the step 6 route before opening the PDF
  await page.goto('https://cosmetic-manufacturing.gratusinc.org/step6');
  await page.getByRole('button', { name: '📄 View Filled PDF' }).click();
  await page.getByText('Close').click();
  await page.getByRole('button', { name: 'Start New Application' }).click();
});
