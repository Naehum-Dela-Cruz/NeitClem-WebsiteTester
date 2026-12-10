import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://cosmetic-manufacturing.gratusinc.org/');
    await page.getByRole('button', { name: 'Start Application' }).click();
    await page.locator('input[name="agencyName"]').click();
    await page.locator('input[name="agencyName"]').fill('Neitclem');
    await page.locator('input[name="address"]').click();
    await page.locator('input[name="address"]').fill('test address, test city, test state');
    await page.locator('input[name="contactName"]').click();
    await page.locator('input[name="contactName"]').fill('Test ND');
    await page.locator('input[name="phone"]').click();
    await page.locator('input[name="phone"]').fill('123456789');
    await page.locator('input[name="fax"]').click();
    await page.locator('input[name="fax"]').fill('123456789');
    await page.locator('input[name="email"]').click();
    await page.locator('input[name="email"]').fill('ndelacruz@neitclem.com');
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.locator('input[name="applicantName"]').click();
    await page.locator('input[name="applicantName"]').fill('Test');
    await page.locator('input[name="agent"]').click();
    await page.locator('input[name="agent"]').fill('Test');
    await page.locator('input[name="agent"]').press('ControlOrMeta+a');
    await page.locator('input[name="agent"]').press('ControlOrMeta+c');
    await page.locator('textarea[name="mailingAddress"]').click();
    await page.locator('textarea[name="mailingAddress"]').fill('Test');
    await page.locator('input[name="policyPeriodFrom"]').fill('2026-12-09');
    await page.locator('input[name="policyPeriodTo"]').fill('2026-12-09');
    await page.getByRole('checkbox').nth(3).check();
    await page.getByText('IndividualPartnershipCorporationJoint VentureOther').click();
    await page.getByRole('checkbox').nth(2).check();
    await page.getByRole('checkbox').nth(1).check();
    await page.getByRole('checkbox').first().check();
    await page.getByRole('checkbox').nth(4).check();
    await page.locator('input[name="applicantTypeOther"]').click();
    await page.locator('input[name="applicantTypeOther"]').fill('Test');
    await page.locator('input[name="phoneNumber"]').click();
    await page.locator('input[name="phoneNumber"]').fill('9999');
    await page.locator('input[name="webAddress"]').click();
    await page.locator('input[name="webAddress"]').fill('9999');
    await page.locator('input[name="webAddress"]').press('ControlOrMeta+a');
    await page.locator('input[name="webAddress"]').press('ControlOrMeta+c');
    await page.getByText('Test').click();
    await page.getByText('Test').press('ControlOrMeta+a');
    await page.getByText('Test').press('ControlOrMeta+c');
    await page.locator('input[name="webAddress"]').click();
    await page.locator('input[name="webAddress"]').press('ControlOrMeta+a');
    await page.locator('input[name="webAddress"]').fill('Test');
    await page.locator('input[name="inspectionContact"]').click();
    await page.locator('input[name="inspectionContact"]').fill('Test');
    await page.locator('input[name="inspectionContactPhone"]').click();
    await page.locator('input[name="inspectionContactPhone"]').click();
    await page.locator('input[name="inspectionContactPhone"]').fill('9999');
    await page.locator('input[name="location1"]').click();
    await page.locator('input[name="location1"]').fill('Test');
    await page.locator('input[name="location2"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="location2"]').fill('Test');
    await page.locator('input[name="location3"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="location3"]').fill('Test');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('checkbox').first().check();
    await page.locator('input[name="manufacturerPct"]').click();
    await page.locator('input[name="manufacturerPct"]').fill('10');
    await page.getByRole('checkbox').nth(1).check();
    await page.locator('input[name="distributorPct"]').click();
    await page.locator('input[name="distributorPct"]').fill('10');
    await page.getByText('Direct Importer').click();
    await page.getByText('ManufacturerDistributorDirect').click();
    await page.locator('div').filter({ hasText: /^Direct Importer$/ }).nth(1).click();
    await page.getByRole('checkbox').nth(2).check();
    await page.locator('input[name="directImporterPct"]').click();
    await page.locator('input[name="directImporterPct"]').fill('10');
    await page.getByText('Broker').click();
    await page.locator('div').filter({ hasText: /^Broker$/ }).nth(1).click();
    await page.getByRole('checkbox').nth(3).check();
    await page.locator('input[name="brokerPct"]').click();
    await page.locator('input[name="brokerPct"]').fill('10');
    await page.getByRole('checkbox').nth(4).check();
    await page.locator('input[name="otherPct"]').click();
    await page.locator('input[name="otherPct"]').fill('60');
    await page.locator('input[name="otherDescribe"]').click();
    await page.locator('input[name="otherDescribe"]').fill('Test');
    await page.locator('textarea[name="operationsDescription"]').click();
    await page.locator('textarea[name="operationsDescription"]').fill('Test');
    await page.locator('input[name="yearsInBusiness"]').click();
    await page.locator('input[name="yearsInBusiness"]').fill('12');
    await page.locator('textarea[name="acquisitionsDescription"]').click();
    await page.locator('textarea[name="acquisitionsDescription"]').fill('Test');
    await page.locator('textarea[name="discontinuedDescription"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('textarea[name="discontinuedDescription"]').fill('Test');
    await page.locator('td:nth-child(2) > .form-control').first().click();
    await page.locator('td:nth-child(2) > .form-control').first().fill('2000');
    await page.locator('td:nth-child(2) > .form-control').first().press('ControlOrMeta+a');
    await page.locator('td:nth-child(2) > .form-control').first().press('ControlOrMeta+c');
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .form-control').click();
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .form-control').fill('2000');
    await page.locator('tr:nth-child(3) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(2) > .form-control').fill('2000');
    await page.locator('tr:nth-child(4) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(2) > .form-control').fill('2000');
    await page.locator('tr:nth-child(5) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(5) > td:nth-child(2) > .form-control').fill('2000');
    await page.locator('tr:nth-child(6) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(6) > td:nth-child(2) > .form-control').fill('2000');
    await page.locator('tr:nth-child(6) > td:nth-child(3) > .form-control').click();
    await page.locator('tr:nth-child(6) > td:nth-child(3) > .form-control').fill('2026');
    await page.locator('tr:nth-child(6) > td:nth-child(3) > .form-control').press('ControlOrMeta+a');
    await page.locator('tr:nth-child(6) > td:nth-child(3) > .form-control').press('ControlOrMeta+c');
    await page.locator('tr:nth-child(5) > td:nth-child(3) > .form-control').click();
    await page.locator('tr:nth-child(5) > td:nth-child(3) > .form-control').fill('2026');
    await page.locator('tr:nth-child(4) > td:nth-child(3)').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(3) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(3) > .form-control').fill('2026');
    await page.locator('tr:nth-child(3) > td:nth-child(3) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(3) > .form-control').fill('2026');
    await page.locator('tr:nth-child(2) > td:nth-child(3) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(3) > .form-control').fill('2026');
    await page.locator('td:nth-child(3) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(3) > .form-control').first().fill('2026');
    await page.locator('td:nth-child(4) > .form-control').first().click();
    await page.locator('td:nth-child(4) > .form-control').first().fill('50');
    await page.locator('td:nth-child(4) > .form-control').first().press('ControlOrMeta+a');
    await page.locator('td:nth-child(4) > .form-control').first().press('ControlOrMeta+c');
    await page.locator('tr:nth-child(2) > td:nth-child(4) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(4) > .form-control').fill('50');
    await page.locator('tr:nth-child(3) > td:nth-child(4) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(4) > .form-control').fill('50');
    await page.locator('tr:nth-child(4) > td:nth-child(4) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(4) > .form-control').fill('50');
    await page.locator('tr:nth-child(5) > td:nth-child(4) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(5) > td:nth-child(4) > .form-control').fill('50');
    await page.locator('tr:nth-child(6) > td:nth-child(4) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(6) > td:nth-child(4) > .form-control').fill('50');
    await page.locator('tr:nth-child(6) > td:nth-child(5) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(6) > td:nth-child(5) > .form-control').fill('50');
    await page.locator('tr:nth-child(5) > td:nth-child(5) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(5) > td:nth-child(5) > .form-control').fill('50');
    await page.locator('tr:nth-child(4) > td:nth-child(5) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(5) > .form-control').fill('50');
    await page.locator('tr:nth-child(3) > td:nth-child(5) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(5) > .form-control').fill('50');
    await page.locator('tr:nth-child(2) > td:nth-child(5) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(5) > .form-control').fill('50');
    await page.locator('td:nth-child(5) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(5) > .form-control').first().fill('50');
    await page.locator('td:nth-child(6) > .form-control').first().click();
    await page.locator('td:nth-child(6) > .form-control').first().fill('100');
    await page.locator('td:nth-child(6) > .form-control').first().press('ControlOrMeta+a');
    await page.locator('td:nth-child(6) > .form-control').first().press('ControlOrMeta+c');
    await page.locator('tr:nth-child(2) > td:nth-child(6) > .form-control').click();
    await page.locator('tr:nth-child(2) > td:nth-child(6) > .form-control').fill('100');
    await page.locator('tr:nth-child(3) > td:nth-child(6) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(6) > .form-control').fill('100');
    await page.locator('tr:nth-child(4) > td:nth-child(6) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(6) > .form-control').fill('100');
    await page.locator('tr:nth-child(5) > td:nth-child(6) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(5) > td:nth-child(6) > .form-control').fill('100');
    await page.locator('tr:nth-child(6) > td:nth-child(6) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(6) > td:nth-child(6) > .form-control').fill('100');
    await page.locator('input[name="foreignCountries"]').click();
    await page.locator('textarea[name="acquisitionsDescription"]').click();
    await page.locator('textarea[name="acquisitionsDescription"]').press('ControlOrMeta+a');
    await page.locator('textarea[name="acquisitionsDescription"]').press('ControlOrMeta+c');
    await page.locator('input[name="foreignCountries"]').click();
    await page.locator('input[name="foreignCountries"]').fill('Test');
    await page.locator('div:nth-child(2) > .form-check-input').first().check();
    await page.getByRole('checkbox').nth(5).check();
    await page.locator('textarea[name="directImportDescribe"]').click();
    await page.locator('textarea[name="directImportDescribe"]').fill('Test');
    await page.locator('div:nth-child(3) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(3) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.getByText('If you distribute products manufactured by others:a. Do you directly import any').click();
    await page.locator('input[name="coiManufacturersMinLimits"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="coiManufacturersMinLimits"]').fill('Test');
    await page.locator('div').filter({ hasText: /^No$/ }).nth(2).click();
    await page.locator('div:nth-child(4) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(4) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('.mb-4 > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(10) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(11) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(11) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('input[name="coiSuppliersMinLimits"]').click();
    await page.locator('input[name="coiSuppliersMinLimits"]').fill('Test');
    await page.locator('div:nth-child(12) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(12) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('input[name="qualityControlRecordsLength"]').click();
    await page.locator('input[name="qualityControlRecordsLength"]').fill('Test');
    await page.locator('div:nth-child(14) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(14) > .d-flex.flex-wrap > .d-flex > div').first().click();
    await page.locator('div:nth-child(14) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('input[name="identifyFromCompetitorsDescribe"]').click();
    await page.locator('input[name="identifyFromCompetitorsDescribe"]').fill('Test');
    await page.locator('.mb-2 > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('.mb-2 > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(15) > div:nth-child(3) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(15) > div:nth-child(3) > .d-flex.flex-wrap > .d-flex > div').first().click();
    await page.locator('div:nth-child(15) > div:nth-child(4) > .d-flex.flex-wrap > .d-flex').click();
    await page.locator('div:nth-child(15) > div:nth-child(4) > .d-flex.flex-wrap > .d-flex').click();
    await page.locator('div:nth-child(15) > div:nth-child(4) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(15) > div:nth-child(4) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(5) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(5) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('input[name="recordsHowLong"]').click();
    await page.locator('input[name="recordsHowLong"]').fill('Test');
    await page.locator('input[name="formulaProvider"]').click();
    await page.locator('input[name="formulaProvider"]').fill('Test');
    await page.locator('input[name="ingredientsProvider"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="ingredientsProvider"]').fill('Test');
    await page.locator('input[name="containersProvider"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="containersProvider"]').fill('Test');
    await page.locator('input[name="labelsProvider"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="labelsProvider"]').fill('Test');
    await page.locator('div:nth-child(17) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(17) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(18) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(18) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('input[name="microbialByWhom"]').click();
    await page.locator('input[name="microbialByWhom"]').fill('Test');
    await page.locator('input[name="microbialHowOften"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="microbialHowOften"]').fill('Test');
    await page.locator('input[name="microbialDescribe"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="microbialDescribe"]').fill('Test');
    await page.locator('div:nth-child(19) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(19) > .d-flex.flex-wrap > .d-flex > div').first().click();
    await page.locator('div:nth-child(19) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('input[name="samplesHowLong"]').click();
    await page.locator('input[name="samplesHowLong"]').fill('Test');
    await page.locator('div:nth-child(20) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(20) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('input[name="ingestedDetails"]').click();
    await page.locator('input[name="ingestedDetails"]').fill('Test');
    await page.locator('div:nth-child(21) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(21) > .d-flex.flex-wrap > .d-flex > div').first().click();
    await page.locator('div:nth-child(21) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('input[name="professionalUseDetails"]').click();
    await page.locator('input[name="professionalUseDetails"]').fill('Test');
    await page.locator('div:nth-child(24) > div > .d-flex > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(24) > div > .d-flex > div > .form-check-input').first().check();
    await page.locator('textarea[name="homeManufacturingDetails"]').click();
    await page.locator('textarea[name="homeManufacturingDetails"]').fill('Test');
    await page.locator('div:nth-child(6) > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(6) > .d-flex > div').first().click();
    await page.locator('div:nth-child(6) > .d-flex > div > .form-check-input').first().check();
    await page.locator('input[name="sterileExplain"]').click();
    await page.locator('input[name="sterileExplain"]').fill('Test');
    await page.locator('div:nth-child(25) > div > .d-flex > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(25) > div > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(4) > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(4) > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(26) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(26) > .d-flex.flex-wrap > .d-flex > div').first().click();
    await page.locator('div:nth-child(26) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(27) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(27) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('textarea[name="recalledDescribe"]').click();
    await page.locator('textarea[name="recalledDescribe"]').fill('Test');
    await page.locator('div:nth-child(28) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(28) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(29) > .d-flex.flex-wrap > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(29) > .d-flex.flex-wrap > .d-flex > div > .form-check-input').first().check();
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.locator('input[name="desiredLimits"]').click();
    await page.locator('input[name="desiredLimits"]').fill('99999');
    await page.locator('input[name="desiredLimits"]').press('ControlOrMeta+a');
    await page.locator('input[name="desiredLimits"]').press('ControlOrMeta+c');
    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(1).fill('99999');
    await page.locator('input[name="premium"]').click();
    await page.locator('input[name="premium"]').fill('99999');
    await page.locator('input[name="rate"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="rate"]').fill('99999');
    await page.getByRole('row', { name: '99999' }).locator('input[name="deductibleSIR"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '99999' }).locator('input[name="deductibleSIR"]').fill('99999');
    await page.locator('input[name="limits"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="limits"]').fill('99999');
    await page.locator('input[name="carrier"]').click();
    await page.locator('input[name="carrier"]').fill('test');
    await page.getByRole('checkbox').first().check();
    await page.getByRole('checkbox').nth(1).check();
    await page.locator('input[name="retroDate"]').fill('2026-12-09');
    await page.getByRole('checkbox').nth(3).check();
    await page.getByRole('checkbox').nth(2).check();
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td > .form-control').first().click();
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td > .form-control').first().fill('200');
    await page.locator('tr:nth-child(2) > td > .form-control').first().click();
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td > .form-control').first().click();
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td > .form-control').first().fill('2000');
    await page.locator('tr:nth-child(2) > td > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td > .form-control').first().fill('2000');
    await page.locator('tr:nth-child(3) > td > .form-control').first().click();
    await page.locator('tr:nth-child(3) > td > .form-control').first().fill('2000');
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(2) > .form-control').first().click();
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(2) > .form-control').first().fill('test');
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(2) > .form-control').first().press('ControlOrMeta+a');
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(2) > .form-control').first().press('ControlOrMeta+c');
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .form-control').first().fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(2) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(2) > .form-control').first().fill('test');
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(3) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(3) > .form-control').first().fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(3) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(3) > .form-control').first().fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(3) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(3) > .form-control').first().fill('test');
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(4) > .form-control').first().click();
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(4) > .form-control').first().fill('9999');
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(4) > .form-control').first().press('ControlOrMeta+a');
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(4) > .form-control').first().press('ControlOrMeta+c');
    await page.locator('tr:nth-child(2) > td:nth-child(4) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(4) > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(3) > td:nth-child(4) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(4) > .form-control').first().fill('9999');
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(5) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.mb-2 > div > .table-responsive > .table > tbody > tr > td:nth-child(5) > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(2) > td:nth-child(5)').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(5) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(5) > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(3) > td:nth-child(5) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(5) > .form-control').first().fill('9999');
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td > .form-control').first().click();
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td > .form-control').first().fill('2000');
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td > .form-control').first().press('ControlOrMeta+a');
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td > .form-control').first().press('ControlOrMeta+c');
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(2) > td > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(2) > td > .form-control').first().fill('2000');
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(3) > td > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(3) > td > .form-control').first().fill('2000');
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td:nth-child(2)').first().click();
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td:nth-child(2) > .form-control').first().click();
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td:nth-child(2) > .form-control').first().fill('test');
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td:nth-child(2) > .form-control').first().press('ControlOrMeta+a');
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td:nth-child(2) > .form-control').first().press('ControlOrMeta+c');
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(2) > .form-control').fill('test');
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(3) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(3) > td:nth-child(2) > .form-control').fill('test');
    await page.locator('textarea').nth(2).click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('textarea').nth(2).fill('test');
    await page.locator('textarea').nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('textarea').nth(1).fill('test');
    await page.getByRole('row', { name: '2000 test', exact: true }).locator('textarea').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '2000 test', exact: true }).locator('textarea').fill('test');
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td:nth-child(4) > .form-control').first().click();
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td:nth-child(4) > .form-control').first().fill('999');
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td:nth-child(4) > .form-control').first().press('ControlOrMeta+a');
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td:nth-child(4) > .form-control').first().press('ControlOrMeta+c');
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(4) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(4) > .form-control').fill('999');
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(3) > td:nth-child(4) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(3) > td:nth-child(4) > .form-control').fill('999');
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(3) > td:nth-child(5) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(3) > td:nth-child(5) > .form-control').fill('999');
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(5) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.mb-4 > div > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(5) > .form-control').fill('999');
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td:nth-child(5) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(10) > div > .table-responsive > .table > tbody > tr > td:nth-child(5) > .form-control').first().fill('999');
    await page.locator('div').filter({ hasText: /^No$/ }).nth(1).click();
    await page.getByRole('checkbox').nth(5).check();
    await page.locator('div').filter({ hasText: /^Yes$/ }).nth(1).click();
    await page.getByRole('checkbox').nth(4).check();
    await page.locator('textarea[name="cancelledExplain"]').click();
    await page.locator('textarea[name="cancelledExplain"]').fill('999');
    await page.locator('textarea[name="cancelledExplain"]').press('ControlOrMeta+z');
    await page.locator('textarea[name="cancelledExplain"]').fill('test');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('button', { name: 'Confirm & Submit' }).first().click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await page.getByRole('button', { name: 'Confirm & Submit' }).nth(1).click();
    await page.locator('svg').click();
    await page.locator('#file-upload-input').setInputFiles(['test-document.pdf', 'test-image.png']);
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('checkbox', { name: 'I confirm that all answers' }).check();
    await page.getByRole('button', { name: 'Submit Application' }).click();
    await page.goto('https://cosmetic-manufacturing.gratusinc.org/step6');
    await page.getByRole('button', { name: '📄 View Filled PDF' }).click();
    await page.getByText('Close').click();
    await page.getByRole('button', { name: 'Start New Application' }).click();
});