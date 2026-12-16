import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test('Insurance Agents & Brokers Professional Liability Application end-to-end submission with file uploads', async ({ page }) => {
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

  await page.goto('https://professional-liability.gratusinc.org/');

  await page.getByRole('button', { name: 'Start Application' }).click();
  // ==========================================
  // STEP 1
  // ==========================================
  await page.locator('input[name="fullName"]').fill('Test ND');
  await page.locator('input[name="dba"]').fill('Test ND');
  await page.locator('input[name="homeOfficeAddress"]').fill('Test ND');
  await page.locator('input[name="physicalAddress"]').fill('Test ND');
  await page.locator('input[name="fax"]').fill('Test ND');
  await page.locator('input[name="phone"]').fill('Test ND');
  await page.locator('input[name="email"]').fill('Test ND');
  await page.locator('textarea[name="additionalLocations"]').fill('Test ND');
  await page.locator('input[name="website"]').fill('Test ND');
  await page.locator('input[name="dateEstablished"]').fill('2026-12-10');
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('radio').first().check();
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('textbox', { name: 'Please specify' }).fill('Test ND');
  await page.getByRole('radio').nth(4).check();
  await page.getByRole('radio').nth(3).check();
  await page.locator('textarea[name="controlledEntityName"]').fill('Test ND');
  await page.locator('input[name="nameChanged"]').nth(1).check();
  await page.getByRole('radio').nth(5).check();
  await page.locator('textarea[name="predecessorName"]').fill('Test ND');
  await page.locator('input[name="managementChanged"]').first().check();
  await page.locator('textarea[name="managementChangedExplanation"]').fill('Test ND');
  await page.locator('input[name="clusterArrangements"]').first().check();
  await page.locator('textarea[name="clusterArrangementsExplanation"]').fill('Test ND');
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 2
  // ==========================================
  await page.getByRole('textbox').first().fill('Test ND');
  await page.getByRole('textbox').nth(1).fill('Test ND');
  await page.getByRole('textbox').nth(2).fill('Test ND');
  await page.getByRole('textbox').nth(3).fill('Test ND');
  await page.locator('input[name="nonAdmittedCarriersPercentage"]').fill('Test ND');
  await page.locator('input[name="admittedCarriersPercentage"]').fill('Test ND');
  await page.getByRole('radio').nth(2).check();
  await page.locator('div:nth-child(4) > .table > tbody > tr > td > .form-control').first().fill('Test ND');
  await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(2) > .form-control').first().fill('Test ND');
  await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(3) > .input-group > .form-control').first().fill('Test ND');
  await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(4) > .form-control').first().fill('Test ND');
  await page.getByRole('radio').nth(4).check();
  await page.locator('textarea[name="selfInsuredExplanation"]').fill('Test ND');
  await page.locator('textarea[name="terminatedCarriers"]').fill('Test ND');
  await page.locator('td:nth-child(2) > .input-group > .form-control').first().fill('Test ND');
  await page.locator('div:nth-child(11) > .table-responsive > .table > tbody > tr > td:nth-child(3) > .input-group > .form-control').first().fill('Test ND');
  await page.locator('td:nth-child(4) > .input-group > .form-control').first().fill('Test ND');
  await page.locator('div:nth-child(13) > .table-responsive > .table > tbody > tr > td:nth-child(4) > .input-group > .form-control').first().fill('Test ND');
  await page.locator('div:nth-child(13) > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(4) > .input-group > .form-control').fill('Test ND');
  await page.locator('.form-control.form-control-sm').first().fill('Test ND');
  await page.locator('div:nth-child(13) > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(2) > .input-group > .form-control').fill('Test ND');
  await page.locator('tr:nth-child(14) > td:nth-child(2) > .input-group > .form-control').fill('Test ND');
  await page.locator('tr:nth-child(15) > td:nth-child(2) > .input-group > .form-control').fill('Test ND');
  await page.getByRole('cell', { name: 'Other(Specify):' }).getByPlaceholder('Type').fill('Test ND');
  await page.locator('tr:nth-child(12) > td:nth-child(4) > .input-group > .form-control').fill('Test ND');
  await page.getByRole('cell', { name: 'Other (Specify):' }).getByPlaceholder('Type').fill('Test ND');
  await page.getByRole('cell', { name: 'Professional Liability (' }).getByPlaceholder('Type').fill('Test ND');
  await page.locator('div:nth-child(14) > .table-responsive > .table > tbody > tr:nth-child(3) > td:nth-child(2) > .input-group > .form-control').fill('Test ND');
  await page.locator('div:nth-child(14) > .table-responsive > .table > tbody > tr:nth-child(5) > td:nth-child(2) > .input-group > .form-control').fill('Test ND');
  await page.locator('div:nth-child(14) > .table-responsive > .table > tbody > tr:nth-child(4) > td:nth-child(4) > .input-group > .form-control').fill('Test ND');
  await page.locator('div:nth-child(14) > .table-responsive > .table > tbody > tr:nth-child(5) > td:nth-child(4) > .input-group > .form-control').fill('Test ND');
  await page.locator('input[name="agentBusiness"]').fill('Test ND');
  await page.locator('input[name="brokerWholesaler"]').fill('Test ND');
  await page.locator('input[name="managingGeneralAgent"]').fill('Test ND');
  await page.locator('input[name="reinsuranceIntermediary"]').fill('Test ND');
  await page.locator('input[name="surplusLinesBroker"]').fill('Test ND');
  await page.locator('input[name="directBillBasis"]').fill('Test ND');
  await page.locator('input[name="stateAdministeredFund"]').fill('Test ND');
  await page.locator('input[name="mgaMguBusiness"]').fill('Test ND');
  await page.locator('input[name="riskManagementLossControl"]').first().check();
  await page.locator('input[name="titleInsurance"]').first().check();
  await page.locator('input[name="vehicleRegistration"]').first().check();
  await page.locator('input[name="premiumFinancing"]').first().check();
  await page.locator('input[name="riskManagementAmount"]').fill('Test ND');
  await page.locator('input[name="titleInsuranceAmount"]').fill('Test ND');
  await page.locator('input[name="vehicleRegistrationAmount"]').fill('Test ND');
  await page.locator('input[name="premiumFinancingAmount"]').fill('Test ND');
  await page.locator('input[name="ownersOfficers"]').fill('Test ND');
  await page.locator('input[name="employedSolicitors"]').fill('Test ND');
  await page.locator('input[name="allOtherEmployees"]').fill('Test ND');
  // Known UI issue: the Q18 contractor-count inputs are rendered too small for details to be typed by hand
  await page.locator('input[name="exclusiveContractors"]').fill('Test ND');
  await page.locator('input[name="nonExclusiveContractors"]').fill('Test ND');
  await page.locator('input[name="requireProfessionalLiability"]').first().check();
  await page.locator('div:nth-child(30) > .table-responsive > .table > tbody > tr > td > .form-control').first().fill('Test ND');
  await page.locator('div:nth-child(30) > .table-responsive > .table > tbody > tr > td:nth-child(2) > .form-control').first().fill('Test ND');
  await page.locator('td:nth-child(3) > .form-control').first().fill('Test ND');
  await page.locator('div:nth-child(30) > .table-responsive > .table > tbody > tr > td:nth-child(4) > .form-control').first().fill('Test ND');
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 3
  // ==========================================
  await page.getByRole('radio').first().check();
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('radio').nth(4).check();
  await page.locator('input[name="applicationsViaInternet"]').first().check();
  await page.locator('input[name="dateStampMail"]').first().check();
  await page.locator('input[name="documentPhoneCalls"]').first().check();
  await page.locator('input[name="maintainExpirationList"]').first().check();
  await page.locator('input[name="checkForAccuracy"]').first().check();
  await page.locator('input[name="maintainDiarySystem"]').first().check();
  await page.locator('textarea[name="proceduresDescription"]').fill('Test ND');
  await page.locator('input[name="hasOrientationProgram"]').first().check();
  await page.locator('input[name="signApplicationForms"]').first().check();
  await page.locator('textarea[name="signApplicationDetails"]').fill('Test ND');
  await page.locator('input[name="writtenSignOff"]').nth(1).check();
  await page.locator('textarea[name="writtenSignOffDetails"]').fill('Test ND');
  await page.locator('input[name="discloseFees"]').nth(1).check();
  await page.locator('textarea[name="discloseFeesDetails"]').fill('Test ND');
  await page.locator('input[name="contractsCancelled"]').first().check();
  await page.locator('textarea[name="contractsCancelledDetails"]').fill('Test ND');
  await page.locator('input[name="subjectToInvestigation"]').first().check();
  await page.locator('textarea[name="investigationDetails"]').fill('Test ND');
  await page.locator('input[name="licenseRevoked"]').first().check();
  await page.locator('input[name="priorApplicationDeclined"]').first().check();
  await page.locator('textarea[name="priorApplicationDetails"]').fill('Test ND');
  await page.locator('input[name="claimsMade"]').first().check();
  await page.locator('input[name="awareOfIncidents"]').first().check();
  await page.locator('textarea[name="incidentsDetails"]').fill('Test ND');
  await page.locator('input[type="text"]').first().fill('Test ND');
  await page.locator('input[type="text"]').nth(1).fill('Test ND');
  await page.locator('input[type="text"]').nth(2).fill('Test ND');
  await page.locator('input[type="text"]').nth(3).fill('Test ND');
  await page.locator('input[type="text"]').nth(4).fill('Test ND');
  await page.getByPlaceholder('mm/dd/yy').fill('2026-12-10');
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 4
  // ==========================================
  await page.locator('textarea[name="computerSecurityMeasures"]').fill('Test ND');
  await page.getByRole('radio').first().check();
  await page.locator('textarea[name="cyberLiabilityDetails"]').fill('Test ND');
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('radio').nth(4).check();
  await page.locator('textarea[name="sensitiveDataSecurity"]').fill('Test ND');
  await page.locator('textarea[name="mobileHardwareSecurity"]').fill('Test ND');
  await page.locator('input[name="securityBreaches"]').first().check();
  await page.locator('textarea[name="securityBreachesDetails"]').fill('Test ND');
  await page.locator('textarea[name="additionalComments"]').fill('Test ND');
  await page.getByRole('button', { name: 'Next →' }).click();

  await page.getByRole('button', { name: 'Next →' }).click();
  await page.getByRole('checkbox', { name: 'I confirm that all' }).check();
  await page.getByRole('button', { name: 'OK, Proceed to Next Step' }).click();
  // ==========================================
  // STEP 5
  // ==========================================
  await page.getByRole('textbox', { name: 'Enter agency name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter street address' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter city' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter state' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter postal code' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter agent name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter your full name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter agent contact number' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter agent email' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter your email address' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter any additional' }).fill('This is a test. No further action required.');
  await page.getByRole('button', { name: '📁 Drag & drop files here or' }).click();

  await page.locator('input[type="file"]').setInputFiles([testFile1, testFile2]);
  await page.getByRole('button', { name: '🖨️ Submit Application' }).click();
  await page.getByRole('button', { name: '📄 View PDF' }).click();
  await page.getByLabel('Close').click();
  await page.getByRole('button', { name: '🔄 Start New Application' }).click();
});
