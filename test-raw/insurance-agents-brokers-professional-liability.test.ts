import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://professional-liability.gratusinc.org/');
    await page.getByRole('button', { name: 'Start Application' }).click();
    await page.locator('input[name="fullName"]').click();
    await page.locator('input[name="fullName"]').fill('Test ND');
    await page.locator('input[name="fullName"]').press('ControlOrMeta+a');
    await page.locator('input[name="fullName"]').press('ControlOrMeta+c');
    await page.locator('input[name="dba"]').click();
    await page.locator('input[name="dba"]').fill('Test ND');
    await page.locator('input[name="homeOfficeAddress"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="homeOfficeAddress"]').fill('Test ND');
    await page.locator('input[name="physicalAddress"]').click();
    await page.locator('input[name="physicalAddress"]').fill('Test ND');
    await page.locator('input[name="fax"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="fax"]').fill('Test ND');
    await page.locator('input[name="phone"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="phone"]').fill('Test ND');
    await page.locator('input[name="fax"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="email"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="email"]').fill('Test ND');
    await page.locator('textarea[name="additionalLocations"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('textarea[name="additionalLocations"]').fill('Test ND');
    await page.locator('input[name="website"]').click();
    await page.locator('input[name="website"]').fill('Test ND');
    await page.locator('input[name="dateEstablished"]').fill('2026-12-10');
    await page.getByRole('radio').nth(2).check();
    await page.locator('div').filter({ hasText: /^Partnership$/ }).click();
    await page.getByRole('radio').nth(1).check();
    await page.getByRole('radio').first().check();
    await page.getByRole('radio').nth(2).check();
    await page.getByRole('textbox', { name: 'Please specify' }).click();
    await page.getByRole('textbox', { name: 'Please specify' }).fill('Test ND');
    await page.getByRole('radio').nth(4).check();
    await page.getByRole('radio').nth(3).check();
    await page.locator('textarea[name="controlledEntityName"]').click();
    await page.locator('textarea[name="controlledEntityName"]').fill('Test ND');
    await page.locator('input[name="nameChanged"]').nth(1).check();
    await page.locator('div').filter({ hasText: '1) Full Name of Applicant (' }).nth(5).click();
    await page.getByRole('radio').nth(5).check();
    await page.locator('textarea[name="predecessorName"]').click();
    await page.locator('textarea[name="predecessorName"]').fill('Test ND');
    await page.locator('input[name="managementChanged"]').nth(1).check();
    await page.locator('div').filter({ hasText: '1) Full Name of Applicant (' }).nth(5).click();
    await page.locator('input[name="managementChanged"]').first().check();
    await page.locator('textarea[name="managementChangedExplanation"]').click();
    await page.locator('textarea[name="managementChangedExplanation"]').fill('Test ND');
    await page.locator('input[name="clusterArrangements"]').nth(1).check();
    await page.locator('div').filter({ hasText: /^Yes$/ }).nth(3).click();
    await page.locator('input[name="clusterArrangements"]').first().check();
    await page.locator('textarea[name="clusterArrangementsExplanation"]').click();
    await page.locator('textarea[name="clusterArrangementsExplanation"]').fill('Test ND');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('Test ND');
    await page.getByRole('textbox').nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(1).fill('Test ND');
    await page.getByRole('textbox').nth(2).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(2).fill('Test ND');
    await page.getByRole('textbox').nth(3).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(3).fill('Test ND');
    await page.locator('input[name="nonAdmittedCarriersPercentage"]').click();
    await page.locator('input[name="nonAdmittedCarriersPercentage"]').fill('Test ND');
    await page.locator('input[name="admittedCarriersPercentage"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="admittedCarriersPercentage"]').fill('Test ND');
    await page.locator('div').filter({ hasText: /^No$/ }).nth(1).click();
    await page.getByRole('radio').nth(3).check();
    await page.getByRole('radio').nth(2).check();
    await page.locator('div:nth-child(4) > .table > tbody > tr > td > .form-control').first().click();
    await page.locator('div:nth-child(4) > .table > tbody > tr > td > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(2) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(2) > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(3) > .input-group > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(3) > .input-group > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(4) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(4) > .form-control').first().fill('Test ND');
    await page.getByRole('radio').nth(5).check();
    await page.getByText('Yes').nth(3).click();
    await page.locator('div').filter({ hasText: /^Yes$/ }).nth(2).click();
    await page.getByRole('radio').nth(4).check();
    await page.locator('form').click();
    await page.locator('textarea[name="selfInsuredExplanation"]').click();
    await page.locator('textarea[name="selfInsuredExplanation"]').fill('Test ND');
    await page.locator('textarea[name="terminatedCarriers"]').click();
    await page.locator('textarea[name="terminatedCarriers"]').fill('Test ND');
    await page.locator('td:nth-child(2) > .input-group > .form-control').first().click();
    await page.locator('td:nth-child(2) > .input-group > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(11) > .table-responsive > .table > tbody > tr > td:nth-child(3) > .input-group > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(11) > .table-responsive > .table > tbody > tr > td:nth-child(3) > .input-group > .form-control').first().fill('Test ND');
    await page.locator('td:nth-child(4) > .input-group > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(4) > .input-group > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(13) > .table-responsive > .table > tbody > tr > td:nth-child(4) > .input-group > .form-control').first().click();
    await page.locator('div:nth-child(13) > .table-responsive > .table > tbody > tr > td:nth-child(4) > .input-group > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(13) > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(4) > .input-group > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(13) > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(4) > .input-group > .form-control').fill('Test ND');
    await page.locator('.form-control.form-control-sm').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.form-control.form-control-sm').first().fill('Test ND');
    await page.locator('div:nth-child(13) > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(2) > .input-group > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(13) > .table-responsive > .table > tbody > tr:nth-child(2) > td:nth-child(2) > .input-group > .form-control').fill('Test ND');
    await page.locator('tr:nth-child(14) > td:nth-child(2) > .input-group > .form-control').click();
    await page.locator('tr:nth-child(14) > td:nth-child(2) > .input-group > .form-control').fill('Test ND');
    await page.locator('tr:nth-child(15) > td:nth-child(2)').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(15) > td:nth-child(2) > .input-group > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(15) > td:nth-child(2) > .input-group > .form-control').fill('Test ND');
    await page.getByRole('cell', { name: 'Other(Specify):' }).getByPlaceholder('Type').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('cell', { name: 'Other(Specify):' }).getByPlaceholder('Type').fill('Test ND');
    await page.locator('tr:nth-child(12) > td:nth-child(4) > .input-group > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(12) > td:nth-child(4) > .input-group > .form-control').fill('Test ND');
    await page.getByRole('cell', { name: 'Other (Specify):' }).getByPlaceholder('Type').click();
    await page.getByRole('cell', { name: 'Other (Specify):' }).getByPlaceholder('Type').fill('Test ND');
    await page.getByRole('cell', { name: 'Professional Liability (' }).getByPlaceholder('Type').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('cell', { name: 'Professional Liability (' }).getByPlaceholder('Type').fill('Test ND');
    await page.locator('div:nth-child(14) > .table-responsive > .table > tbody > tr:nth-child(3) > td:nth-child(2) > .input-group > .form-control').click();
    await page.locator('div:nth-child(14) > .table-responsive > .table > tbody > tr:nth-child(3) > td:nth-child(2) > .input-group > .form-control').fill('Test ND');
    await page.locator('div:nth-child(14) > .table-responsive > .table > tbody > tr:nth-child(5) > td:nth-child(2) > .input-group > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(14) > .table-responsive > .table > tbody > tr:nth-child(5) > td:nth-child(2) > .input-group > .form-control').fill('Test ND');
    await page.locator('div:nth-child(14) > .table-responsive > .table > tbody > tr:nth-child(4) > td:nth-child(4) > .input-group > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(14) > .table-responsive > .table > tbody > tr:nth-child(4) > td:nth-child(4) > .input-group > .form-control').fill('Test ND');
    await page.locator('div:nth-child(14) > .table-responsive > .table > tbody > tr:nth-child(5) > td:nth-child(4) > .input-group > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(14) > .table-responsive > .table > tbody > tr:nth-child(5) > td:nth-child(4) > .input-group > .form-control').fill('Test ND');
    await page.locator('input[name="agentBusiness"]').click();
    await page.locator('input[name="agentBusiness"]').fill('Test ND');
    await page.locator('input[name="brokerWholesaler"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="brokerWholesaler"]').fill('Test ND');
    await page.locator('input[name="managingGeneralAgent"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="managingGeneralAgent"]').fill('Test ND');
    await page.locator('input[name="reinsuranceIntermediary"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="reinsuranceIntermediary"]').fill('Test ND');
    await page.locator('input[name="surplusLinesBroker"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="surplusLinesBroker"]').fill('Test ND');
    await page.locator('input[name="directBillBasis"]').click();
    await page.locator('input[name="directBillBasis"]').fill('Test ND');
    await page.locator('input[name="stateAdministeredFund"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="stateAdministeredFund"]').fill('Test ND');
    await page.locator('input[name="mgaMguBusiness"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="mgaMguBusiness"]').fill('Test ND');
    await page.locator('input[name="riskManagementLossControl"]').nth(1).check();
    await page.locator('input[name="riskManagementLossControl"]').first().check();
    await page.locator('div').filter({ hasText: /^No$/ }).nth(5).click();
    await page.locator('input[name="titleInsurance"]').nth(1).check();
    await page.locator('input[name="titleInsurance"]').first().check();
    await page.locator('input[name="vehicleRegistration"]').nth(1).check();
    await page.locator('input[name="vehicleRegistration"]').first().check();
    await page.locator('input[name="premiumFinancing"]').nth(1).check();
    await page.locator('div:nth-child(25) > .col-md-3 > div > div').first().click();
    await page.locator('input[name="premiumFinancing"]').first().check();
    await page.locator('input[name="riskManagementAmount"]').click();
    await page.locator('input[name="riskManagementAmount"]').fill('Test ND');
    await page.locator('input[name="titleInsuranceAmount"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="titleInsuranceAmount"]').fill('Test ND');
    await page.locator('input[name="vehicleRegistrationAmount"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="vehicleRegistrationAmount"]').fill('Test ND');
    await page.locator('input[name="premiumFinancingAmount"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="premiumFinancingAmount"]').fill('Test ND');
    await page.locator('div:nth-child(28) > .table-responsive > .table > tbody > tr > td:nth-child(2)').first().click();
    await page.locator('div:nth-child(28) > .table-responsive > .table > tbody > tr > td:nth-child(2)').first().click();
    await page.locator('input[name="ownersOfficers"]').click();
    await page.locator('input[name="ownersOfficers"]').fill('Test ND');
    await page.locator('input[name="employedSolicitors"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="employedSolicitors"]').fill('Test ND');
    await page.locator('input[name="allOtherEmployees"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="allOtherEmployees"]').fill('Test ND');
    await page.locator('input[name="exclusiveContractors"]').click();
    await page.locator('input[name="exclusiveContractors"]').fill('Test ND');
    await page.locator('input[name="nonExclusiveContractors"]').click();
    await page.locator('input[name="nonExclusiveContractors"]').click();
    await page.locator('input[name="nonExclusiveContractors"]').click();
    await page.locator('input[name="nonExclusiveContractors"]').fill('Test ND');
    await page.locator('input[name="nonExclusiveContractors"]').dblclick();
    await page.locator('input[name="requireProfessionalLiability"]').nth(1).check();
    await page.locator('div').filter({ hasText: '10) Does the applicant' }).nth(5).click();
    await page.locator('input[name="requireProfessionalLiability"]').first().check();
    await page.locator('div:nth-child(30) > .table-responsive > .table > tbody > tr > td > .form-control').first().click();
    await page.locator('div:nth-child(30) > .table-responsive > .table > tbody > tr > td > .form-control').first().fill('');
    await page.locator('input[name="employedSolicitors"]').click();
    await page.locator('input[name="employedSolicitors"]').press('ControlOrMeta+a');
    await page.locator('input[name="employedSolicitors"]').press('ControlOrMeta+c');
    await page.locator('div:nth-child(30) > .table-responsive > .table > tbody > tr > td > .form-control').first().click();
    await page.locator('div:nth-child(30) > .table-responsive > .table > tbody > tr > td > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(30) > .table-responsive > .table > tbody > tr > td:nth-child(2) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(30) > .table-responsive > .table > tbody > tr > td:nth-child(2) > .form-control').first().fill('Test ND');
    await page.locator('td:nth-child(3) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(3) > .form-control').first().fill('Test ND');
    await page.locator('div:nth-child(30) > .table-responsive > .table > tbody > tr > td:nth-child(4) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(30) > .table-responsive > .table > tbody > tr > td:nth-child(4) > .form-control').first().fill('Test ND');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.locator('div').filter({ hasText: /^No$/ }).first().click();
    await page.getByRole('radio').first().check();
    await page.getByRole('radio').nth(1).check();
    await page.locator('div').filter({ hasText: /^Yes$/ }).first().click();
    await page.getByRole('radio').first().check();
    await page.locator('div').filter({ hasText: /^No$/ }).nth(1).click();
    await page.getByRole('radio').nth(3).check();
    await page.locator('div').filter({ hasText: /^Yes$/ }).nth(1).click();
    await page.getByRole('radio').nth(2).check();
    await page.getByRole('radio').nth(5).check();
    await page.getByRole('radio').nth(4).check();
    await page.locator('input[name="applicationsViaInternet"]').nth(1).check();
    await page.locator('input[name="applicationsViaInternet"]').first().check();
    await page.locator('input[name="dateStampMail"]').nth(1).check();
    await page.locator('div').filter({ hasText: /^Yes$/ }).nth(4).click();
    await page.locator('div').filter({ hasText: /^Yes$/ }).nth(4).click();
    await page.locator('input[name="dateStampMail"]').first().check();
    await page.locator('input[name="documentPhoneCalls"]').nth(1).check();
    await page.locator('input[name="documentPhoneCalls"]').first().check();
    await page.locator('input[name="maintainExpirationList"]').nth(1).check();
    await page.locator('input[name="maintainExpirationList"]').first().check();
    await page.locator('input[name="checkForAccuracy"]').nth(1).check();
    await page.locator('input[name="checkForAccuracy"]').first().check();
    await page.locator('input[name="maintainDiarySystem"]').nth(1).check();
    await page.locator('input[name="maintainDiarySystem"]').first().check();
    await page.locator('textarea[name="proceduresDescription"]').click();
    await page.locator('textarea[name="proceduresDescription"]').fill('Test ND');
    await page.locator('input[name="hasOrientationProgram"]').nth(1).check();
    await page.locator('input[name="hasOrientationProgram"]').first().check();
    await page.locator('input[name="signApplicationForms"]').nth(1).check();
    await page.locator('input[name="signApplicationForms"]').first().check();
    await page.locator('textarea[name="signApplicationDetails"]').click();
    await page.locator('textarea[name="signApplicationDetails"]').fill('Test ND');
    await page.locator('input[name="writtenSignOff"]').nth(1).check();
    await page.locator('input[name="writtenSignOff"]').first().check();
    await page.locator('input[name="writtenSignOff"]').nth(1).check();
    await page.locator('textarea[name="writtenSignOffDetails"]').click();
    await page.locator('textarea[name="writtenSignOffDetails"]').fill('Test ND');
    await page.locator('input[name="discloseFees"]').nth(1).check();
    await page.locator('input[name="discloseFees"]').first().check();
    await page.locator('input[name="discloseFees"]').nth(1).check();
    await page.locator('textarea[name="discloseFeesDetails"]').click();
    await page.locator('textarea[name="discloseFeesDetails"]').fill('Test ND');
    await page.locator('input[name="contractsCancelled"]').nth(1).check();
    await page.locator('input[name="contractsCancelled"]').first().check();
    await page.locator('textarea[name="contractsCancelledDetails"]').click();
    await page.locator('textarea[name="contractsCancelledDetails"]').fill('Test ND');
    await page.locator('input[name="subjectToInvestigation"]').nth(1).check();
    await page.locator('input[name="subjectToInvestigation"]').first().check();
    await page.locator('textarea[name="investigationDetails"]').click();
    await page.locator('textarea[name="investigationDetails"]').fill('Test ND');
    await page.locator('input[name="licenseRevoked"]').nth(1).check();
    await page.locator('input[name="licenseRevoked"]').first().check();
    await page.locator('input[name="priorApplicationDeclined"]').nth(1).check();
    await page.locator('input[name="priorApplicationDeclined"]').first().check();
    await page.locator('textarea[name="priorApplicationDetails"]').click();
    await page.locator('textarea[name="priorApplicationDetails"]').fill('Test ND');
    await page.locator('input[name="claimsMade"]').nth(1).check();
    await page.locator('input[name="claimsMade"]').first().check();
    await page.locator('form').click();
    await page.getByText('If yes, a Supplemental Claim').click();
    await page.locator('input[name="awareOfIncidents"]').nth(1).check();
    await page.locator('input[name="awareOfIncidents"]').first().check();
    await page.locator('textarea[name="incidentsDetails"]').click();
    await page.locator('textarea[name="incidentsDetails"]').fill('Test ND');
    await page.locator('input[type="text"]').first().click();
    await page.locator('input[type="text"]').first().fill('Test ND');
    await page.locator('input[type="text"]').nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[type="text"]').nth(1).fill('Test ND');
    await page.locator('input[type="text"]').nth(2).click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[type="text"]').nth(2).fill('Test ND');
    await page.locator('input[type="text"]').nth(3).click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[type="text"]').nth(3).fill('Test ND');
    await page.locator('input[type="text"]').nth(4).click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[type="text"]').nth(4).fill('Test ND');
    await page.getByRole('checkbox').check();
    await page.locator('div').filter({ hasText: /^If none, click here$/ }).click();
    await page.getByRole('checkbox').uncheck();
    await page.getByPlaceholder('mm/dd/yy').fill('2026-12-10');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.locator('textarea[name="computerSecurityMeasures"]').click();
    await page.locator('textarea[name="computerSecurityMeasures"]').fill('Test ND');
    await page.getByRole('radio').first().check();
    await page.getByRole('radio').nth(1).check();
    await page.getByRole('radio').first().check();
    await page.locator('textarea[name="cyberLiabilityDetails"]').click();
    await page.locator('textarea[name="cyberLiabilityDetails"]').fill('Test ND');
    await page.locator('textarea[name="computerSecurityMeasures"]').click();
    await page.getByRole('radio').nth(3).check();
    await page.getByRole('radio').nth(2).check();
    await page.locator('div').filter({ hasText: /^No$/ }).nth(2).click();
    await page.getByRole('radio').nth(5).check();
    await page.getByRole('radio').nth(4).check();
    await page.locator('textarea[name="sensitiveDataSecurity"]').click();
    await page.locator('textarea[name="sensitiveDataSecurity"]').fill('Test ND');
    await page.locator('textarea[name="mobileHardwareSecurity"]').click();
    await page.locator('textarea[name="mobileHardwareSecurity"]').fill('Test ND');
    await page.locator('input[name="securityBreaches"]').nth(1).check();
    await page.locator('input[name="securityBreaches"]').first().check();
    await page.locator('textarea[name="securityBreachesDetails"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('textarea[name="securityBreachesDetails"]').fill('Test ND');
    await page.locator('textarea[name="additionalComments"]').click();
    await page.locator('textarea[name="additionalComments"]').fill('Test ND');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.locator('div').filter({ hasText: '← BackNext →' }).nth(3).click();
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('checkbox', { name: 'I confirm that all' }).check();
    await page.getByRole('button', { name: 'OK, Proceed to Next Step' }).click();
    await page.getByRole('textbox', { name: 'Enter agency name' }).click();
    await page.getByRole('textbox', { name: 'Enter agency name' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter street address' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter street address' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter city' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter city' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter state' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter state' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter postal code' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter postal code' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter agent name' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter agent name' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter your full name' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter your full name' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter agent contact number' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter agent contact number' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter agent email' }).click();
    await page.getByRole('textbox', { name: 'Enter agent email' }).fill('ndelacruz@neitclem.com');
    await page.getByRole('textbox', { name: 'Enter agent email' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter agent email' }).press('ControlOrMeta+c');
    await page.getByRole('textbox', { name: 'Enter your email address' }).click();
    await page.getByRole('textbox', { name: 'Enter your email address' }).fill('ndelacruz@neitclem.com');
    await page.getByRole('textbox', { name: 'Enter any additional' }).click();
    await page.getByRole('textbox', { name: 'Enter any additional' }).fill('This is a test. No further action required.');
    await page.getByRole('textbox', { name: 'Enter agent name' }).click();
    await page.getByRole('textbox', { name: 'Enter agent name' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter agent name' }).press('ControlOrMeta+c');
    await page.getByRole('button', { name: '📁 Drag & drop files here or' }).click();
    await page.locator('input[type="file"]').setInputFiles(['test-document.pdf', 'test-image.png']);
    await page.getByRole('button', { name: '🖨️ Submit Application' }).click();
    await page.getByRole('button', { name: '📄 View PDF' }).click();
    await page.getByLabel('Close').click();
    await page.getByRole('button', { name: '🔄 Start New Application' }).click();
});