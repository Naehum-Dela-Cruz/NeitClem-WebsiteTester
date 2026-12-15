import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://pharmacy-professional.gratusinc.org/');
    await page.getByRole('button', { name: 'Start Application' }).click();
    await page.locator('input[name="fullName"]').click();
    await page.locator('input[name="fullName"]').fill('https://pharmacy-professional.gratusinc.org/');
    await page.locator('input[name="fullName"]').press('ControlOrMeta+a');
    await page.locator('input[name="fullName"]').fill('Test ND');
    await page.locator('input[name="fullName"]').click();
    await page.locator('input[name="fullName"]').press('ControlOrMeta+a');
    await page.locator('input[name="fullName"]').press('ControlOrMeta+c');
    await page.locator('input[name="phone"]').click();
    await page.locator('input[name="phone"]').fill('Test ND');
    await page.locator('input[name="email"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="email"]').fill('Test ND');
    await page.locator('input[name="website"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="website"]').fill('Test ND');
    await page.getByPlaceholder('MM/DD/YYYY').fill('2026-12-14');
    await page.locator('input[name="email"]').click();
    await page.locator('input[name="email"]').press('ControlOrMeta+a');
    await page.locator('input[name="email"]').fill('ndelacruz@neitclem.com');
    await page.locator('div').filter({ hasText: /^\(State\)$/ }).click();
    await page.locator('div').filter({ hasText: /^\(Street\)$/ }).click();
    await page.getByRole('textbox', { name: 'Street' }).click();
    await page.getByRole('textbox', { name: 'County' }).click();
    await page.getByRole('textbox', { name: 'County' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Street' }).click();
    await page.getByRole('textbox', { name: 'Street' }).fill('Test ND');
    await page.locator('div').filter({ hasText: /^\(Street\)$/ }).click();
    await page.getByRole('textbox', { name: 'City' }).click();
    await page.getByRole('textbox', { name: 'City' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'State' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'State' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Zip' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Zip' }).fill('Test ND');
    await page.getByRole('radio').first().check();
    await page.getByRole('radio').nth(1).click();
    await page.getByRole('radio').nth(1).check();
    await page.getByRole('radio').first().check();
    await page.getByRole('radio').nth(3).check();
    await page.getByRole('radio').nth(2).check();
    await page.locator('input[name="svcCompounding"]').click();
    await page.locator('input[name="svcCompounding"]').fill('5');
    await page.locator('input[name="svcDrugBenefit"]').click();
    await page.locator('input[name="svcDrugBenefit"]').fill('5');
    await page.locator('input[name="svcMailOrder"]').click();
    await page.locator('input[name="svcMailOrder"]').fill('5');
    await page.locator('input[name="svcRetail"]').click();
    await page.locator('input[name="svcRetail"]').fill('5');
    await page.locator('input[name="svcSterile"]').click();
    await page.locator('input[name="svcSterile"]').fill('5');
    await page.locator('input[name="svcWholesale"]').click();
    await page.locator('input[name="svcWholesale"]').fill('5');
    await page.locator('input[name="svcOther"]').click();
    await page.locator('input[name="svcOther"]').fill('70');
    await page.getByRole('radio').nth(5).check();
    await page.locator('div').filter({ hasText: /^Yes$/ }).nth(2).click();
    await page.getByRole('radio').nth(4).check();
    await page.locator('input[name="importedDetails"]').click();
    await page.locator('input[name="importedDetails"]').fill('Test ND');
    await page.locator('input[name="nonFdaDrugs"]').nth(1).check();
    await page.locator('input[name="nonFdaDrugs"]').first().check();
    await page.locator('input[name="nonFdaDetails"]').click();
    await page.locator('input[name="nonFdaDetails"]').fill('Test ND');
    await page.locator('input[name="opsOutsideUS"]').nth(1).check();
    await page.locator('input[name="opsOutsideUS"]').first().check();
    await page.locator('input[name="opsOutsideUSDetails"]').click();
    await page.locator('input[name="opsOutsideUSDetails"]').fill('Test ND');
    await page.locator('input[name="prescriptionsAuth"]').nth(1).check();
    await page.locator('input[name="prescriptionsAuth"]').first().check();
    await page.locator('input[name="prescriptionsAuth"]').nth(1).check();
    await page.locator('input[name="prescriptionsAuthDetails"]').click();
    await page.locator('input[name="prescriptionsAuthDetails"]').click();
    await page.locator('input[name="prescriptionsAuthDetails"]').click();
    await page.locator('input[name="prescriptionsAuthDetails"]').fill('Test ND');
    await page.getByRole('button', { name: '+ Add row' }).click();
    await page.locator('td > .form-control').first().click();
    await page.locator('td > .form-control').first().fill('Test ND');
    await page.locator('tr:nth-child(2) > td > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td > .form-control').first().fill('Test ND');
    await page.locator('td:nth-child(2) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(2) > .form-control').first().fill('Test ND');
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .form-control').fill('Test ND');
    await page.locator('td:nth-child(3) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(3) > .form-control').first().fill('Test ND');
    await page.locator('tr:nth-child(2) > td:nth-child(3) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(3) > .form-control').fill('Test ND');
    await page.locator('td:nth-child(4) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(4) > .form-control').first().fill('Test ND');
    await page.locator('tr:nth-child(2) > td:nth-child(4) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(4) > .form-control').fill('Test ND');
    await page.locator('input[name="complianceLaws"]').nth(1).check();
    await page.locator('input[name="complianceLaws"]').first().check();
    await page.locator('input[name="complianceLaws"]').nth(1).check();
    await page.locator('input[name="complianceLawsDetails"]').click();
    await page.locator('input[name="complianceLawsDetails"]').fill('Test ND');
    await page.locator('input[name="rxLast12"]').click();
    await page.locator('input[name="rxLast12"]').fill('');
    await page.locator('input[name="rxNext12"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="rxNext12"]').fill('3');
    await page.locator('input[name="rxLast12"]').click();
    await page.locator('input[name="rxLast12"]').fill('4');
    await page.locator('input[name="opioidLast12"]').click();
    await page.locator('input[name="opioidLast12"]').fill('8');
    await page.locator('input[name="opioidNext12"]').click();
    await page.locator('input[name="opioidNext12"]').fill('5');
    await page.locator('input[name="grCompoundingL"]').click();
    await page.locator('input[name="grCompoundingL"]').fill('');
    await page.locator('input[name="grPrescriptionL"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grPrescriptionL"]').fill('');
    await page.locator('input[name="grSterileL"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grCompoundingL"]').click();
    await page.locator('input[name="grCompoundingL"]').fill('999');
    await page.locator('input[name="grCompoundingL"]').press('ControlOrMeta+a');
    await page.locator('input[name="grCompoundingL"]').press('ControlOrMeta+c');
    await page.locator('input[name="grPrescriptionL"]').click();
    await page.locator('input[name="grPrescriptionL"]').press('ControlOrMeta+a');
    await page.locator('input[name="grPrescriptionL"]').fill('999');
    await page.locator('input[name="grSterileL"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grSterileL"]').fill('999');
    await page.locator('input[name="grSundriesL"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grSundriesL"]').fill('999');
    await page.locator('input[name="grMedEquipL"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grMedEquipL"]').fill('999');
    await page.locator('input[name="grMedEquipRentalL"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grMedEquipRentalL"]').fill('999');
    await page.locator('input[name="grInHomeL"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grInHomeL"]').fill('999');
    await page.locator('input[name="grOtherL"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grOtherL"]').fill('999');
    await page.locator('input[name="grOtherN"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grOtherN"]').fill('999');
    await page.locator('input[name="grInHomeN"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grInHomeN"]').fill('999');
    await page.getByRole('cell', { name: '$', exact: true }).nth(5).click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grMedEquipN"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grMedEquipN"]').fill('999');
    await page.locator('input[name="grSundriesN"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grSundriesN"]').fill('999');
    await page.locator('input[name="grSterileN"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grSterileN"]').fill('999');
    await page.locator('input[name="grPrescriptionN"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grPrescriptionN"]').fill('999');
    await page.locator('input[name="grCompoundingN"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grCompoundingN"]').fill('999');
    await page.locator('input[name="grMedEquipRentalN"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="grMedEquipRentalN"]').fill('999');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('999');
    await page.getByRole('textbox').nth(4).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(4).fill('999');
    await page.locator('tr:nth-child(3) > td > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div').filter({ hasText: 'License InformationIII.' }).nth(2).click();
    await page.getByRole('textbox').first().fill('test ');
    await page.getByRole('textbox').first().press('ControlOrMeta+a');
    await page.getByRole('textbox').first().fill('Test ND');
    await page.getByRole('textbox').first().press('ControlOrMeta+a');
    await page.getByRole('textbox').first().press('ControlOrMeta+c');
    await page.getByRole('cell', { name: '999' }).getByRole('textbox').click();
    await page.getByRole('cell', { name: '999' }).getByRole('textbox').press('ControlOrMeta+a');
    await page.getByRole('cell', { name: '999' }).getByRole('textbox').fill('Test ND');
    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(5).click();
    await page.getByRole('textbox').nth(5).fill('Test ND');
    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(1).fill('Test ND');
    await page.getByRole('textbox').nth(2).fill('2026-12-14');
    await page.locator('input[type="date"]').nth(2).fill('2026-12-14');
    await page.locator('input[type="date"]').nth(4).fill('2026-12-14');
    await page.getByRole('radio').nth(1).check();
    await page.getByRole('radio').first().check();
    await page.getByRole('radio').nth(3).check();
    await page.getByRole('cell', { name: 'Yes No' }).nth(1).click();
    await page.getByRole('radio').nth(2).check();
    await page.getByRole('radio').nth(5).click();
    await page.getByRole('radio').nth(5).check();
    await page.getByRole('cell', { name: 'Yes No' }).nth(2).click();
    await page.getByRole('radio').nth(4).check();
    await page.getByRole('textbox').nth(3).fill('2026-12-14');
    await page.locator('input[type="date"]').nth(3).fill('2026-12-14');
    await page.locator('input[type="date"]').nth(5).fill('2026-12-14');
    await page.locator('input[name="deaLicense"]').click();
    await page.locator('input[name="deaLicense"]').fill('Test ND');
    await page.locator('input[name="inspectingAgency"]').click();
    await page.locator('input[name="inspectingAgency"]').fill('Test ND');
    await page.locator('input[name="deficiencyNotice"]').nth(1).check();
    await page.locator('input[name="deficiencyNotice"]').first().check();
    await page.locator('input[name="inspectionDate"]').fill('2026-12-14');
    await page.locator('input[name="inspectingAgency"]').click();
    await page.locator('input[name="complianceDate"]').fill('2026-12-14');
    await page.getByRole('button', { name: 'Choose File' }).setInputFiles('test-document.pdf');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.locator('div').filter({ hasText: /^No$/ }).first().click();
    await page.getByRole('radio').nth(1).check();
    await page.locator('div').filter({ hasText: /^Yes$/ }).first().click();
    await page.getByRole('radio').first().check();
    await page.locator('div').filter({ hasText: /^No$/ }).nth(1).click();
    await page.getByRole('radio').nth(3).check();
    await page.locator('div').filter({ hasText: /^Yes$/ }).nth(1).click();
    await page.getByRole('radio').nth(2).check();
    await page.getByRole('radio').nth(5).check();
    await page.getByRole('radio').nth(4).check();
    await page.locator('div').filter({ hasText: /^No$/ }).nth(3).click();
    await page.locator('input[name="drugInfoAccess"]').nth(1).check();
    await page.locator('input[name="drugInfoAccess"]').first().check();
    await page.locator('input[name="pediatricDoseChecks"]').nth(1).check();
    await page.locator('input[name="pediatricDoseChecks"]').first().check();
    await page.locator('input[name="drugContraindications"]').click();
    await page.locator('input[name="drugContraindications"]').fill('Test ND');
    await page.locator('input[name="medicationCounselingCriteria"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="medicationCounselingCriteria"]').fill('Test ND');
    await page.locator('input[name="writtenInstructions"]').nth(1).check();
    await page.locator('input[name="writtenInstructions"]').first().check();
    await page.locator('input[name="electronicPrescriptions"]').nth(1).check();
    await page.locator('input[name="electronicPrescriptions"]').first().check();
    await page.locator('input[name="electronicPrescriptionControls"]').click();
    await page.locator('input[name="electronicPrescriptionControls"]').fill('Test ND');
    await page.locator('input[name="drugWasteDisposal"]').click();
    await page.locator('input[name="drugWasteDisposal"]').fill('Test ND');
    await page.locator('input[name="cspOutsideStates"]').nth(1).check();
    await page.locator('input[name="cspOutsideStates"]').first().check();
    await page.locator('input[name="cspOutsideStatesList"]').click();
    await page.locator('input[name="cspOutsideStatesList"]').click();
    await page.locator('input[name="cspOutsideStatesList"]').fill('Test ND');
    await page.locator('input[name="fdaOutsourcing"]').nth(1).check();
    await page.locator('div:nth-child(2) > .card-body > .d-flex.align-items-start.gap-3.flex-wrap.mb-4 > .d-flex > div').first().click();
    await page.locator('input[name="fdaOutsourcing"]').first().check();
    await page.locator('input[name="uspHighRisk"]').check();
    await page.locator('input[name="uspMediumRisk"]').check();
    await page.locator('div').filter({ hasText: /^Low Risk Level$/ }).click();
    await page.getByText('Immediate-Use Risk LevelLow').click();
    await page.locator('input[name="uspLowRisk"]').check();
    await page.getByText('Cardioplegia Solutions%').click();
    await page.getByText('Cardioplegia Solutions%').click();
    await page.getByText('Cardioplegia Solutions%').click();
    await page.locator('input[name="revCardioplegiasSolutions"]').click();
    await page.locator('input[name="revCardioplegiasSolutions"]').fill('5');
    await page.locator('input[name="revCardioplegiasSolutions"]').press('ControlOrMeta+a');
    await page.locator('input[name="revCardioplegiasSolutions"]').press('ControlOrMeta+c');
    await page.locator('input[name="revChemotherapy"]').fill('0');
    await page.locator('input[name="revChemotherapy"]').click();
    await page.locator('input[name="revChemotherapy"]').fill('05');
    await page.locator('input[name="revChemotherapy"]').press('ControlOrMeta+a');
    await page.locator('input[name="revChemotherapy"]').fill('5');
    await page.locator('input[name="revCorticosteroidSuspensions"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="revCorticosteroidSuspensions"]').fill('5');
    await page.locator('input[name="revEnteralFeedings"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="revEnteralFeedings"]').fill('5');
    await page.locator('input[name="revHRT"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="revHRT"]').fill('5');
    await page.locator('input[name="revIVs"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="revIVs"]').fill('5');
    await page.locator('input[name="revIrrigatingSolutions"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="revIrrigatingSolutions"]').fill('5');
    await page.locator('input[name="revOphthalmicSolutions"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="revOphthalmicSolutions"]').fill('5');
    await page.locator('input[name="revSerumsVaccines"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="revSerumsVaccines"]').fill('5');
    await page.locator('input[name="revTPN"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="revTPN"]').fill('5');
    await page.locator('input[name="revVeterinaryPreparations"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="revVeterinaryPreparations"]').fill('5');
    await page.locator('input[name="revOtherDesc"]').click();
    await page.locator('input[name="revOtherPct"]').click();
    await page.locator('input[name="revOtherPct"]').fill('45');
    await page.locator('input[name="revOtherDesc"]').click();
    await page.locator('input[name="revOtherDesc"]').fill('Test ND');
    await page.locator('input[name="cspOver250"]').check();
    await page.locator('div').filter({ hasText: /^26 to 100 CSPs$/ }).click();
    await page.locator('input[name="csp26to100"]').check();
    await page.locator('input[name="csp101to250"]').check();
    await page.locator('input[name="csp1to25"]').check();
    await page.locator('input[name="claimsDisciplinary"]').nth(1).check();
    await page.locator('input[name="claimsDisciplinary"]').first().check();
    await page.locator('input[name="claimsDiscipDetails"]').click();
    await page.locator('input[name="claimsDiscipDetails"]').fill('Test ND');
    await page.locator('input[name="claimsDiscipDetails"]').press('ControlOrMeta+a');
    await page.locator('input[name="claimsDiscipDetails"]').press('ControlOrMeta+c');
    await page.locator('div:nth-child(5) > .d-flex.align-items-start > .d-flex').click();
    await page.locator('input[name="claimsConvicted"]').nth(1).check();
    await page.locator('input[name="claimsConvicted"]').first().check();
    await page.locator('input[name="claimsConvictedDetails"]').click();
    await page.locator('input[name="claimsConvictedDetails"]').click();
    await page.locator('input[name="claimsConvictedDetails"]').fill('Test ND');
    await page.locator('.mb-2 > .d-flex.align-items-start > .d-flex > div:nth-child(2)').click();
    await page.locator('input[name="claimsAlcoholDrug"]').nth(1).check();
    await page.locator('input[name="claimsAlcoholDrug"]').first().check();
    await page.locator('input[name="claimsAlcoholDrugDetails"]').click();
    await page.locator('input[name="claimsAlcoholDrugDetails"]').fill('Test ND');
    await page.locator('input[name="claimsLicenseDenied"]').nth(1).check();
    await page.locator('input[name="claimsLicenseDenied"]').first().check();
    await page.locator('input[name="claimsLicenseDeniedDetails"]').click();
    await page.locator('input[name="claimsLicenseDeniedDetails"]').fill('Test ND');
    await page.locator('input[name="claimsMalpractice"]').nth(1).check();
    await page.locator('input[name="claimsMalpractice"]').first().check();
    await page.locator('div').filter({ hasText: /^\(a\) If Yes, how many\?$/ }).click();
    await page.locator('div').filter({ hasText: /^\(a\) If Yes, how many\?$/ }).click();
    await page.locator('div').filter({ hasText: /^\(a\) If Yes, how many\?$/ }).dblclick();
    await page.locator('div').filter({ hasText: /^\(a\) If Yes, how many\?$/ }).click();
    await page.locator('div').filter({ hasText: /^\(a\) If Yes, how many\?$/ }).click();
    await page.getByText('(a) If Yes, how many?').click();
    await page.getByText('(b) If Yes, provide five (5)').click();
    await page.getByText('(b) If Yes, provide five (5)').click();
    await page.locator('input[name="claimsMalpracticeCount"]').fill('0');
    await page.locator('input[name="claimsMalpracticeCount"]').click();
    await page.locator('input[name="claimsMalpracticeCount"]').fill('9');
    await page.getByText('(b) If Yes, provide five (5)').click();
    await page.getByText('(b) If Yes, provide five (5)').click();
    await page.locator('input[name="claimsAwareness"]').nth(1).check();
    await page.locator('input[name="claimsAwareness"]').first().check();
    await page.locator('input[name="claimsAwarenessDetails"]').click();
    await page.locator('input[name="claimsAwarenessDetails"]').fill('Test ND');
    await page.locator('input[name="claimsDeclined"]').nth(1).check();
    await page.locator('input[name="claimsDeclined"]').first().check();
    await page.locator('input[name="claimsDeclinedDetails"]').click();
    await page.locator('input[name="claimsDeclinedDetails"]').fill('Test ND');
    await page.getByText('VIII. CLAIMS/HISTORY1. Has').click();
    await page.locator('input[name="claimsPriorInsNone"]').check();
    await page.locator('div').filter({ hasText: /^If None, check here\.$/ }).nth(1).click();
    await page.locator('input[name="claimsPriorInsNone"]').uncheck();
    await page.locator('td > .form-control').first().click();
    await page.locator('td > .form-control').first().fill('Test ND');
    await page.locator('td:nth-child(2) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(2) > .form-control').first().fill('Test ND');
    await page.locator('td:nth-child(3) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(3) > .form-control').first().fill('Test ND');
    await page.locator('td:nth-child(4) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(4) > .form-control').first().fill('Test ND');
    await page.locator('td:nth-child(5) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(5) > .form-control').first().fill('Test ND');
    await page.locator('td:nth-child(6) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(6) > .form-control').first().fill('Test ND');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('Test ND');
    await page.getByRole('cell').nth(2).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(2).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(2).fill('Test ND');
    await page.getByRole('cell').nth(2).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(1).fill('Test ND');
    await page.getByRole('textbox').nth(3).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(3).fill('Test ND');
    await page.getByRole('textbox').nth(4).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(4).fill('Test ND');
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(2) > .form-control').first().click();
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(2) > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(3) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(3) > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(4) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(4) > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(5) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(4) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(4) > .form-control').first().press('ControlOrMeta+a');
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(4) > .form-control').first().press('ControlOrMeta+x');
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(4) > .form-control').first().fill('');
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(3) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(3) > .form-control').first().press('ControlOrMeta+x');
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(3) > .form-control').first().press('ControlOrMeta+a');
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(3) > .form-control').first().press('ControlOrMeta+x');
    await page.locator('div:nth-child(7) > table > tbody > tr > td:nth-child(3) > .form-control').first().fill('');
    await page.locator('div:nth-child(7) > table > tbody > tr:nth-child(2) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(7) > table > tbody > tr:nth-child(2) > td:nth-child(2) > .form-control').fill('Test ND');
    await page.locator('div:nth-child(7) > table > tbody > tr:nth-child(3) > td:nth-child(2)').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(7) > table > tbody > tr:nth-child(3) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(7) > table > tbody > tr:nth-child(3) > td:nth-child(2) > .form-control').fill('Test ND');
    await page.locator('div:nth-child(7) > table > tbody > tr:nth-child(4) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(7) > table > tbody > tr:nth-child(4) > td:nth-child(2) > .form-control').fill('Test ND');
    await page.locator('tr:nth-child(5) > td:nth-child(2) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(5) > td:nth-child(2) > .form-control').first().fill('Test ND');
    await page.locator('tr:nth-child(6) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(6) > td:nth-child(2) > .form-control').fill('Test ND');
    await page.locator('tr:nth-child(7) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(7) > td:nth-child(2) > .form-control').fill('Test ND');
    await page.locator('div').filter({ hasText: /^No$/ }).first().click();
    await page.getByRole('radio').nth(1).check();
    await page.getByRole('radio').first().check();
    await page.getByRole('radio').nth(3).check();
    await page.getByRole('radio').nth(2).check();
    await page.getByRole('radio').nth(5).check();
    await page.getByRole('radio').nth(4).check();
    await page.locator('input[name="emergencyElectrical"]').nth(1).check();
    await page.locator('div').filter({ hasText: /^Yes$/ }).nth(3).dblclick();
    await page.locator('input[name="emergencyElectrical"]').first().check();
    await page.locator('div').filter({ hasText: /^No$/ }).nth(4).click();
    await page.locator('input[name="heatSensors"]').nth(1).check();
    await page.locator('input[name="heatSensors"]').first().check();
    await page.locator('input[name="fireEscapes"]').nth(1).check();
    await page.locator('input[name="fireEscapes"]').first().check();
    await page.locator('input[name="evacuationProcedures"]').nth(1).check();
    await page.locator('input[name="evacuationProcedures"]').first().check();
    await page.locator('input[name="fireExtinguishers"]').nth(1).check();
    await page.locator('input[name="fireExtinguishers"]').first().check();
    await page.locator('input[name="writtenSafetyProgram"]').nth(1).check();
    await page.locator('input[name="writtenSafetyProgram"]').first().check();
    await page.getByText('If Yes, attach a copy of the').click();
    await page.locator('input[name="incidentReporting"]').nth(1).check();
    await page.locator('input[name="incidentReporting"]').first().check();
    await page.locator('input[name="flammables"]').nth(1).check();
    await page.locator('input[name="flammables"]').first().check();
    await page.locator('input[name="catastrophe"]').nth(1).check();
    await page.locator('input[name="catastrophe"]').first().check();
    await page.locator('input[name="radioactiveMaterials"]').nth(1).check();
    await page.locator('input[name="radioactiveMaterials"]').first().check();
    await page.locator('input[name="hazardousMaterials"]').nth(1).check();
    await page.locator('div:nth-child(28) > .d-flex > div').first().click();
    await page.locator('input[name="hazardousMaterials"]').first().check();
    await page.locator('input[name="elevators"]').nth(1).check();
    await page.locator('input[name="elevators"]').first().check();
    await page.locator('input[name="parkingFacility"]').nth(1).check();
    await page.locator('input[name="parkingFacility"]').first().check();
    await page.locator('input[name="recreationalFacility"]').nth(1).check();
    await page.getByText('(c) Provide any recreational facility?YesNo').click();
    await page.locator('input[name="recreationalFacility"]').first().check();
    await page.locator('input[name="sportingEvents"]').nth(1).check();
    await page.getByText('(d) Sponsor any sporting or social events?YesNo').click();
    await page.locator('input[name="sportingEvents"]').first().check();
    await page.locator('div:nth-child(34) > table > tbody > tr > td > .form-control').first().click();
    await page.locator('div:nth-child(34) > table > tbody > tr > td > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(2) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(2) > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(3) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(3) > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(4) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(4) > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(5) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(5) > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(6) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(34) > table > tbody > tr > td:nth-child(6) > .form-control').first().fill('Test ND');
    await page.locator('input[name="glClaims"]').nth(1).check();
    await page.locator('input[name="glClaims"]').first().check();
    await page.getByText('IX. GENERAL LIABILITY(To be').click();
    await page.getByText('IX. GENERAL LIABILITY(To be').click();
    await page.getByText('(a) If Yes, provide currently').click();
    await page.locator('input[name="glAwareness"]').nth(1).check();
    await page.locator('input[name="glAwareness"]').first().check();
    await page.locator('input[name="glAwareness"]').first().check();
    await page.locator('input[name="glAwarenessDetails"]').click();
    await page.locator('input[name="glAwarenessDetails"]').fill('Test ND');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.locator('div').filter({ hasText: 'Please confirm that all the' }).nth(3).click();
    await page.getByRole('checkbox', { name: 'I confirm that all' }).check();
    await page.getByRole('button', { name: 'OK, Proceed to Next Step' }).click();
    await page.getByRole('textbox', { name: 'Enter agency name' }).click();
    await page.getByRole('textbox', { name: 'Enter agency name' }).fill('Neitclem');
    await page.getByRole('textbox', { name: 'Enter street address' }).click();
    await page.getByRole('textbox', { name: 'Enter street address' }).fill('7442 N Figueroa Street, Los Angeles, CA 90041');
    await page.getByRole('textbox', { name: 'Enter street address' }).click();
    await page.getByRole('textbox', { name: 'Enter street address' }).fill('7442 N Figueroa Street');
    await page.locator('div').filter({ hasText: /^City: \*$/ }).nth(1).click();
    await page.getByRole('textbox', { name: 'Enter city' }).click();
    await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angeles');
    await page.getByRole('textbox', { name: 'Enter state' }).click();
    await page.getByRole('textbox', { name: 'Enter state' }).fill('CA');
    await page.getByRole('textbox', { name: 'Enter postal code' }).click();
    await page.getByRole('textbox', { name: 'Enter postal code' }).fill('90041');
    await page.getByRole('textbox', { name: 'Enter agent email' }).click();
    await page.getByRole('textbox', { name: 'Enter agent email' }).fill('ndelacruz@neitclem.com');
    await page.getByRole('textbox', { name: 'Enter agent name' }).click();
    await page.getByRole('textbox', { name: 'Enter agent name' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter your full name' }).click();
    await page.getByRole('textbox', { name: 'Enter your full name' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter your email address' }).click();
    await page.getByRole('textbox', { name: 'Enter your email address' }).fill('ndelacruz@neitclem.com');
    await page.getByRole('textbox', { name: 'Enter any additional' }).click();
    await page.getByRole('textbox', { name: 'Enter any additional' }).fill('90041');
    await page.getByRole('textbox', { name: 'Enter your full name' }).click();
    await page.getByRole('textbox', { name: 'Enter your full name' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter your full name' }).press('ControlOrMeta+x');
    await page.getByRole('textbox', { name: 'Enter your full name' }).fill('');
    await page.getByRole('textbox', { name: 'Enter any additional' }).click();
    await page.getByRole('textbox', { name: 'Enter any additional' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter any additional' }).fill('Test ND');
    await page.getByText('📤').click();
    await page.locator('#file-upload-input').setInputFiles(['test-document.pdf', 'test-image.png']);
    await page.getByRole('button', { name: '📋 Submit Application' }).click();
    await page.getByRole('button', { name: '📋 Submit Application' }).click();
    await page.getByRole('textbox', { name: 'Enter your full name' }).click();
    await page.getByRole('textbox', { name: 'Enter your full name' }).fill('Test ND');
    await page.getByRole('button', { name: '📋 Submit Application' }).click();
    await page.getByRole('button', { name: '⭐ Leave Feedback' }).click();
    await page.getByRole('button', { name: '⭐ Leave Feedback' }).click();
    await page.getByText('★').nth(1).click();
    await page.getByRole('textbox', { name: 'Any comments or suggestions' }).click();
    await page.getByRole('textbox', { name: 'Any comments or suggestions' }).fill('Test ND');
    await page.getByRole('button', { name: 'Submit Feedback' }).click();
    await page.getByRole('button', { name: 'Close' }).click();
    await page.getByRole('button', { name: '📄 Start New Application' }).click();
});