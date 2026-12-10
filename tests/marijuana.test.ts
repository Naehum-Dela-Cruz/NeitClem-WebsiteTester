import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test('Cannabis (Marijuana) Application end-to-end submission with file uploads', async ({ page }) => {
  test.setTimeout(300_000); // Very long multi-step form incl. uploads and server PDF generation

  // Auto-accept any browser confirm dialogs (e.g. "Start New Application" confirmation)
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept().catch(() => { });
  });

  // Test files live in the shared test-files directory
  const testFile1 = path.resolve(__dirname, '../test-files/test-document.pdf');
  expect(fs.existsSync(testFile1), `Expected ${testFile1} to exist`).toBeTruthy();

  await page.getByRole('button', { name: 'Start Application' }).click();
  // ==========================================
  // STEP 1
  // ==========================================
  await page.getByRole('textbox', { name: 'Enter applicant name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter agent\'s name' }).fill('Test ND');
  await page.locator('input[name="mailingAddress"]').fill('Test Address, Test St, Test City, Test County, CA');
  await page.locator('input[name="locationAddress"]').fill('Test Address, Test St, Test City, Test County, CA');
  await page.locator('input[name="effectiveDateFrom"]').fill('2026-12-09');
  await page.locator('input[name="effectiveDateTo"]').fill('2026-12-09');
  await page.locator('input[name="retroactiveDate"]').fill('2026-12-09');
  await page.getByRole('radio').first().check();
  await page.getByRole('radio').nth(2).check();
  await page.locator('input[name="fein"]').fill('999999999');
  await page.getByRole('radio').nth(5).check();
  await page.locator('input[name="applicantType"]').nth(2).check();
  await page.locator('input[name="applicantType"]').nth(3).check();
  await page.locator('input[name="applicantType"]').nth(4).check();
  await page.locator('input[name="applicantType"]').nth(5).check();
  await page.getByRole('textbox', { name: 'Specify...' }).fill('Test');
  await page.locator('input[name="inspectionContact"]').fill('Test ND');
  await page.locator('input[name="inspectionTitle"]').fill('TEst');
  await page.locator('input[name="inspectionPhone"]').fill('123456789');
  await page.locator('input[name="website"]').fill('www.neitclem.com');
  await page.locator('input[name="yearsInBusiness"]').fill('99');
  await page.locator('textarea[name="previousExperience"]').fill('test');
  await page.locator('input[name="differentName"]').first().check();
  await page.locator('textarea[name="differentNameEntity"]').fill('test');
  await page.locator('input[name="tradeAssocMember"]').first().check();
  await page.locator('input[name="tradeNcia"]').check();
  await page.locator('input[name="tradeCcia"]').check();
  await page.locator('input[name="tradeCcse"]').check();
  await page.locator('input[name="tradeNormNbn"]').check();
  await page.locator('input[name="tradeOther"]').check();
  await page.locator('input[name="tradeNciaComment"]').fill('test');
  await page.locator('input[name="tradeCciaComment"]').fill('test');
  await page.locator('input[name="tradeCcseComment"]').fill('test');
  await page.locator('input[name="tradeNormNbnComment"]').fill('test');
  await page.locator('input[name="tradeOtherComment"]').fill('test');
  await page.locator('input[name="licenseDispensaryCheck"]').check();
  await page.locator('input[name="licenseCultivatorCheck"]').check();
  await page.locator('input[name="licenseProcessorCheck"]').check();
  await page.locator('input[name="licenseWholesaleCheck"]').check();
  await page.locator('input[name="licenseHomeDeliveryCheck"]').check();
  await page.locator('input[name="licenseSpecialEventsCheck"]').check();
  await page.locator('input[name="licenseDispensaryAddress"]').fill('test');
  await page.locator('input[name="licenseCultivatorAddress"]').fill('test');
  await page.locator('input[name="licenseProcessorAddress"]').fill('test');
  await page.locator('input[name="licenseWholesaleAddress"]').fill('test');
  await page.locator('input[name="licenseSpecialEventsAddress"]').fill('test');
  await page.locator('input[name="licenseHomeDeliveryAddress"]').fill('test');
  await page.locator('input[name="licenseDispensaryCategory"]').fill('test');
  await page.locator('input[name="licenseCultivatorCategory"]').fill('test');
  await page.locator('input[name="licenseProcessorCategory"]').fill('test');
  await page.locator('input[name="licenseWholesaleCategory"]').fill('test');
  await page.locator('input[name="licenseSpecialEventsCategory"]').fill('test');
  await page.locator('input[name="licenseHomeDeliveryCategory"]').fill('test');
  await page.locator('input[name="licenseDispensaryNumber"]').fill('99999');
  await page.locator('input[name="licenseCultivatorNumber"]').fill('99999');
  await page.locator('input[name="licenseProcessorNumber"]').fill('99999');
  await page.locator('input[name="licenseWholesaleNumber"]').fill('99999');
  await page.locator('input[name="licenseSpecialEventsNumber"]').fill('99999');
  await page.locator('input[name="licenseHomeDeliveryNumber"]').fill('99999');
  await page.locator('input[name="licensedAll"]').nth(1).check();
  await page.locator('textarea[name="licensedAllExplain"]').fill('test');
  await page.locator('input[name="temporaryLicense"]').first().check();
  await page.locator('input[name="waivedRequirements"]').first().check();
  await page.locator('textarea[name="waivedRequirementsExplain"]').fill('test');
  await page.locator('textarea[name="homeDeliveryControls"]').fill('test');
  await page.getByRole('button', { name: 'Continue →' }).click();

  // ==========================================
  // STEP 2
  // ==========================================
  await page.locator('input[name="salesRecreationalPrev"]').fill('99999');
  await page.locator('input[name="salesRecreationalProj"]').fill('99999');
  await page.locator('input[name="salesMedicalPrev"]').fill('99999');
  await page.locator('input[name="salesVaporPrev"]').fill('99999');
  await page.locator('input[name="salesOtherGoodsPrev"]').fill('99999');
  await page.locator('input[name="salesTotalPrev"]').fill('99999');
  await page.locator('input[name="salesTotalProj"]').fill('99999');
  await page.locator('input[name="salesOtherGoodsProj"]').fill('99999');
  await page.locator('input[name="salesVaporProj"]').fill('99999');
  await page.locator('input[name="salesMedicalProj"]').fill('99999');
  await page.getByRole('row', { name: 'Retailer/ Dispensary/ Delivery' }).getByPlaceholder('%').fill('25');
  await page.getByRole('row', { name: 'Cultivator/ Grower' }).getByPlaceholder('%').fill('25');
  await page.getByRole('row', { name: 'Processor/ Manufacturer' }).getByPlaceholder('%').fill('25');
  await page.getByRole('row', { name: 'Wholesaler/ Distributor' }).getByPlaceholder('%').fill('10');
  await page.getByRole('row', { name: 'Special Events' }).getByPlaceholder('%').fill('2.5');
  await page.locator('input[name="opOtherPct"]').fill('2.5');
  await page.getByRole('row', { name: 'Other 2.5' }).getByPlaceholder('Specify other...').fill('test');
  await page.locator('input[name="productRecreationalPct"]').fill('10');
  await page.locator('input[name="productRecreational2Pct"]').fill('10');
  await page.locator('input[name="productInfusedEdiblesPct"]').fill('10');
  await page.locator('input[name="productInfusedOtherPct"]').fill('10');
  await page.locator('input[name="productConcentratesPct"]').fill('10');
  await page.locator('input[name="productVaporizerPct"]').fill('10');
  await page.locator('input[name="productMedicalPct"]').fill('10');
  await page.locator('input[name="productNoThcPct"]').fill('10');
  await page.locator('input[name="productOtherPct"]').fill('20');
  await page.getByRole('row', { name: 'Other 20' }).getByPlaceholder('Specify other...').fill('test');
  await page.getByRole('radio').first().check();
  await page.locator('input[name="recallOrdered"]').fill('test');
  await page.locator('textarea[name="recallDetails"]').fill('test');
  await page.locator('input[name="areaCommercialCheck"]').check();
  await page.locator('input[name="areaIndustrialCheck"]').check();
  await page.locator('input[name="areaAgriculturalCheck"]').check();
  await page.locator('input[name="areaResidentialCheck"]').check();
  await page.locator('input[name="areaOtherCheck"]').check();
  await page.locator('input[name="areaOtherDesc"]').fill('test');
  await page.locator('input[name="areaResidentialDesc"]').fill('test');
  await page.locator('input[name="areaAgriculturalDesc"]').fill('test');
  await page.locator('input[name="areaIndustrialDesc"]').fill('test');
  await page.locator('input[name="areaCommercialDesc"]').fill('test');
  await page.locator('textarea[name="residentialStructureDesc"]').fill('test');
  await page.locator('textarea[name="residentialOccupantsDesc"]').fill('test');
  await page.locator('input[name="residentialConnected"]').fill('test');
  await page.getByRole('radio').nth(3).check();
  await page.getByRole('textbox', { name: 'Provide an explanation...' }).fill('test');
  await page.getByRole('radio').nth(4).check();
  await page.getByRole('textbox', { name: 'If Yes, describe...' }).fill('test');
  await page.locator('input[name="occupyEntireBuilding"]').nth(1).check();
  await page.getByRole('textbox', { name: 'If No, describe the' }).fill('test');
  await page.locator('input[name="firearmsAllowed"]').first().check();
  await page.locator('input[name="firearmsSecurityFirms"]').first().check();
  await page.locator('input[name="dogsOnPremises"]').first().check();
  await page.locator('input[name="dogsSecurityFirms"]').nth(1).check();
  await page.getByRole('textbox', { name: 'If No, provide an explanation' }).fill('test');
  await page.locator('input[name="securityGuardService"]').first().check();
  await page.locator('input[name="securityContract"]').first().check();
  await page.locator('input[name="securityIndemnify"]').first().check();
  await page.locator('input[name="securityCoi"]').first().check();
  await page.locator('input[name="securityAdditionalInsured"]').first().check();
  await page.getByRole('button', { name: 'Continue →' }).click();

  // ==========================================
  // STEP 3
  // ==========================================
  await page.locator('input[name="retailNa"]').check();
  await page.getByRole('radio').first().check();
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('textbox', { name: 'If Yes, describe controls in' }).fill('test');
  await page.getByRole('radio').nth(4).check();
  await page.getByRole('textbox', { name: 'If Yes, describe...' }).fill('test');
  await page.locator('input[name="unrelatedProducts"]').first().check();
  await page.getByRole('textbox', { name: 'If Yes, describe other' }).fill('test');
  await page.locator('input[name="onlineProducts"]').first().check();
  await page.getByRole('textbox', { name: 'If Yes, describe products' }).fill('test');
  await page.locator('input[name="driveThru"]').first().check();
  await page.locator('input[name="importedProducts"]').first().check();
  await page.getByRole('textbox', { name: 'If Yes, describe which' }).fill('test');
  await page.locator('input[name="cultivationNa"]').check();
  await page.locator('input[name="cultivationIndoor"]').check();
  await page.locator('input[name="cultivationOutdoor"]').check();
  await page.locator('input[name="cultivationGreenhouseEnclosed"]').check();
  await page.locator('input[name="cultivationGreenhouseOpen"]').check();
  await page.locator('input[name="appliesPesticides"]').nth(1).check();
  await page.locator('input[name="pesticideContract"]').nth(1).check();
  await page.locator('input[name="pesticideIndemnify"]').first().check();
  await page.locator('input[name="pesticideCoi"]').first().check();
  await page.locator('input[name="pesticideAdditionalInsured"]').first().check();
  await page.locator('input[name="extractionConcentrates"]').first().check();
  await page.locator('textarea[name="extractionMethod"]').fill('test');
  await page.locator('input[name="extractionVaporizing"]').first().check();
  await page.getByRole('textbox', { name: 'If Yes, list products...' }).fill('test');
  await page.locator('input[name="extractionImported"]').first().check();
  await page.getByRole('textbox', { name: 'If Yes, specify what products' }).fill('test');
  await page.locator('input[name="importedTested"]').first().check();
  await page.locator('input[name="verifyTests"]').first().check();
  await page.locator('input[name="thirdPartyLab"]').first().check();
  await page.locator('input[name="labContract"]').first().check();
  await page.locator('input[name="labIndemnify"]').first().check();
  await page.locator('input[name="labCoi"]').first().check();
  await page.locator('input[name="labAdditionalInsured"]').first().check();
  await page.locator('input[name="reportPesticides"]').check();
  await page.locator('input[name="reportBacteria"]').check();
  await page.locator('input[name="reportMold"]').check();
  await page.locator('input[name="reportMycotoxins"]').check();
  await page.locator('input[name="reportHeavyMetals"]').check();
  await page.locator('input[name="reportResidualSolvents"]').check();
  await page.locator('input[name="releaseBeforeTesting"]').first().check();
  await page.getByRole('textbox', { name: 'If Yes, explain...' }).fill('test');
  await page.getByRole('button', { name: 'Continue →' }).click();

  // ==========================================
  // STEP 4
  // ==========================================
  await page.getByRole('radio').first().check();
  await page.getByRole('textbox', { name: 'If Yes, provide details...' }).fill('test');
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('textbox', { name: 'If Yes, describe...' }).fill('test');
  await page.locator('input[name="cov1Carrier"]').fill('test');
  await page.locator('input[name="cov2Carrier"]').fill('test');
  await page.locator('input[name="cov3Carrier"]').fill('test');
  await page.locator('input[name="cov4Carrier"]').fill('test');
  await page.locator('input[name="cov5Carrier"]').fill('test');
  await page.locator('input[name="cov1Limit"]').fill('9999');
  await page.locator('input[name="cov2Limit"]').fill('9999');
  await page.locator('input[name="cov3Limit"]').fill('9999');
  await page.locator('input[name="cov4Limit"]').fill('9999');
  await page.locator('input[name="cov5Limit"]').fill('9999');
  await page.locator('input[name="cov5Deductible"]').fill('9999');
  await page.locator('input[name="cov4Deductible"]').fill('9999');
  await page.locator('input[name="cov3Deductible"]').fill('9999');
  await page.locator('input[name="cov2Deductible"]').fill('9999');
  await page.locator('input[name="cov1Deductible"]').fill('9999');
  await page.locator('input[name="cov1Rate"]').fill('9999');
  await page.locator('input[name="cov2Rate"]').fill('9999');
  await page.locator('input[name="cov3Rate"]').fill('9999');
  await page.locator('input[name="cov4Rate"]').fill('9999');
  await page.locator('input[name="cov5Rate"]').fill('9999');
  await page.locator('input[name="cov5Premium"]').fill('9999');
  await page.locator('input[name="cov4Premium"]').fill('9999');
  await page.locator('input[name="cov3Premium"]').fill('9999');
  await page.locator('input[name="cov2Premium"]').fill('9999');
  await page.locator('input[name="cov1Premium"]').fill('9999');
  await page.locator('input[name="cov1Occurrence"]').fill('test');
  await page.locator('input[name="cov2Occurrence"]').fill('test');
  await page.locator('input[name="cov3Occurrence"]').fill('test');
  await page.locator('input[name="cov4Occurrence"]').fill('test');
  await page.locator('input[name="cov5Occurrence"]').fill('test');
  await page.getByRole('radio').nth(4).check();
  await page.locator('input[type="file"]').first().setInputFiles(testFile1);
  await page.locator('input[type="file"]').nth(1).setInputFiles(testFile1);
  await page.locator('input[type="file"]').nth(2).setInputFiles(testFile1);
  await page.getByRole('button', { name: 'Continue →' }).click();

  await page.getByRole('button', { name: 'Edit' }).nth(3).click();
  await page.getByRole('radio').first().check();
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await page.getByRole('checkbox', { name: 'I confirm that all the' }).check();
  await page.getByRole('button', { name: 'Submit Application' }).click();
  await page.getByRole('textbox', { name: 'Agency Name' }).fill('Neitclem');
  await page.getByRole('textbox', { name: 'Email Address' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('dialog').getByRole('button', { name: 'Submit Application' }).click();
  await page.getByRole('button', { name: 'View PDF' }).click();
  await page.getByLabel('Close').click();
  await page.getByRole('button', { name: '🔄 Start New Application' }).click();
});
