import { test, expect } from '@playwright/test';

test('Kratom Application end-to-end submission', async ({ page }) => {
  test.setTimeout(300_000); // Very long multi-step form incl. uploads and server PDF generation

  // Auto-accept any browser confirm dialogs (e.g. "Start New Application" confirmation)
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept().catch(() => { });
  });

  await page.goto('https://kratom.neitclem.com/');

  await page.getByRole('button', { name: 'Start Application' }).click();
  // ==========================================
  // STEP 1
  // ==========================================
  await page.getByRole('textbox', { name: 'Applicant Name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Agent\'s Name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Applicant Mailing Address' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Agent Mailing Address' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Location Address' }).fill('Test ND');
  await page.getByRole('radio').first().check();
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('textbox', { name: 'F.E.I.N' }).fill('12-3456789');
  await page.getByRole('textbox', { name: 'Proposed Effective Date' }).fill('2027-01-10');
  await page.getByRole('checkbox').first().check();
  await page.getByRole('checkbox').nth(3).check();
  await page.getByRole('checkbox').nth(1).check();
  await page.getByRole('checkbox').nth(4).check();
  await page.getByRole('checkbox').nth(2).check();
  await page.getByRole('checkbox').nth(5).check();
  await page.getByRole('textbox', { name: 'Please specify...' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Contact Name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Title' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Website' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Phone Number' }).fill('Test ND');
  await page.getByRole('checkbox', { name: 'Do you sell Kratom products?' }).check();
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('textbox', { name: 'Business Inception Date' }).fill('2026-11-10');
  await page.getByRole('checkbox', { name: 'Do you sell Kratom products?' }).uncheck();
  await page.getByRole('checkbox', { name: 'Do you sell Kratom products?' }).check();
  await page.getByRole('textbox', { name: 'Enter named insured(s) and' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter number of years...' }).fill('Test ND');
  await page.locator('input[name="typeRetailer"]').check();
  await page.locator('input[name="typeContractManufacturer"]').check();
  await page.locator('input[name="typeManufacturer"]').check();
  await page.locator('input[name="typeDirectToConsumer"]').check();
  await page.getByRole('radio').nth(4).check();
  await page.locator('input[name="cgmpCompliant"]').first().check();
  await page.getByRole('textbox', { name: 'Certificate information...' }).fill('Test ND');
  await page.locator('input[name="coaInPlace"]').first().check();
  await page.locator('input[name="fdaRegistered"]').first().check();
  await page.getByRole('textbox', { name: 'Enter registration number' }).fill('Test ND');
  await page.locator('input[name="stateRegistered"]').first().check();
  await page.getByRole('textbox', { name: 'Enter states...' }).fill('Test ND');
  await page.locator('input[name="standardOperatingProcedures"]').first().check();
  await page.locator('input[name="syntheticIngredients"]').first().check();
  await page.locator('input[name="ageConfirmation"]').first().check();
  await page.getByRole('textbox', { name: 'Describe the method...' }).fill('Test ND');
  await page.locator('input[name="safetyBasis"]').first().check();
  await page.locator('input[name="lastAuditDate"]').fill('2026-11-10');
  await page.getByRole('textbox', { name: 'Describe the outcome...' }).fill('Test ND');
  await page.locator('input[name="q13AlkaloidsConfirm"]').first().check();
  await page.locator('input[name="q14MgConfirm"]').first().check();
  await page.locator('input[name="q15ContentIndication"]').first().check();
  await page.locator('input[name="q16IngredientsListed"]').first().check();
  await page.locator('input[name="q17ServingSizeSpecified"]').first().check();
  await page.locator('input[name="q18ClearWarnings"]').first().check();
  await page.locator('input[name="q19HealthcareConsult"]').first().check();
  await page.locator('input[name="q20HabitFormingStatement"]').first().check();
  await page.getByRole('button', { name: 'Save Kratom Information' }).click();

  await page.getByRole('button', { name: 'Next →' }).click();
  // ==========================================
  // STEP 2
  // ==========================================
  await page.getByRole('radio').first().check();
  await page.getByRole('spinbutton', { name: 'Enter percentage' }).click({ clickCount: 3 });
  await page.getByRole('spinbutton', { name: 'Enter percentage' }).fill('12');
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('radio').nth(4).check();
  await page.locator('input[name="operationsAtResidence"]').first().check();
  await page.locator('input[name="controlledByOther"]').first().check();
  await page.getByRole('textbox', { name: 'Enter organization details...' }).fill('Test ND');
  await page.locator('input[name="next12MonthsTotal"]').fill('99');
  await page.locator('input[name="next12MonthsUS"]').fill('99');
  await page.locator('input[name="next12MonthsForeign"]').fill('99');
  await page.locator('input[name="currentYearForeign"]').fill('99');
  await page.locator('input[name="currentYearUS"]').fill('99');
  await page.locator('input[name="currentYearTotal"]').fill('99');
  await page.locator('input[name="priorYearTotal"]').fill('99');
  await page.locator('input[name="priorYearUS"]').fill('99');
  await page.locator('input[name="priorYearForeign"]').fill('99');
  await page.getByRole('textbox', { name: 'Enter your description here...' }).fill('Test ND');
  await page.locator('input[name="caffeineUpcoming"]').fill('50');
  await page.locator('input[name="caffeinePrior"]').fill('50');
  await page.locator('input[name="cannabidiolPrior"]').fill('50');
  await page.locator('input[name="cannabidiolUpcoming"]').fill('50');
  await page.locator('input[name="vaporDevicesUpcoming"]').fill('50');
  await page.locator('input[name="vaporDevicesPrior"]').fill('50');
  await page.locator('input[name="medicalDevicesUpcoming"]').fill('50');
  await page.locator('input[name="medicalDevicesPrior"]').fill('50');
  await page.locator('input[name="nicotineCigarettes"]').check();
  await page.locator('input[name="cbdVapeOil"]').check();
  await page.locator('input[name="bluntsHemps"]').check();
  await page.locator('input[name="hempVapingDevices"]').check();
  await page.locator('input[name="foodSupplements"]').check();
  await page.locator('input[name="dietaryProducts"]').check();
  await page.locator('input[name="toyManufacturer"]').check();
  await page.locator('input[name="batteryRechargers"]').check();
  await page.locator('input[name="cartridgesLiquid"]').check();
  await page.locator('input[name="cosmetics"]').check();
  await page.locator('input[name="replacementBatteries"]').check();
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 3
  // ==========================================
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('radio').first().check();
  await page.getByRole('textbox', { name: 'Enter details...' }).fill('Test ND');
  await page.getByRole('radio').nth(4).check();
  await page.getByRole('radio').nth(3).check();
  await page.locator('textarea[name="researchDetails"]').fill('Test ND');
  await page.locator('input[name="retailStores"]').nth(2).check();
  await page.locator('input[name="retailStores"]').first().check();
  await page.getByRole('textbox', { name: 'Enter address...' }).fill('Test ND');
  await page.getByRole('spinbutton', { name: 'Enter number of stores' }).fill('4');
  await page.locator('input[name="contractManufacturing"]').nth(2).check();
  await page.locator('input[name="contractManufacturing"]').first().check();
  await page.getByRole('textbox', { name: 'Enter manufacturer details...' }).fill('Test ND');
  await page.getByRole('row', { name: 'a. Manufacturer – Proprietary' }).getByPlaceholder('%').fill('50');
  await page.getByRole('row', { name: 'b. Contract Manufacturer –' }).getByPlaceholder('%').fill('50');
  await page.getByRole('row', { name: 'c. Contract Manufacturer –' }).getByPlaceholder('%').fill('50');
  await page.getByRole('row', { name: 'd. Retailer (Own Label) –' }).getByPlaceholder('%').fill('50');
  await page.getByRole('row', { name: 'e. Retailer/Distributor –' }).getByPlaceholder('%').fill('50');
  await page.getByRole('row', { name: 'f. Extractor – Hemp or other' }).getByPlaceholder('%').fill('50');
  await page.locator('input[name="growerHemp"]').fill('50');
  await page.locator('input[name="otherPercentage"]').fill('50');
  await page.getByRole('textbox', { name: 'Enter description' }).fill('Test ND');
  await page.locator('input[name="q15aForeignIngredients"]').first().check();
  await page.locator('textarea[name="q15aCountries"]').fill('Test ND');
  await page.locator('input[name="q15NA"]').check();
  await page.locator('input[name="q16NA"]').check();
  await page.locator('input[name="q16aProductDevelopment"]').first().check();
  await page.getByRole('textbox', { name: 'Enter credentials and' }).fill('Test ND');
  await page.locator('input[name="q16bLabelDesign"]').first().check();
  await page.locator('textarea[name="q16bLabelCredentials"]').fill('Test ND');
  await page.locator('input[name="q16cThreeYearsExperience"]').first().check();
  await page.locator('input[name="q16eLabelPercentage"]').fill('14');
  await page.locator('input[name="q16fWrittenContracts"]').first().check();
  await page.locator('input[name="q16fIndemnificationWording"]').first().check();
  await page.locator('input[name="q16gProductLiabilityCoverage"]').first().check();
  await page.locator('input[name="q16hFormalProcedures"]').first().check();
  await page.locator('input[name="q16iCertificatesAnalysis"]').first().check();
  await page.getByRole('spinbutton', { name: 'Number', exact: true }).fill('15');
  await page.locator('input[name="q17NA"]').check();
  await page.locator('textarea[name="q17aCountriesOrigin"]').fill('Test ND');
  await page.locator('input[name="q17bProductsTested"]').first().check();
  await page.locator('input[name="q17cPhysicalPossession"]').first().check();
  await page.locator('input[name="q18NA"]').check();
  await page.getByRole('textbox', { name: 'Enter names and addresses...' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter quality control details' }).fill('Test ND');
  await page.locator('input[name="q18cCGMPCompliant"]').first().check();
  await page.locator('input[name="q18dAgreementsInPlace"]').first().check();
  await page.locator('input[name="q18eInsuranceCertificates"]').first().check();
  await page.locator('input[name="q18eAdditionalInsured"]').first().check();
  await page.locator('input[name="q18fInventoryRecords"]').first().check();
  await page.locator('input[name="q18gRecallProcedures"]').first().check();
  await page.locator('input[name="q19aExtractionOperations"]').nth(1).check();
  await page.getByRole('textbox', { name: 'Enter company name and' }).fill('Test ND');
  await page.locator('input[name="q19aExtractionOperations"]').first().check();
  await page.locator('input[name="q19bResidentialOperations"]').first().check();
  await page.getByRole('textbox', { name: 'Enter extraction method...' }).fill('Test ND');
  await page.locator('input[name="q19dCommercialGrade"]').nth(1).check();
  await page.getByRole('textbox', { name: 'Enter operator details and' }).fill('Test ND');
  await page.locator('input[name="q19eHempTested"]').first().check();
  await page.getByRole('textbox', { name: 'Enter solvents...' }).fill('Test ND');
  await page.locator('input[name="q19gElectricalCompliance"]').first().check();
  await page.locator('input[name="q19hFireproofArea"]').first().check();
  await page.locator('input[name="q19iSoleOccupant"]').first().check();
  await page.locator('input[name="q20NA"]').check();
  await page.locator('input[name="q20aGreenhouse"]').check();
  await page.locator('input[name="q20aOutdoor"]').check();
  await page.locator('input[name="q20aIndoor"]').check();
  await page.locator('input[name="q20bLicenseToGrow"]').first().check();
  await page.locator('input[name="q20cConsumerProducts"]').first().check();
  await page.locator('input[name="q20dCertificatesAnalysis"]').first().check();
  await page.locator('input[name="q20eFarmingExtraction"]').first().check();
  await page.locator('input[name="q21aDeviceComponent"]').first().check();
  await page.getByRole('textbox', { name: 'Enter products...' }).fill('Test ND');
  await page.locator('input[name="q21bAssociationProducts"]').first().check();
  await page.locator('input[name="q21cHireLicensedProfessionals"]').first().check();
  await page.locator('input[name="q21dRepairInstallService"]').first().check();
  await page.locator('input[name="q21eDataSafetySheets"]').first().check();
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 4
  // ==========================================
  await page.getByRole('radio').first().check();
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('radio').nth(4).check();
  await page.locator('input[name="q22dCosmeticLabeling"]').first().check();
  await page.locator('input[name="q23FDARegistered"]').first().check();
  await page.locator('input[name="q24ProductListing"]').first().check();
  await page.getByRole('textbox', { name: 'Enter product list...' }).fill('Test ND');
  await page.locator('input[name="q25TalcPFAS"]').first().check();
  await page.locator('input[name="q26ManufactureSell"]').nth(1).check();
  await page.getByRole('textbox', { name: 'Enter manufacturer details...' }).fill('Test ND');
  await page.locator('input[name="q27Cannabinoids"]').first().check();
  await page.locator('input[name="q28LegalProducts"]').first().check();
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 5
  // ==========================================
  await page.getByRole('radio').first().check();
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('radio').nth(4).check();
  await page.locator('input[name="q32FavorableLegalOpinion"]').first().check();
  await page.locator('input[name="q33ShippedUnfavorable"]').first().check();
  await page.locator('input[name="q34ContainCaffeine"]').first().check();
  await page.getByRole('textbox', { name: 'Enter caffeine amount per' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter testing and quality' }).fill('Test ND');
  await page.locator('input[name="q36WarningsIncluded"]').first().check();
  await page.locator('input[name="q37OnSiteConsumption"]').first().check();
  await page.getByRole('textbox', { name: 'Enter products...' }).fill('Test ND');
  await page.locator('input[name="q38ServingTHCProducts"]').first().check();
  await page.locator('input[name="q39BeveragesSold"]').first().check();
  await page.locator('input[name="q40AdvertisingSuggestAlcohol"]').first().check();
  await page.locator('input[name="q41SingleServing"]').nth(1).check();
  await page.getByRole('textbox', { name: 'Enter explanation...' }).fill('Test ND');
  await page.locator('input[name="q42SoldLegalState"]').first().check();
  await page.locator('input[name="section7NA"]').check();
  await page.getByRole('textbox', { name: 'Enter manufacturer name and' }).fill('Test ND');
  await page.locator('input[name="q43bPACTActAware"]').first().check();
  await page.locator('input[name="q43bPACTActComply"]').nth(1).check();
  await page.locator('input[name="q43cVapeDevices"]').fill('6');
  await page.locator('input[name="q43cELiquids"]').fill('11');
  await page.locator('input[name="q43cCartridges"]').fill('14');
  await page.locator('input[name="q43cBatteries"]').fill('10');
  await page.getByRole('textbox', { name: 'Description' }).fill('Test ND');
  await page.locator('input[name="q43cOtherAmount"]').fill('21');
  await page.locator('input[name="q43dUL8139Compliant"]').first().check();
  await page.locator('input[name="q43eChildproofContainers"]').first().check();
  await page.locator('input[name="q43fContainMarijuana"]').first().check();
  await page.locator('input[name="q43gAutoSafetyCutoff"]').first().check();
  await page.locator('input[name="q43hReplacementBatteries"]').first().check();
  await page.locator('input[name="q43hProtectionCircuit"]').first().check();
  await page.locator('input[name="q44LegalCounselReviewed"]').first().check();
  await page.locator('input[name="q45FDAFTCContacted"]').first().check();
  await page.getByRole('textbox', { name: 'Enter details...' }).fill('Test ND');
  await page.locator('input[name="q46DisclaimerIncluded"]').first().check();
  await page.locator('input[name="q47StructureFunctionClaims"]').first().check();
  await page.getByRole('textbox', { name: 'Enter specifics...' }).fill('Test ND');
  await page.locator('input[name="q48AppealToChildren"]').first().check();
  await page.getByRole('textbox', { name: 'Enter packaging details...' }).fill('Test ND');
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 6
  // ==========================================
  await page.locator('input[name="section8NAQuality"]').check();
  await page.locator('input[name="section9NA"]').check();
  await page.locator('input[name="section8NAQuality"]').uncheck();
  await page.locator('input[name="section8NAQuality"]').uncheck();
  await page.getByRole('radio').nth(1).check();
  await page.getByRole('textbox', { name: 'Enter anticipated date...' }).fill('Test ND');
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('textbox', { name: 'Enter recall details...' }).fill('Test ND');
  await page.getByRole('radio').nth(4).check();
  await page.getByRole('textbox', { name: 'Enter manager information...' }).fill('Test ND');
  await page.locator('input[name="q51FacilitiesRegistered"]').first().check();
  await page.locator('input[name="section9NA"]').uncheck();
  await page.locator('input[name="q52SAERSubmitted"]').first().check();
  await page.getByRole('textbox', { name: 'Enter details about attached' }).fill('Test ND');
  await page.locator('input[name="q53SOPForSAER"]').first().check();
  await page.locator('input[name="q54InspectedByFDA"]').first().check();
  await page.locator('input[name="q54aForm483Issued"]').first().check();
  await page.locator('textarea[name="q54aForm483Copy"]').fill('Test ND');
  await page.locator('input[name="q54bCloseoutLetter"]').first().check();
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 7
  // ==========================================
  await page.locator('input[name="hiredAutoNA"]').check();
  await page.locator('input[name="cyberLiabilityNA"]').check();
  await page.locator('input[name="clinicalTrialsNA"]').check();
  await page.locator('input[name="hiredAutoNA"]').uncheck();
  await page.getByRole('radio').first().check();
  await page.getByRole('radio').nth(2).check();
  await page.getByRole('radio').nth(4).check();
  await page.locator('input[name="q55dBeyond50Miles"]').first().check();
  await page.locator('input[name="q55eProductDelivery"]').first().check();
  await page.locator('input[name="cyberLiabilityNA"]').uncheck();
  await page.locator('input[name="q56aConfigureFirewalls"]').first().check();
  await page.locator('input[name="q56bUpdateSoftware"]').first().check();
  await page.locator('input[name="q57ThirdPartyProvider"]').first().check();
  await page.locator('input[name="q57aPaymentCart"]').first().check();
  await page.locator('input[name="q57bCollectMedicalInfo"]').first().check();
  await page.locator('input[name="clinicalTrialsNA"]').uncheck();
  await page.locator('input[name="q58aSignedContracts"]').first().check();
  await page.locator('input[name="q58bInvestigatorsCarryCoverage"]').first().check();
  await page.locator('input[name="q58cSubcontractorsCarryCoverage"]').first().check();
  await page.locator('input[name="q58eInstitutionalReviewBoard"]').nth(1).check();
  await page.locator('input[name="q58dInformedConsent"]').first().check();
  await page.locator('input[name="q58eInstitutionalReviewBoard"]').first().check();
  await page.locator('input[name="q58fPrincipalInvestigatorRelated"]').first().check();
  await page.getByRole('textbox', { name: 'Enter trial description...' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter trial name...' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter products...' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter dates/length...' }).fill('Test ND');
  await page.getByRole('spinbutton', { name: 'Enter number...' }).fill('6');
  await page.locator('input[name="q60InsuredLosses"]').first().check();
  await page.locator('input[name="q61Investigation"]').first().check();
  await page.getByRole('textbox', { name: 'Enter detailed explanation...' }).fill('Test ND');
  await page.locator('input[name="q62CancelledCoverage"]').first().check();
  await page.getByRole('textbox', { name: 'Enter details...' }).fill('Test ND');
  await page.locator('input[name="q63RenewalOffered"]').first().check();
  await page.locator('input[name="q63ClaimsMade"]').check();
  await page.locator('input[name="q63Occurrence"]').check();
  await page.locator('input[name="q63RetroactiveDate"]').fill('2027-01-10');
  await page.locator('input[name="q63LimitsAmount"]').fill('Test ND');
  await page.locator('input[name="q63DeductibleAmount"]').fill('Test ND');
  await page.locator('input[name="q63RateAmount"]').fill('Test ND');
  await page.locator('input[name="q63PremiumAmount"]').fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter desired limits' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter desired deductible' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter any additional' }).fill('Test ND');
  await page.getByRole('button', { name: 'Next →' }).click();

  await page.getByRole('button', { name: 'Next →' }).click();
  await page.getByRole('checkbox', { name: 'I confirm that all' }).check();
  await page.getByRole('button', { name: 'OK, Proceed' }).click();
  // ==========================================
  // STEP 8
  // ==========================================
  await page.getByRole('textbox', { name: 'Enter agency name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter address' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter agent name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter agent contact number' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter agent email' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter your full name' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Enter any additional' }).fill('This is a test. No further action required.');
  await page.getByRole('textbox', { name: 'Enter your email address' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('button', { name: '📋 Submit Application' }).click();

  await page.getByRole('button', { name: '📄 View PDFs' }).click();
  await page.getByLabel('Close').click();
  await page.getByRole('button', { name: 'New Application' }).click();
});
