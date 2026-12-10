import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://garage.gratusinc.org/');
    await page.getByRole('button', { name: 'Start Application' }).click();
    await page.locator('input[name="autoAuctionDealer"]').click();
    await page.locator('input[name="autoAuctionDealer"]').fill('5');
    await page.locator('input[name="autoAuctionDealer"]').press('ControlOrMeta+a');
    await page.locator('input[name="autoAuctionDealer"]').press('ControlOrMeta+c');
    await page.locator('input[name="privatePassengerDealer"]').click();
    await page.locator('input[name="privatePassengerDealer"]').fill('5');
    await page.locator('input[name="electricVehicleDealer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="electricVehicleDealer"]').fill('5');
    await page.locator('input[name="heavyTruckDealer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="heavyTruckDealer"]').fill('5');
    await page.locator('input[name="trailersDealer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="trailersDealer"]').fill('5');
    await page.locator('input[name="motorhomeRVDealer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="motorhomeRVDealer"]').fill('5');
    await page.locator('input[name="autoAuctionService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="autoAuctionService"]').fill('5');
    await page.locator('input[name="privatePassengerService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="privatePassengerService"]').fill('5');
    await page.locator('input[name="electricVehicleService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="electricVehicleService"]').fill('1');
    await page.locator('input[name="electricVehicleService"]').press('ControlOrMeta+a');
    await page.locator('input[name="electricVehicleService"]').press('ControlOrMeta+c');
    await page.locator('input[name="heavyTruckService"]').click();
    await page.locator('input[name="heavyTruckService"]').fill('1');
    await page.locator('input[name="trailersService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="trailersService"]').fill('1');
    await page.locator('input[name="motorhomeRVService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="motorhomeRVService"]').fill('1');
    await page.locator('input[name="travelCamperService"]').click();
    await page.locator('input[name="travelCamperService"]').fill('1');
    await page.locator('input[name="travelCamperDealer"]').fill('-1');
    await page.locator('input[name="travelCamperDealer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="travelCamperDealer"]').fill('-11');
    await page.locator('input[name="atvsUTVsDealer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="travelCamperDealer"]').click();
    await page.locator('input[name="travelCamperDealer"]').press('ControlOrMeta+a');
    await page.locator('input[name="travelCamperDealer"]').fill('1');
    await page.locator('input[name="atvsUTVsDealer"]').click();
    await page.locator('input[name="atvsUTVsDealer"]').fill('1');
    await page.locator('input[name="atvsUTVsService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="atvsUTVsService"]').fill('1');
    await page.locator('input[name="motorcyclesService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="motorcyclesService"]').fill('1');
    await page.locator('input[name="motorcyclesDealer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="motorcyclesDealer"]').fill('1');
    await page.locator('input[name="busesDealer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="busesDealer"]').fill('1');
    await page.locator('input[name="busesService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="busesService"]').fill('1');
    await page.locator('input[name="farmEquipmentService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="farmEquipmentService"]').fill('1');
    await page.locator('input[name="farmEquipmentDealer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="farmEquipmentDealer"]').fill('1');
    await page.locator('input[name="constructionEquipmentDealer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="constructionEquipmentDealer"]').fill('1');
    await page.locator('input[name="constructionEquipmentService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="constructionEquipmentService"]').fill('1');
    await page.locator('input[name="boatsJetSkisService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="boatsJetSkisService"]').fill('1');
    await page.locator('input[name="boatsJetSkisDealer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="boatsJetSkisDealer"]').fill('1');
    await page.locator('input[name="salvagePartsDealer"]').click();
    await page.locator('input[name="salvagePartsDealer"]').fill('1');
    await page.locator('input[name="salvagePartsService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="salvagePartsService"]').fill('1');
    await page.locator('input[name="emergencyVehiclesService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="emergencyVehiclesService"]').fill('1');
    await page.locator('input[name="emergencyVehiclesDealer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="emergencyVehiclesDealer"]').fill('1');
    await page.locator('input[name="golfCartDealer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="golfCartDealer"]').fill('1');
    await page.locator('input[name="golfCartService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="golfCartService"]').fill('1');
    await page.locator('input[name="otherAutoTypeService"]').click();
    await page.locator('input[name="otherAutoTypeService"]').fill('1');
    await page.locator('input[name="otherAutoTypeDealer"]').click();
    await page.locator('input[name="otherAutoTypeDealer"]').fill('35');
    await page.locator('textarea[name="otherDescription"]').click();
    await page.locator('textarea[name="otherDescription"]').fill('test');
    await page.getByRole('button', { name: 'Complete: Auto Auction' }).click();
    await page.locator('input[name="applicantName"]').click();
    await page.locator('input[name="applicantName"]').fill('testND');
    await page.locator('input[name="auctionDays"]').click();
    await page.locator('input[name="auctionDays"]').fill('test');
    await page.locator('input[name="auctionDays"]').press('ControlOrMeta+a');
    await page.locator('input[name="auctionDays"]').press('ControlOrMeta+c');
    await page.getByRole('radio').nth(1).check();
    await page.getByRole('radio').first().check();
    await page.locator('input[name="auctionOpenTo"]').first().check();
    await page.getByRole('dialog').click();
    await page.locator('input[name="auctionOpenTo"]').nth(1).check();
    await page.locator('input[name="auctionOpenTo"]').nth(2).check();
    await page.locator('textarea[name="protectiveBarriers"]').click();
    await page.locator('textarea[name="protectiveBarriers"]').fill('test');
    await page.getByRole('radio').nth(3).check();
    await page.getByRole('radio').nth(2).check();
    await page.locator('input[name="liquorServed"]').nth(1).check();
    await page.getByRole('radio').nth(5).check();
    await page.getByRole('radio').nth(4).check();
    await page.getByRole('dialog').click();
    await page.locator('input[name="liquorServed"]').first().check();
    await page.locator('input[name="vendorsCertificatesObtained"]').nth(1).check();
    await page.locator('input[name="vendorsCertificatesObtained"]').first().check();
    await page.locator('input[name="transportToAuctionYourDrivers"]').click();
    await page.locator('input[name="transportToAuctionYourDrivers"]').fill('25');
    await page.locator('input[name="transportToAuctionYourDrivers"]').press('ControlOrMeta+a');
    await page.locator('input[name="transportToAuctionYourDrivers"]').press('ControlOrMeta+c');
    await page.locator('input[name="transportFromAuctionYourDrivers"]').click();
    await page.locator('input[name="transportFromAuctionYourDrivers"]').fill('25');
    await page.locator('input[name="transportToAuctionAutoOwner"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="transportToAuctionAutoOwner"]').fill('25');
    await page.locator('input[name="transportFromAuctionAutoOwner"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="transportFromAuctionAutoOwner"]').fill('25');
    await page.locator('input[name="transportToAuctionContractDrivers"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="transportToAuctionContractDrivers"]').fill('25');
    await page.locator('input[name="transportFromAuctionContractDrivers"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="transportFromAuctionContractDrivers"]').fill('25');
    await page.locator('input[name="transportFromAuctionHiredTransport"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="transportFromAuctionHiredTransport"]').fill('25');
    await page.locator('input[name="transportToAuctionHiredTransport"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="transportToAuctionHiredTransport"]').fill('25');
    await page.locator('input[name="driveAwayRadius"]').click();
    await page.locator('input[name="driveAwayRadius"]').fill('999');
    await page.locator('input[name="staffingCompanyUsed"]').nth(1).check();
    await page.locator('input[name="staffingCompanyUsed"]').first().check();
    await page.locator('input[name="staffingCompanyCertificates"]').nth(1).check();
    await page.locator('input[name="staffingCompanyCertificates"]').first().check();
    await page.locator('input[name="staffingCompanyAdditionalInsured"]').nth(1).check();
    await page.locator('input[name="staffingCompanyAdditionalInsured"]').first().check();
    await page.locator('input[name="checkMVRs"]').nth(1).check();
    await page.locator('input[name="checkMVRs"]').first().check();
    await page.locator('input[name="staffingAuctionDayCount"]').click();
    await page.locator('input[name="staffingAuctionDayCount"]').fill('999');
    await page.getByRole('dialog').click();
    await page.locator('input[name="staffingRequiresAdditionalInsured"]').nth(1).check();
    await page.locator('input[name="staffingRequiresAdditionalInsured"]').first().check();
    await page.locator('input[name="auctionNonAutoItems"]').nth(1).check();
    await page.locator('input[name="auctionNonAutoItems"]').first().check();
    await page.locator('textarea[name="nonAutoItemsDescription"]').click();
    await page.locator('textarea[name="nonAutoItemsDescription"]').fill('test');
    await page.getByRole('button', { name: 'Choose File' }).setInputFiles('test-document.pdf');
    await page.getByRole('button', { name: 'Save & Close' }).click();
    await page.locator('input[name="autoEquipmentSales"]').click();
    await page.locator('input[name="autoEquipmentSales"]').click();
    await page.locator('input[name="autoEquipmentSales"]').fill('9999');
    await page.locator('input[name="autoEquipmentSales"]').press('ControlOrMeta+a');
    await page.locator('input[name="autoEquipmentSales"]').press('ControlOrMeta+c');
    await page.locator('input[name="serviceRepair"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="serviceRepair"]').fill('9999');
    await page.locator('input[name="autoPartsSupplyStores"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="autoPartsSupplyStores"]').fill('9999');
    await page.locator('.table.table-bordered.table-hover > tbody > tr:nth-child(4) > td:nth-child(2)').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="carWashesSelfService"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="carWashesSelfService"]').fill('9999');
    await page.locator('input[name="convenienceStore"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="convenienceStore"]').fill('9999');
    await page.locator('input[name="gasolineStations"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="gasolineStations"]').fill('9999');
    await page.locator('input[name="gasolineStationsFullService"]').check();
    await page.locator('input[name="gasolineStationsSelfService"]').check();
    await page.getByRole('row', { name: 'Gasoline Stations (13454/' }).locator('input[name="upholstery"]').click();
    await page.getByRole('row', { name: 'Gasoline Stations (13454/' }).locator('input[name="upholstery"]').fill('9999');
    await page.locator('input[name="cleaningOutsideSurfaces"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="cleaningOutsideSurfaces"]').fill('9999');
    await page.locator('input[name="mobileHomeSalesAgencies"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="mobileHomeSalesAgencies"]').fill('9999');
    await page.locator('input[name="machineryEquipmentDealer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="machineryEquipmentDealer"]').fill('9999');
    await page.locator('input[name="glassDealersGlaziers"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="glassDealersGlaziers"]').fill('9999');
    await page.locator('input[name="gasDealersLPG"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="gasDealersLPG"]').fill('9999');
    await page.getByRole('checkbox').nth(2).check();
    await page.getByRole('checkbox').nth(3).check();
    await page.getByRole('checkbox').nth(2).uncheck();
    await page.getByRole('checkbox').nth(3).uncheck();
    await page.locator('input[name="keyControlsDuringBusiness"]').click();
    await page.locator('input[name="keyControlsDuringBusiness"]').fill('9999');
    await page.locator('input[name="keyControlsAfterBusiness"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="keyControlsAfterBusiness"]').fill('9999');
    await page.locator('input[name="keyBoxLocation"]').click();
    await page.locator('input[name="keyBoxLocation"]').fill('test');
    await page.locator('input[name="keyBoxLocation"]').press('ControlOrMeta+a');
    await page.locator('input[name="keyBoxLocation"]').press('ControlOrMeta+c');
    await page.locator('div').filter({ hasText: /^No$/ }).first().click();
    await page.getByRole('checkbox').nth(5).check();
    await page.getByRole('checkbox').nth(4).check();
    await page.locator('input[name="pickupMaxRadius"]').click();
    await page.locator('div:nth-child(2) > .row > div:nth-child(2) > .mb-3 > .mb-1 > .form-check-input').check();
    await page.locator('div:nth-child(2) > .row > div:nth-child(2) > .mb-3 > .mb-1 > .form-check-input').uncheck();
    await page.locator('input[name="pickupMaxRadius"]').click();
    await page.locator('input[name="pickupMaxRadius"]').fill('test');
    await page.locator('input[name="pickupTimesPerWeek"]').click();
    await page.locator('div:nth-child(2) > .row > div > .mb-3 > .mb-1 > .form-check-input').first().check();
    await page.locator('div:nth-child(2) > .row > div > .mb-3 > .mb-1 > .form-check-input').first().uncheck();
    await page.locator('input[name="pickupTimesPerWeek"]').click();
    await page.locator('input[name="pickupTimesPerWeek"]').fill('test');
    await page.locator('div:nth-child(5) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(5) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('textarea[name="towingRecoveryExplain"]').click();
    await page.locator('textarea[name="towingRecoveryExplain"]').fill('test');
    await page.locator('div:nth-child(3) > .mb-3 > .mb-1').click();
    await page.locator('div:nth-child(3) > .mb-3 > .mb-1 > .form-check-input').check();
    await page.locator('div:nth-child(3) > .mb-3 > .mb-1 > .form-check-input').uncheck();
    await page.locator('input[name="autoTransportCustomers"]').click();
    await page.locator('input[name="autoTransportCustomers"]').fill('');
    await page.locator('input[name="autoTransportDrivers"]').click();
    await page.locator('input[name="autoTransportCustomers"]').click();
    await page.locator('input[name="autoTransportCustomers"]').fill('99');
    await page.locator('input[name="autoTransportDrivers"]').click();
    await page.locator('input[name="autoTransportCustomers"]').fill('50');
    await page.locator('input[name="autoTransportDrivers"]').click();
    await page.locator('input[name="autoTransportDrivers"]').fill('75');
    await page.locator('input[name="autoTransportDrivers"]').click();
    await page.locator('input[name="autoTransportDrivers"]').fill('25');
    await page.locator('input[name="autoTransportDrivers"]').press('ControlOrMeta+a');
    await page.locator('input[name="autoTransportDrivers"]').press('ControlOrMeta+c');
    await page.locator('.col-md-4 > .mb-3 > .mb-1 > .form-check-input').first().check();
    await page.locator('.col-md-4 > .mb-3 > .mb-1 > .form-check-input').first().uncheck();
    await page.locator('input[name="autoTransportCarrier"]').click();
    await page.locator('input[name="autoTransportCarrier"]').fill('25');
    await page.locator('div:nth-child(4) > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(4) > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(7) > div > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(7) > div > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(2) > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(2) > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(3) > .mb-1 > .form-check-input').check();
    await page.locator('div:nth-child(3) > .mb-1 > .form-check-input').uncheck();
    await page.locator('input[name="loanedAutosAttach"]').click();
    await page.locator('input[name="loanedAutosAttach"]').fill('25');
    await page.locator('.card-body').first().click();
    await page.locator('input[name="loanedAutosAttach"]').fill('test');
    await page.locator('div:nth-child(7) > div:nth-child(4) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(7) > div:nth-child(4) > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(5) > .mb-1 > .form-check-input').check();
    await page.locator('div:nth-child(5) > .mb-1 > .form-check-input').dblclick();
    await page.locator('input[name="separateInsuranceCarrier"]').click();
    await page.locator('input[name="separateInsuranceCarrier"]').fill('test');
    await page.locator('div:nth-child(8) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(8) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(2) > div > .text-end > div:nth-child(2)').first().click();
    await page.locator('div:nth-child(2) > div > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(2) > div > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(2) > div:nth-child(2) > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(2) > div:nth-child(2) > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(9) > .align-items-start > .text-end > div:nth-child(2)').click();
    await page.locator('div:nth-child(9) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(9) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(9) > div:nth-child(2) > .row > div > .mb-3 > .mb-1 > .form-check-input').first().check();
    await page.locator('div:nth-child(9) > div:nth-child(2) > .row > div > .mb-3 > .mb-1 > .form-check-input').first().uncheck();
    await page.locator('input[name="employeesTimesPerWeek"]').click();
    await page.locator('input[name="employeesTimesPerWeek"]').fill('test');
    await page.locator('div:nth-child(9) > div:nth-child(2) > .row > div:nth-child(2) > .mb-3 > .mb-1 > .form-check-input').check();
    await page.locator('div:nth-child(9) > div:nth-child(2) > .row > div:nth-child(2) > .mb-3 > .mb-1 > .form-check-input').dblclick();
    await page.locator('input[name="employeesRadiusTraveled"]').click();
    await page.locator('input[name="employeesRadiusTraveled"]').fill('test');
    await page.locator('div:nth-child(2) > .mb-1 > .form-check-input').check();
    await page.locator('div:nth-child(2) > .mb-1 > .form-check-input').uncheck();
    await page.locator('input[name="employeesDuties"]').click();
    await page.locator('input[name="employeesDuties"]').fill('test');
    await page.locator('div:nth-child(10) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(10) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('textarea[name="racingAutosDetails"]').click();
    await page.locator('textarea[name="racingAutosDetails"]').fill('test');
    await page.locator('div:nth-child(11) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(11) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('textarea[name="specialEventsDescribe"]').click();
    await page.locator('textarea[name="specialEventsDescribe"]').fill('test');
    await page.locator('div:nth-child(11) > div:nth-child(2) > div:nth-child(2) > .mb-1 > .form-check-input').check();
    await page.locator('div:nth-child(11) > div:nth-child(2) > div:nth-child(2) > .mb-1 > .form-check-input').uncheck();
    await page.locator('input[name="specialEventsPerYear"]').click();
    await page.locator('input[name="specialEventsPerYear"]').fill('test');
    await page.locator('th:nth-child(2) > .form-check > .form-check-input').check();
    await page.locator('th:nth-child(2) > .form-check > .form-check-input').uncheck();
    await page.locator('th:nth-child(3) > .form-check > .form-check-input').check();
    await page.locator('th:nth-child(3) > .form-check > .form-check-input').dblclick();
    await page.locator('input[name="dealerLoanSellRent"]').nth(1).check();
    await page.locator('input[name="dealerLoanSellRent"]').first().check();
    await page.locator('input[name="dealerPlatesCount"]').click();
    await page.locator('input[name="dealerPlatesCount"]').fill('test');
    await page.locator('input[name="dealerPlatesCount"]').press('ControlOrMeta+a');
    await page.locator('input[name="dealerPlatesCount"]').press('ControlOrMeta+c');
    await page.locator('input[name="dealerPlatesStoredLocation"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="dealerPlatesStoredLocation"]').fill('test');
    await page.locator('input[name="dealerPlatesUsedFor"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="dealerPlatesUsedFor"]').fill('test');
    await page.locator('input[name="dealerPlateNumbers"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="dealerPlateNumbers"]').fill('test');
    await page.locator('input[name="transporterLoanSellRent"]').nth(1).check();
    await page.getByRole('cell', { name: 'Yes No' }).nth(1).click();
    await page.locator('input[name="transporterLoanSellRent"]').first().check();
    await page.locator('input[name="transporterPlatesCount"]').click();
    await page.locator('input[name="transporterPlatesCount"]').fill('test');
    await page.locator('input[name="transporterPlatesStoredLocation"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="transporterPlatesStoredLocation"]').fill('test');
    await page.locator('input[name="transporterPlatesUsedFor"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="transporterPlatesUsedFor"]').fill('test');
    await page.locator('input[name="transporterPlateNumbers"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="transporterPlateNumbers"]').fill('test');
    await page.locator('.mb-3 > .form-check-input').check();
    await page.locator('.mb-3 > .form-check-input').dblclick();
    await page.locator('td:nth-child(8) > .form-control').click();
    await page.locator('td:nth-child(8) > .form-control').fill('test');
    await page.locator('td:nth-child(7) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(7) > .form-control').fill('test');
    await page.locator('td:nth-child(6) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(6) > .form-control').fill('test');
    await page.locator('td:nth-child(5) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(5) > .form-control').fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(4) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(4) > .form-control').fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(3) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(3) > .form-control').fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(2) > .form-control').fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr > td > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr > td > .form-control').first().fill('test');
    await page.locator('td:nth-child(9) > .form-control').click();
    await page.locator('td:nth-child(9) > .form-control').fill('test');
    await page.locator('td:nth-child(10) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(10) > .form-control').fill('test');
    await page.getByRole('button', { name: '+ Add New' }).click();
    await page.locator('tr:nth-child(2) > td:nth-child(10) > .form-control').click();
    await page.locator('tr:nth-child(2) > td:nth-child(10) > .form-control').fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(9) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(9) > .form-control').fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(8) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(8) > .form-control').fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(7) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(7) > .form-control').fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(6) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(6) > .form-control').fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(5) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(5) > .form-control').fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(2) > td:nth-child(4) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(2) > td:nth-child(4) > .form-control').fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(2) > td > .form-control').first().click();
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(2) > td > .form-control').first().fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > .form-control').fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(2) > td:nth-child(3) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(2) > td:nth-child(3) > .form-control').fill('test');
    await page.locator('div:nth-child(6) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(6) > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(6) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('textarea[name="allDriversListedExplain"]').click();
    await page.locator('textarea[name="allDriversListedExplain"]').fill('test');
    await page.getByRole('checkbox', { name: 'Not Applicable' }).first().check();
    await page.getByRole('checkbox', { name: 'Not Applicable' }).first().uncheck();
    await page.locator('fieldset > div > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('fieldset > div > .text-end > div > .form-check-input').first().check();
    await page.getByText('Dealer or Wholesaler ID#Dealer license type:RetailWholesaleOther:If wholesale,').click();
    await page.locator('input[name="dealerWholesalerId"]').click();
    await page.locator('input[name="dealerWholesalerId"]').fill('test');
    await page.locator('div').filter({ hasText: /^Retail$/ }).nth(1).click();
    await page.locator('input[name="licenseTypeRetail"]').check();
    await page.locator('input[name="licenseTypeWholesale"]').check();
    await page.locator('input[name="licenseTypeOther"]').check();
    await page.locator('input[name="licenseTypeOtherText"]').click();
    await page.locator('input[name="licenseTypeOtherText"]').fill('test');
    await page.locator('div:nth-child(3) > .text-end > div:nth-child(2)').first().click();
    await page.locator('div:nth-child(3) > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(3) > .text-end > div > .form-check-input').first().check();
    await page.locator('input[name="autosSoldPerYear"]').click();
    await page.locator('input[name="autosSoldPerYear"]').fill('');
    await page.locator('div').filter({ hasText: /^2\. How many autos do you sell per year\?$/ }).nth(1).click();
    await page.locator('input[name="autosSoldPerYear"]').fill('99');
    await page.locator('input[name="consignmentPercent"]').click();
    await page.locator('input[name="consignmentPercent"]').fill('25');
    await page.locator('input[name="wholesalePercent"]').click();
    await page.locator('input[name="wholesalePercent"]').fill('25');
    await page.locator('input[name="retailPercent"]').click();
    await page.locator('input[name="retailPercent"]').fill('50');
    await page.locator('.mb-3 > div > div > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('.mb-3 > div > div > .text-end > div').first().click();
    await page.locator('.mb-3 > div > div > .text-end > div > .form-check-input').first().check();
    await page.locator('.mb-3 > div > div:nth-child(2) > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('.mb-3 > div > div:nth-child(2) > .text-end > div > .form-check-input').first().check();
    await page.locator('.mb-3 > div > div:nth-child(3) > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('.mb-3 > div > div:nth-child(3) > .text-end > div > .form-check-input').first().check();
    await page.locator('.mb-3 > div > div:nth-child(4) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('.mb-3 > div > div:nth-child(4) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('input[name="testDriveDescribe"]').click();
    await page.locator('input[name="testDriveDescribe"]').fill('test');
    await page.locator('div:nth-child(5) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(5) > .text-end > div > .form-check-input').first().check();
    await page.locator('fieldset > div:nth-child(6) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('fieldset > div:nth-child(6) > .align-items-start > .text-end').first().click();
    await page.locator('fieldset > div:nth-child(6) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('input[name="subcontractWorkType"]').click();
    await page.locator('input[name="subcontractWorkType"]').fill('test');
    await page.locator('div:nth-child(6) > div:nth-child(2) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(6) > div:nth-child(2) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('input[name="salesPhonePercent"]').click();
    await page.locator('input[name="salesPhonePercent"]').fill('25');
    await page.locator('input[name="salesAuctionsPercent"]').click();
    await page.locator('input[name="salesAuctionsPercent"]').fill('25');
    await page.locator('input[name="salesLocationPercent"]').click();
    await page.locator('input[name="salesLocationPercent"]').fill('25');
    await page.locator('input[name="salesInternetPercent"]').click();
    await page.locator('input[name="salesInternetPercent"]').fill('25');
    await page.locator('div:nth-child(8) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(8) > .text-end > div > .form-check-input').first().check();
    await page.locator('input[name="whenTransferTitle"]').click();
    await page.locator('input[name="whenTransferTitle"]').fill('test');
    await page.locator('div:nth-child(9) > div > div:nth-child(2) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(9) > div > div:nth-child(2) > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(3) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(3) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('.mb-3 > div > div:nth-child(4) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('.mb-3 > div > div:nth-child(4) > .text-end').click();
    await page.locator('.mb-3 > div > div:nth-child(4) > .text-end > div > .form-check-input').first().check();
    await page.locator('fieldset > div:nth-child(10) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('fieldset > div:nth-child(10) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(10) > div:nth-child(2) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(10) > div:nth-child(2) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('input[name="autosTransportedToPort"]').click();
    await page.locator('input[name="autosTransportedToPort"]').fill('test');
    await page.locator('fieldset > div:nth-child(11) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('fieldset > div:nth-child(11) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(11) > div:nth-child(2) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(11) > div:nth-child(2) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(12) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(12) > .text-end > div > .form-check-input').first().check();
    await page.locator('fieldset > div:nth-child(13) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('fieldset > div:nth-child(13) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('input[name="insuredRadius"]').click();
    await page.locator('input[name="insuredRadius"]').fill('test');
    await page.locator('input[name="insuredTimesPerMonth"]').click();
    await page.locator('input[name="insuredTimesPerMonth"]').fill('99');
    await page.locator('input[name="insuredEmployeesPercent"]').click();
    await page.locator('input[name="insuredEmployeesPercent"]').fill('50');
    await page.locator('input[name="contractDriversDeliveryPercent"]').click();
    await page.locator('input[name="contractDriversDeliveryPercent"]').fill('25');
    await page.locator('input[name="hiredTransporterPercent"]').click();
    await page.locator('input[name="hiredTransporterPercent"]').fill('25');
    await page.locator('input[name="statesTravelTo"]').click();
    await page.locator('input[name="statesTravelTo"]').fill('test');
    await page.locator('input[name="travelNewYork"]').check();
    await page.locator('input[name="travelNewJersey"]').check();
    await page.locator('input[name="travelMichigan"]').check();
    await page.locator('div').filter({ hasText: /^Illinois$/ }).first().click();
    await page.locator('input[name="travelIllinois"]').check();
    await page.locator('input[name="travelOver500MilesFrequency"]').click();
    await page.locator('input[name="travelOver500MilesFrequency"]').fill('test');
    await page.locator('input[name="furthestDistancePurchase"]').click();
    await page.locator('input[name="furthestDistancePurchase"]').fill('test');
    await page.locator('div:nth-child(15) > div:nth-child(2) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(15) > div:nth-child(2) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('input[name="contractDriversPerYear"]').click();
    await page.locator('input[name="contractDriversPerYear"]').fill('');
    await page.getByText('14. If you use contract').click();
    await page.locator('input[name="contractDriversPerYear"]').fill('99');
    await page.getByRole('checkbox', { name: 'Not Applicable' }).nth(1).check();
    await page.getByRole('checkbox', { name: 'Not Applicable' }).nth(1).uncheck();
    await page.locator('input[name="oilLube"]').click();
    await page.locator('input[name="oilLube"]').fill('5');
    await page.locator('input[name="oilLube"]').press('ControlOrMeta+a');
    await page.locator('input[name="oilLube"]').press('ControlOrMeta+c');
    await page.locator('input[name="tuneUp"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="tuneUp"]').fill('5');
    await page.locator('input[name="muffler"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="muffler"]').fill('5');
    await page.locator('input[name="radiator"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="radiator"]').fill('5');
    await page.locator('input[name="electrical"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="electrical"]').fill('5');
    await page.locator('input[name="brakes"]').click();
    await page.locator('input[name="brakes"]').fill('5');
    await page.locator('input[name="hitchesBoltOrWeld"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="hitchesBoltOrWeld"]').fill('5');
    await page.getByRole('row', { name: 'Upholstery Suspension (other' }).locator('input[name="upholstery"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: 'Upholstery Suspension (other' }).locator('input[name="upholstery"]').fill('5');
    await page.locator('input[name="tires"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="tires"]').fill('5');
    await page.locator('input[name="framework"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="framework"]').fill('5');
    await page.locator('input[name="paintingClearCoat"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="paintingClearCoat"]').fill('5');
    await page.locator('input[name="valet"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="valet"]').fill('5');
    await page.locator('input[name="rebuilding"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="rebuilding"]').fill('5');
    await page.locator('input[name="airBag"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="airBag"]').fill('5');
    await page.locator('input[name="otherLeft"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="otherLeft"]').fill('5');
    await page.locator('input[name="bodyWork"]').click();
    await page.locator('input[name="bodyWork"]').fill('5');
    await page.locator('input[name="washDetail"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="washDetail"]').fill('5');
    await page.locator('input[name="windowTint"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="windowTint"]').fill('5');
    await page.locator('input[name="accessoryInstall"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="accessoryInstall"]').fill('5');
    await page.locator('input[name="transmission"]').click();
    await page.locator('input[name="transmission"]').fill('.5');
    await page.locator('input[name="windshield"]').click();
    await page.locator('input[name="windshield"]').fill('.5');
    await page.locator('input[name="liftKitInstall"]').click();
    await page.locator('input[name="liftKitInstall"]').fill('.5');
    await page.locator('input[name="suspension"]').click();
    await page.locator('input[name="suspension"]').fill('.5');
    await page.locator('input[name="performanceModifications"]').click();
    await page.locator('input[name="performanceModifications"]').fill('.5');
    await page.locator('input[name="wheelAlignment"]').click();
    await page.locator('input[name="wheelAlignment"]').fill('.5');
    await page.locator('input[name="lpg"]').click();
    await page.locator('input[name="lpg"]').fill('.5');
    await page.locator('input[name="restoration"]').click();
    await page.locator('input[name="restoration"]').fill('.5');
    await page.locator('input[name="breathalyzerInterlock"]').click();
    await page.locator('input[name="breathalyzerInterlock"]').fill('0.25');
    await page.locator('input[name="storage"]').click();
    await page.locator('input[name="storage"]').fill('0.25');
    await page.locator('input[name="towingPercent"]').click();
    await page.locator('input[name="towingPercent"]').fill('.5');
    await page.locator('input[name="otherDescription"]').click();
    await page.locator('input[name="otherDescription"]').fill('5');
    await page.locator('div').filter({ hasText: /^Other Description:$/ }).nth(1).click();
    await page.locator('input[name="otherDescription"]').fill('test');
    await page.getByRole('button', { name: 'Collision & Restoration' }).click();
    await page.locator('input[name="applicantName"]').click();
    await page.locator('input[name="applicantName"]').fill('Test ND');
    await page.locator('textarea[name="trainingExperience"]').click();
    await page.locator('textarea[name="trainingExperience"]').fill('test');
    await page.locator('textarea[name="trainingExperience"]').press('ControlOrMeta+a');
    await page.locator('textarea[name="trainingExperience"]').press('ControlOrMeta+c');
    await page.locator('textarea[name="autosRestored"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('textarea[name="autosRestored"]').fill('test');
    await page.locator('input[name="restorationType"]').first().check();
    await page.locator('input[name="restorationType"]').nth(1).check();
    await page.locator('input[name="restorationType"]').nth(2).check();
    await page.getByRole('radio').nth(1).check();
    await page.getByRole('radio').first().check();
    await page.locator('textarea[name="frameRepairMethod"]').click();
    await page.locator('textarea[name="frameRepairMethod"]').fill('test');
    await page.locator('input[name="frameCuttingJobs"]').click();
    await page.locator('input[name="frameCuttingJobs"]').fill('test');
    await page.getByRole('radio').nth(3).check();
    await page.getByRole('dialog').click();
    await page.getByRole('radio').nth(2).check();
    await page.getByRole('radio').nth(5).check();
    await page.getByRole('radio').nth(4).check();
    await page.locator('input[name="sandblasting"]').nth(1).check();
    await page.getByRole('dialog').click();
    await page.getByText('Do you perform sandblasting?YesNo').click();
    await page.locator('input[name="sandblasting"]').first().check();
    await page.locator('textarea[name="sandblastingDetails"]').click();
    await page.locator('textarea[name="sandblastingDetails"]').fill('test');
    await page.locator('textarea[name="partsWashingSystems"]').click();
    await page.locator('textarea[name="partsWashingSystems"]').fill('test');
    await page.locator('input[name="solventsFireCabinet"]').nth(1).check();
    await page.getByRole('dialog').click();
    await page.locator('input[name="solventsFireCabinet"]').first().check();
    await page.getByRole('dialog').click();
    await page.locator('input[name="disclaimersSigned"]').nth(1).check();
    await page.locator('input[name="disclaimersSigned"]').first().check();
    await page.getByRole('button', { name: 'Choose File' }).setInputFiles('test-document.pdf');
    await page.locator('textarea[name="warrantiesProvided"]').click();
    await page.locator('textarea[name="warrantiesProvided"]').fill('test');
    await page.locator('input[name="detailedRecords"]').nth(1).check();
    await page.locator('input[name="detailedRecords"]').first().check();
    await page.locator('input[name="autosWorkedSimultaneously"]').click();
    await page.locator('input[name="autosWorkedSimultaneously"]').fill('18');
    await page.locator('textarea[name="otherExplanation"]').click();
    await page.locator('textarea[name="otherExplanation"]').fill('test');
    await page.getByRole('button', { name: 'Save & Close' }).click();
    await page.getByRole('button', { name: 'Valet Supplemental' }).click();
    await page.locator('input[name="namedInsured"]').click();
    await page.locator('input[name="namedInsured"]').fill('Test ND');
    await page.locator('input[name="businessNameType"]').click();
    await page.locator('input[name="businessNameType"]').fill('Test');
    await page.locator('input[name="businessAddress"]').click();
    await page.locator('input[name="businessAddress"]').fill('test');
    await page.locator('input[name="businessAddress"]').press('ControlOrMeta+a');
    await page.locator('input[name="businessAddress"]').press('ControlOrMeta+c');
    await page.getByRole('radio').nth(1).check();
    await page.getByRole('radio').first().check();
    await page.locator('textarea[name="employeesSharedDescription"]').click();
    await page.locator('textarea[name="employeesSharedDescription"]').fill('test');
    await page.getByRole('radio').nth(3).check();
    await page.getByRole('radio').nth(2).check();
    await page.getByRole('radio').nth(5).check();
    await page.getByRole('radio').nth(4).check();
    await page.locator('textarea[name="differentLocationAddress"]').click();
    await page.locator('textarea[name="differentLocationAddress"]').fill('test');
    await page.locator('input[name="lotAttendedAlways"]').nth(1).check();
    await page.locator('input[name="lotAttendedAlways"]').first().check();
    await page.locator('input[name="lotAttendedAlways"]').nth(1).check();
    await page.locator('textarea[name="lotNotAttendedDescription"]').click();
    await page.locator('textarea[name="lotNotAttendedDescription"]').fill('test');
    await page.getByRole('dialog').click();
    await page.locator('input[name="spacesReservedParking"]').click();
    await page.locator('input[name="spacesReservedParking"]').fill('');
    await page.locator('input[name="selfParkingAllowed"]').nth(1).check();
    await page.locator('input[name="spacesReservedParking"]').click();
    await page.locator('input[name="spacesReservedParking"]').fill('7');
    await page.locator('input[name="selfParkingAllowed"]').first().check();
    await page.locator('textarea[name="selfParkingDescription"]').click();
    await page.locator('textarea[name="selfParkingDescription"]').fill('test');
    await page.locator('input[name="parkOnStreet"]').nth(1).check();
    await page.locator('input[name="parkOnStreet"]').first().check();
    await page.locator('input[name="driveStreetsMoreTwoLanes"]').nth(1).check();
    await page.locator('input[name="driveStreetsMoreTwoLanes"]').first().check();
    await page.locator('textarea[name="routeAndDiagram"]').click();
    await page.locator('textarea[name="routeAndDiagram"]').fill('test');
    await page.locator('input[name="valetSpecialEvents"]').nth(1).check();
    await page.locator('input[name="valetSpecialEvents"]').first().check();
    await page.locator('input[name="specialEventsPerMonth"]').click();
    await page.locator('input[name="specialEventsPerMonth"]').fill('5');
    await page.locator('input[name="valetPrivateDwellings"]').nth(1).check();
    await page.locator('input[name="valetPrivateDwellings"]').first().check();
    await page.locator('input[name="performTrafficControl"]').nth(1).check();
    await page.getByRole('dialog').click();
    await page.locator('input[name="performTrafficControl"]').first().check();
    await page.locator('input[name="provideConciergeServices"]').nth(1).check();
    await page.locator('input[name="provideConciergeServices"]').first().check();
    await page.locator('input[name="useThreePartTicket"]').nth(1).check();
    await page.locator('input[name="useThreePartTicket"]').first().check();
    await page.locator('input[name="useThreePartTicket"]').nth(1).check();
    await page.locator('textarea[name="ticketSystemDetails"]').click();
    await page.locator('textarea[name="ticketSystemDetails"]').fill('test');
    await page.locator('input[name="refuseKeysIntoxicated"]').nth(1).check();
    await page.locator('input[name="refuseKeysIntoxicated"]').first().check();
    await page.locator('textarea[name="keysStoredWhere"]').click();
    await page.locator('textarea[name="keysStoredWhere"]').fill('test');
    await page.locator('textarea[name="keyProcedureNotClaimed"]').click();
    await page.locator('textarea[name="keyProcedureNotClaimed"]').fill('test');
    await page.getByRole('button', { name: 'Save & Close' }).click();
    await page.getByRole('button', { name: 'Tire Dealer & Service Repair' }).click();
    await page.locator('input[name="namedInsured"]').click();
    await page.locator('input[name="namedInsured"]').fill('Test ND');
    await page.locator('input[name="newTiresPercent"]').click();
    await page.locator('input[name="newTiresPercent"]').fill('50');
    await page.locator('input[name="usedTiresPercent"]').click();
    await page.locator('input[name="usedTiresPercent"]').fill('50');
    await page.locator('input[name="privatePassenger_new"]').click();
    await page.locator('input[name="privatePassenger_new"]').fill('0');
    await page.getByRole('cell', { name: 'Private passenger type' }).click();
    await page.locator('input[name="privatePassenger_new"]').fill('5');
    await page.locator('input[name="heavyTruck_new"]').click();
    await page.locator('input[name="heavyTruck_new"]').fill('5');
    await page.locator('input[name="motorcycles_new"]').click();
    await page.locator('input[name="motorcycles_new"]').fill('5');
    await page.locator('input[name="buses_new"]').click();
    await page.locator('input[name="buses_new"]').fill('5');
    await page.locator('input[name="atvs_new"]').click();
    await page.locator('input[name="atvs_new"]').fill('5');
    await page.locator('input[name="farmEquipment_new"]').click();
    await page.locator('input[name="farmEquipment_new"]').fill('5');
    await page.locator('input[name="constructionEquipment_new"]').click();
    await page.locator('input[name="constructionEquipment_new"]').fill('5');
    await page.locator('input[name="other_new"]').click();
    await page.locator('input[name="other_new"]').fill('5');
    await page.locator('input[name="other_used"]').click();
    await page.locator('input[name="privatePassenger_used"]').click();
    await page.locator('input[name="privatePassenger_used"]').fill('5');
    await page.locator('input[name="heavyTruck_used"]').click();
    await page.locator('input[name="heavyTruck_used"]').fill('5');
    await page.locator('input[name="motorcycles_used"]').click();
    await page.locator('input[name="motorcycles_used"]').fill('5');
    await page.locator('input[name="buses_used"]').click();
    await page.locator('input[name="buses_used"]').fill('5');
    await page.locator('input[name="atvs_used"]').click();
    await page.locator('input[name="atvs_used"]').fill('5');
    await page.locator('input[name="farmEquipment_used"]').click();
    await page.locator('input[name="farmEquipment_used"]').fill('5');
    await page.locator('input[name="constructionEquipment_used"]').click();
    await page.locator('input[name="constructionEquipment_used"]').fill('5');
    await page.locator('input[name="other_used"]').click();
    await page.locator('input[name="other_used"]').fill('25');
    await page.getByRole('radio').nth(1).check();
    await page.getByRole('radio').first().check();
    await page.locator('input[name="salesReceipts"]').click();
    await page.locator('input[name="salesReceipts"]').click();
    await page.locator('input[name="salesReceipts"]').fill('9999');
    await page.getByRole('radio').nth(3).check();
    await page.getByRole('radio').nth(2).check();
    await page.getByRole('radio').nth(5).check();
    await page.getByRole('radio').nth(4).check();
    await page.locator('input[name="splitRimSafetyCage"]').nth(1).check();
    await page.locator('input[name="splitRimSafetyCage"]').first().check();
    await page.locator('input[name="sellTiresOverFiveYears"]').nth(1).check();
    await page.locator('input[name="sellTiresOverFiveYears"]').first().check();
    await page.locator('input[name="trainedDOTIdentification"]').nth(1).check();
    await page.locator('input[name="trainedDOTIdentification"]').first().check();
    await page.locator('textarea[name="qualityControlProcedures"]').click();
    await page.locator('textarea[name="qualityControlProcedures"]').fill('test');
    await page.getByRole('button', { name: 'Save & Close' }).click();
    await page.locator('input[name="yourPremisesPercent"]').click();
    await page.locator('input[name="yourPremisesPercent"]').fill('50');
    await page.locator('input[name="customerPremisesPercent"]').click();
    await page.locator('input[name="customerPremisesPercent"]').fill('25');
    await page.locator('input[name="roadsidePercent"]').click();
    await page.locator('input[name="roadsidePercent"]').fill('25');
    await page.locator('fieldset > div:nth-child(3) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('fieldset > div:nth-child(3) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('input[name="qualityControlDescribe"]').click();
    await page.locator('input[name="qualityControlDescribe"]').fill('test');
    await page.locator('fieldset > div:nth-child(4) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('fieldset > div:nth-child(4) > .text-end > div > .form-check-input').first().check();
    await page.locator('input[name="storedUsedTires"]').click();
    await page.locator('input[name="storedUsedTires"]').fill('test');
    await page.locator('input[name="storedAutomotiveFluids"]').click();
    await page.locator('input[name="storedAutomotiveFluids"]').fill('test');
    await page.locator('input[name="storedBatteries"]').click();
    await page.locator('input[name="storedBatteries"]').fill('test');
    await page.locator('div:nth-child(2) > .card-body > fieldset > div:nth-child(6) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(2) > .card-body > fieldset > div:nth-child(6) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('input[name="fabricateManufactureListing"]').click();
    await page.locator('input[name="fabricateManufactureListing"]').fill('test');
    await page.locator('fieldset > div:nth-child(7) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('fieldset > div:nth-child(7) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(7) > div:nth-child(2) > div > .text-end > div:nth-child(2)').first().click();
    await page.locator('div:nth-child(7) > div:nth-child(2) > div > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(7) > div:nth-child(2) > div > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(7) > div:nth-child(2) > div:nth-child(2) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(7) > div:nth-child(2) > div:nth-child(2) > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(7) > div:nth-child(2) > div:nth-child(3) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(7) > div:nth-child(2) > div:nth-child(3) > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(7) > div:nth-child(2) > div:nth-child(4) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(7) > div:nth-child(2) > div:nth-child(4) > .text-end > div > .form-check-input').first().check();
    await page.getByText('Inside?Yes NoOutside?Yes').click();
    await page.locator('input[name="weldingProtectiveSafeguards"]').click();
    await page.locator('input[name="weldingProtectiveSafeguards"]').fill('test');
    await page.locator('fieldset > div:nth-child(8) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('fieldset > div:nth-child(8) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('fieldset > div:nth-child(8) > div:nth-child(2) > div > .text-end > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('fieldset > div:nth-child(8) > div:nth-child(2) > div > .text-end > div > .form-check-input').first().check();
    await page.locator('fieldset > div:nth-child(8) > div:nth-child(2) > div:nth-child(2) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('fieldset > div:nth-child(8) > div:nth-child(2) > div:nth-child(2) > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(9) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(9) > .text-end > div').first().click();
    await page.locator('div:nth-child(9) > .text-end > div > .form-check-input').first().check();
    await page.locator('div:nth-child(2) > .card-body > fieldset > div:nth-child(10) > .align-items-start > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(2) > .card-body > fieldset > div:nth-child(10) > .align-items-start > .text-end > div > .form-check-input').first().check();
    await page.locator('input[name="frameCuttingTechniques"]').click();
    await page.locator('input[name="frameCuttingTechniques"]').fill('test');
    await page.locator('input[name="frameCuttingEndResult"]').click();
    await page.locator('input[name="frameCuttingEndResult"]').fill('test');
    await page.locator('div:nth-child(11) > .text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(11) > .text-end > div > .form-check-input').first().check();
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.locator('select[name="eachAccidentLimit"]').selectOption('$1,000,000');
    await page.locator('select[name="eachAccidentLimit"]').selectOption('$2,000,000');
    await page.locator('select[name="aggregateLimit"]').selectOption('1x');
    await page.locator('select[name="aggregateLimit"]').selectOption('2x');
    await page.locator('select[name="liabilityDeductible"]').selectOption('$0');
    await page.locator('select[name="liabilityDeductible"]').selectOption('$500');
    await page.locator('select[name="liabilityDeductible"]').selectOption('$1,000');
    await page.locator('select[name="personalInjuryAdvertising"]').selectOption('Covered');
    await page.locator('select[name="personalInjuryAdvertising"]').selectOption('Excluded');
    await page.locator('select[name="damageRentedPremises"]').selectOption('$50,000');
    await page.locator('select[name="damageRentedPremises"]').selectOption('$100,000');
    await page.locator('select[name="locationsOperationsMedical"]').selectOption('$500');
    await page.locator('select[name="locationsOperationsMedical"]').selectOption('$1,000');
    await page.locator('select[name="autoMedicalPayments"]').selectOption('$500');
    await page.locator('select[name="autoMedicalPayments"]').selectOption('$1,000');
    await page.locator('select[name="uninsuredMotorist"]').selectOption('Yes');
    await page.locator('select[name="uninsuredMotorist"]').selectOption('No');
    await page.getByText('COVERAGES REQUESTEDCovered').click();
    await page.locator('select[name="personalInjuryProtection"]').selectOption('No');
    await page.locator('select[name="personalInjuryProtection"]').selectOption('Yes');
    await page.locator('select[name="uninsuredMotorist"]').selectOption('Yes');
    await page.getByRole('checkbox', { name: 'Physical Damage Values (' }).check();
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('1');
    await page.locator('tr:nth-child(2) > td > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td > .form-control').first().fill('2');
    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(1).fill('9999');
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .form-control').first().fill('9999');
    await page.getByRole('textbox').nth(2).click();
    await page.getByRole('textbox').nth(2).fill('9999');
    await page.locator('tr:nth-child(2) > td:nth-child(3) > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(3) > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(2) > td:nth-child(4) > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(4) > .form-control').first().fill('9999');
    await page.getByRole('textbox').nth(3).click();
    await page.getByRole('textbox').nth(3).fill('9999');
    await page.getByRole('textbox').nth(4).click();
    await page.getByRole('textbox').nth(4).fill('99');
    await page.locator('tr:nth-child(2) > td:nth-child(5) > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(5) > .form-control').first().fill('99');
    await page.getByRole('textbox').nth(5).click();
    await page.getByRole('textbox').nth(5).fill('99');
    await page.locator('tr:nth-child(2) > td:nth-child(6) > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(6) > .form-control').first().fill('99');
    await page.locator('td:nth-child(7) > .form-control').first().click();
    await page.locator('td:nth-child(7) > .form-control').first().fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(7) > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(7) > .form-control').first().fill('test');
    await page.locator('div:nth-child(16) > .table > tbody > tr > td > .form-control').first().click();
    await page.locator('div:nth-child(16) > .table > tbody > tr > td > .form-control').first().fill('1');
    await page.locator('div:nth-child(16) > .table > tbody > tr:nth-child(2) > td > .form-control').first().click();
    await page.locator('div:nth-child(16) > .table > tbody > tr:nth-child(2) > td > .form-control').first().fill('2');
    await page.locator('div:nth-child(16) > .table > tbody > tr > td:nth-child(2) > .form-control').first().click();
    await page.locator('div:nth-child(16) > .table > tbody > tr > td:nth-child(2) > .form-control').first().fill('9999');
    await page.locator('div:nth-child(16) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > .form-control').click();
    await page.locator('div:nth-child(16) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > .form-control').fill('9999');
    await page.locator('div:nth-child(16) > .table > tbody > tr:nth-child(2) > td:nth-child(3) > .form-control').click();
    await page.locator('div:nth-child(16) > .table > tbody > tr:nth-child(2) > td:nth-child(3) > .form-control').fill('9999');
    await page.locator('div:nth-child(16) > .table > tbody > tr > td:nth-child(3) > .form-control').first().click();
    await page.locator('div:nth-child(16) > .table > tbody > tr > td:nth-child(3) > .form-control').first().fill('9999');
    await page.locator('div:nth-child(16) > .table > tbody > tr > td:nth-child(4) > .form-control').first().click();
    await page.locator('div:nth-child(16) > .table > tbody > tr > td:nth-child(4) > .form-control').first().fill('9999');
    await page.locator('div:nth-child(16) > .table > tbody > tr:nth-child(2) > td:nth-child(4) > .form-control').click();
    await page.locator('div:nth-child(16) > .table > tbody > tr:nth-child(2) > td:nth-child(4) > .form-control').fill('9999');
    await page.locator('div:nth-child(16) > .table > tbody > tr > td:nth-child(5) > .form-control').first().click();
    await page.locator('div:nth-child(16) > .table > tbody > tr > td:nth-child(5) > .form-control').first().fill('9999');
    await page.locator('div:nth-child(16) > .table > tbody > tr:nth-child(2) > td:nth-child(5) > .form-control').click();
    await page.locator('div:nth-child(16) > .table > tbody > tr:nth-child(2) > td:nth-child(5) > .form-control').fill('9999');
    await page.locator('div:nth-child(16) > .table > tbody > tr > td:nth-child(6) > .form-control').first().click();
    await page.locator('div:nth-child(16) > .table > tbody > tr > td:nth-child(6) > .form-control').first().fill('9999');
    await page.locator('div:nth-child(16) > .table > tbody > tr:nth-child(2) > td:nth-child(6) > .form-control').click();
    await page.locator('div:nth-child(16) > .table > tbody > tr:nth-child(2) > td:nth-child(6) > .form-control').fill('9999');
    await page.locator('div:nth-child(16) > .table > tbody > tr > td:nth-child(7) > .form-control').first().click();
    await page.locator('div:nth-child(16) > .table > tbody > tr > td:nth-child(7) > .form-control').first().fill('test');
    await page.locator('div:nth-child(16) > .table > tbody > tr:nth-child(2) > td:nth-child(7) > .form-control').click();
    await page.locator('div:nth-child(16) > .table > tbody > tr:nth-child(2) > td:nth-child(7) > .form-control').fill('test');
    await page.getByRole('checkbox', { name: 'Not Applicable' }).check();
    await page.getByRole('checkbox', { name: 'Not Applicable' }).uncheck();
    await page.locator('textarea[name="additionalInsured"]').click();
    await page.locator('textarea[name="additionalInsured"]').fill('test');
    await page.locator('textarea[name="waiverOfSubrogation"]').click();
    await page.locator('textarea[name="waiverOfSubrogation"]').fill('test');
    await page.locator('input[name="additionalInsuredPrimary"]').click();
    await page.locator('input[name="additionalInsuredPrimary"]').click();
    await page.locator('input[name="additionalInsuredPrimary"]').fill('test');
    await page.getByRole('checkbox').nth(5).check();
    await page.getByText('YesNo').nth(2).click();
    await page.getByRole('checkbox').nth(4).check();
    await page.locator('.align-items-center > .d-flex > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('.align-items-center > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(3) > .d-flex > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(3) > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(4) > .d-flex > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(4) > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(5) > .d-flex > div:nth-child(2) > .form-check-input').first().check();
    await page.locator('div:nth-child(5) > .d-flex > div > .form-check-input').first().check();
    await page.locator('input[name="falsePretense100k"]').check();
    await page.locator('div').filter({ hasText: /^\$50,000$/ }).click();
    await page.locator('input[name="falsePretense50k"]').check();
    await page.locator('input[name="falsePretense25k"]').check();
    await page.locator('div:nth-child(6) > .align-items-start > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(6) > .align-items-start > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(6) > div:nth-child(2) > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(6) > div:nth-child(2) > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(6) > div:nth-child(3) > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(6) > div:nth-child(3) > .d-flex > div > .form-check-input').first().check();
    await page.locator('input[name="docDed2500"]').check();
    await page.locator('input[name="docDed1000"]').check();
    await page.locator('div').filter({ hasText: /^\$500$/ }).click();
    await page.locator('input[name="docDed500"]').check();
    await page.locator('div:nth-child(6) > div:nth-child(5) > .d-flex > div:nth-child(2)').click();
    await page.locator('div:nth-child(6) > div:nth-child(5) > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(6) > div:nth-child(5) > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(6) > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(6) > .d-flex > div > .form-check-input').first().check();
    await page.locator('input[name="docListIndividuals"]').click();
    await page.locator('input[name="docListIndividuals"]').fill('test');
    await page.locator('div:nth-child(7) > div > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(7) > div > .d-flex > div').first().click();
    await page.locator('div:nth-child(7) > div > .d-flex > div').first().click();
    await page.locator('div:nth-child(7) > div > .d-flex > div > .form-check-input').first().check();
    await page.locator('input[name="broadenedPIPListIndividuals"]').click();
    await page.locator('input[name="broadenedPIPListIndividuals"]').fill('test');
    await page.locator('input[name="adeoExcludeInsuranceAgentBroker"]').check();
    await page.locator('input[name="adeoExcludeTitleEO"]').check();
    await page.locator('input[name="adeoExcludeTruthInLending"]').check();
    await page.locator('input[name="adeoExcludeFederalOdometer"]').check();
    await page.locator('div:nth-child(9) > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(9) > .d-flex > div > .form-check-input').first().check();
    await page.locator('textarea[name="otherInfo"]').click();
    await page.locator('textarea[name="otherInfo"]').fill('test');
    await page.getByRole('checkbox', { name: 'Include' }).check();
    await page.locator('div:nth-child(3) > .table > tbody > tr > td > .form-control').first().click();
    await page.locator('div:nth-child(3) > .table > tbody > tr > td > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > .table > tbody > tr > td:nth-child(2) > .form-control').first().click();
    await page.locator('div:nth-child(3) > .table > tbody > tr > td:nth-child(2) > .form-control').first().fill('test');
    await page.getByRole('row', { name: 'test test $ Personal Service' }).locator('textarea').click();
    await page.getByRole('row', { name: 'test test $ Personal Service' }).locator('textarea').fill('test');
    await page.locator('td:nth-child(4) > div > .form-control').click();
    await page.locator('td:nth-child(4) > div > .form-control').fill('999');
    await page.locator('div:nth-child(3) > .table > tbody > tr > td:nth-child(5) > .form-control').click();
    await page.locator('div:nth-child(3) > .table > tbody > tr > td:nth-child(5) > .form-control').fill('999');
    await page.locator('div:nth-child(3) > .table > tbody > tr > td:nth-child(6) > .form-control').click();
    await page.locator('div:nth-child(3) > .table > tbody > tr > td:nth-child(6) > .form-control').fill('999');
    await page.locator('div:nth-child(3) > .table > tbody > tr > td:nth-child(7) > .form-control').click();
    await page.locator('div:nth-child(3) > .table > tbody > tr > td:nth-child(7) > .form-control').fill('999');
    await page.locator('td:nth-child(8) > div > .form-check-input').first().check();
    await page.locator('div').filter({ hasText: /^Service$/ }).click();
    await page.locator('td:nth-child(8) > div:nth-child(2) > .form-check-input').check();
    await page.locator('td:nth-child(8) > div:nth-child(3) > .form-check-input').check();
    await page.locator('td:nth-child(9) > div > div > .form-check-input').first().check();
    await page.locator('div:nth-child(4) > .form-check-input').check();
    await page.locator('div:nth-child(5) > .form-check-input').check();
    await page.locator('div:nth-child(7) > .form-check-input').check();
    await page.locator('div:nth-child(6) > .form-check-input').check();
    await page.locator('td:nth-child(9) > div > div:nth-child(3) > .form-check-input').check();
    await page.locator('td:nth-child(9) > div > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(8) > div > .form-check-input').first().check();
    await page.locator('div').filter({ hasText: /^\$2,500$/ }).nth(1).click();
    await page.locator('div:nth-child(8) > div:nth-child(3) > .form-check-input').check();
    await page.getByRole('button', { name: '+ Add Auto' }).click();
    await page.locator('div:nth-child(3) > .table > tbody > tr:nth-child(2) > td > .form-control').first().click();
    await page.locator('div:nth-child(3) > .table > tbody > tr:nth-child(2) > td > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > .form-control').first().click();
    await page.locator('div:nth-child(3) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > .form-control').first().fill('test');
    await page.getByRole('row', { name: 'test test $ Personal Service' }).locator('textarea').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: 'test test $ Personal Service' }).locator('textarea').fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(4) > div > .form-control').click();
    await page.locator('tr:nth-child(2) > td:nth-child(4) > div > .form-control').fill('999');
    await page.locator('div:nth-child(3) > .table > tbody > tr:nth-child(2) > td:nth-child(5) > .form-control').click();
    await page.locator('div:nth-child(3) > .table > tbody > tr:nth-child(2) > td:nth-child(5) > .form-control').fill('999');
    await page.locator('div:nth-child(3) > .table > tbody > tr:nth-child(2) > td:nth-child(6) > .form-control').click();
    await page.locator('div:nth-child(3) > .table > tbody > tr:nth-child(2) > td:nth-child(6) > .form-control').fill('999');
    await page.locator('div:nth-child(3) > .table > tbody > tr:nth-child(2) > td:nth-child(7) > .form-control').click();
    await page.locator('div:nth-child(3) > .table > tbody > tr:nth-child(2) > td:nth-child(7) > .form-control').fill('999');
    await page.locator('tr:nth-child(2) > td:nth-child(8) > div > .form-check-input').first().check();
    await page.locator('tr:nth-child(2) > td:nth-child(8) > div:nth-child(2) > .form-check-input').check();
    await page.locator('tr:nth-child(2) > td:nth-child(8) > div:nth-child(3) > .form-check-input').check();
    await page.locator('tr:nth-child(2) > td:nth-child(8) > div:nth-child(3) > .form-check-input').uncheck();
    await page.locator('tr:nth-child(2) > td:nth-child(8) > div:nth-child(2) > .form-check-input').uncheck();
    await page.locator('tr:nth-child(2) > td:nth-child(8) > div > .form-check-input').first().uncheck();
    await page.locator('tr:nth-child(2) > td:nth-child(9) > div > div > .form-check-input').first().check();
    await page.locator('tr:nth-child(2) > td:nth-child(9) > div > div:nth-child(4) > .form-check-input').check();
    await page.locator('tr:nth-child(2) > td:nth-child(8) > div > .form-check-input').first().check();
    await page.locator('.text-end > div:nth-child(2) > .form-check-input').check();
    await page.locator('.text-end > div > .form-check-input').first().check();
    await page.locator('textarea[name="insuranceCancelledExplain"]').click();
    await page.locator('textarea[name="insuranceCancelledExplain"]').fill('test');
    await page.locator('textarea[name="threeYearHistoryExplain"]').click();
    await page.locator('textarea[name="threeYearHistoryExplain"]').fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr > td > .form-control').first().click();
    await page.locator('div:nth-child(4) > .table > tbody > tr > td > .form-control').first().fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(2) > td > .form-control').first().click();
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(2) > td > .form-control').first().fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(3) > td > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(3) > td > .form-control').first().fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(4) > td > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(4) > td > .form-control').first().fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(2) > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr > td:nth-child(2) > .form-control').first().fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > .form-control').fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(3) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(3) > td:nth-child(2) > .form-control').fill('test');
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(4) > td:nth-child(2) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .table > tbody > tr:nth-child(4) > td:nth-child(2) > .form-control').fill('test');
    await page.locator('td:nth-child(3) > div > .form-control').first().click();
    await page.locator('td:nth-child(3) > div > .form-control').first().fill('999');
    await page.locator('tr:nth-child(2) > td:nth-child(3) > div > .form-control').click();
    await page.locator('tr:nth-child(2) > td:nth-child(3) > div > .form-control').fill('999');
    await page.locator('tr:nth-child(3) > td:nth-child(3) > div > .form-control').click();
    await page.locator('tr:nth-child(3) > td:nth-child(3) > div > .form-control').fill('999');
    await page.locator('tr:nth-child(4) > td:nth-child(3) > div > .form-control').click();
    await page.locator('tr:nth-child(4) > td:nth-child(3) > div > .form-control').fill('999');
    await page.locator('td:nth-child(2) > div > .form-control').first().click();
    await page.locator('td:nth-child(2) > div > .form-control').first().fill('999');
    await page.locator('tr:nth-child(2) > td:nth-child(2) > div > .form-control').click();
    await page.locator('tr:nth-child(2) > td:nth-child(2) > div > .form-control').fill('999');
    await page.locator('tr:nth-child(3) > td:nth-child(2) > div > .form-control').click();
    await page.locator('tr:nth-child(3) > td:nth-child(2) > div > .form-control').fill('999');
    await page.locator('tr:nth-child(4) > td:nth-child(2) > div > .form-control').click();
    await page.locator('tr:nth-child(4) > td:nth-child(2) > div > .form-control').fill('999');
    await page.locator('div:nth-child(5) > .table > tbody > tr > td:nth-child(3) > .form-control').first().click();
    await page.locator('div:nth-child(5) > .table > tbody > tr > td:nth-child(3) > .form-control').first().fill('test');
    await page.locator('div:nth-child(5) > .table > tbody > tr:nth-child(2) > td:nth-child(3) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .table > tbody > tr:nth-child(2) > td:nth-child(3) > .form-control').fill('test');
    await page.locator('div:nth-child(5) > .table > tbody > tr:nth-child(3) > td:nth-child(3) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .table > tbody > tr:nth-child(3) > td:nth-child(3) > .form-control').fill('test');
    await page.locator('div:nth-child(5) > .table > tbody > tr:nth-child(4) > td:nth-child(3) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .table > tbody > tr:nth-child(4) > td:nth-child(3) > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .table > tbody > tr:nth-child(4) > td:nth-child(3) > .form-control').fill('test');
    await page.getByRole('columnheader', { name: 'Date of Loss' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .table > tbody > tr > td').first().click();
    await page.locator('div:nth-child(5) > .table > tbody > tr > td > .form-control').first().click();
    await page.locator('div:nth-child(5) > .table > tbody > tr > td > .form-control').first().fill('test');
    await page.locator('div:nth-child(5) > .table > tbody > tr:nth-child(2) > td > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .table > tbody > tr:nth-child(2) > td > .form-control').first().fill('test');
    await page.locator('div:nth-child(5) > .table > tbody > tr:nth-child(3) > td > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .table > tbody > tr:nth-child(3) > td > .form-control').first().fill('test');
    await page.locator('div:nth-child(5) > .table > tbody > tr:nth-child(4) > td > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .table > tbody > tr:nth-child(4) > td > .form-control').first().fill('test');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.locator('#req-nameOfApplicant').click();
    await page.locator('#req-nameOfApplicant').fill('Test ND');
    await page.locator('input[name="dba"]').click();
    await page.locator('input[name="dba"]').fill('test');
    await page.locator('#req-effectiveDateFrom').fill('2026-12-09');
    await page.locator('#req-mailingAddress').click();
    await page.locator('#req-mailingAddress').fill('Test Add, Test City, CA');
    await page.locator('#req-city').click();
    await page.locator('#req-city').fill('Los Angeles');
    await page.locator('#req-state').click();
    await page.locator('#req-state').fill('CA');
    await page.locator('#req-zip').click();
    await page.locator('#req-zip').fill('90014');
    await page.locator('input[name="websiteAddressNA"]').click();
    await page.locator('input[name="websiteAddressNA"]').check();
    await page.locator('input[name="websiteAddressNA"]').uncheck();
    await page.locator('#req-websiteAddress').click();
    await page.locator('#req-websiteAddress').fill('neitclem.com');
    await page.locator('#req-contactName').click();
    await page.locator('#req-contactName').fill('test');
    await page.locator('#req-contactPhone').click();
    await page.locator('#req-contactPhone').fill('test');
    await page.locator('#req-contactEmail').click();
    await page.locator('#req-contactEmail').fill('test');
    await page.locator('#req-yearsInBusiness').click();
    await page.locator('#req-yearsInBusiness').fill('99');
    await page.locator('div').filter({ hasText: /^Years of experience in field: \*$/ }).first().click();
    await page.locator('#req-yearsOfExperience').click();
    await page.locator('#req-yearsOfExperience').fill('99');
    await page.locator('#req-descriptionOfOperations').click();
    await page.locator('#req-descriptionOfOperations').fill('99');
    await page.getByRole('radio').nth(4).check();
    await page.locator('#req-businessEntityOther').click();
    await page.locator('#req-businessEntityOther').fill('test');
    await page.getByRole('radio').nth(3).check();
    await page.getByRole('radio').nth(2).check();
    await page.getByRole('radio').nth(1).check();
    await page.getByRole('radio').first().check();
    await page.getByRole('radio').nth(4).check();
    await page.locator('#req-fein').click();
    await page.locator('#req-fein').fill('999');
    await page.locator('input[name="ownerOtherBusinesses"]').nth(1).check();
    await page.getByRole('radio').nth(5).check();
    await page.locator('textarea[name="otherBusinessesDetail"]').click();
    await page.locator('textarea[name="otherBusinessesDetail"]').fill('test');
    await page.locator('input[name="businessesShareEmployees"]').nth(1).check();
    await page.locator('input[name="businessesShareEmployees"]').first().check();
    await page.locator('textarea[name="sharedEmployeesList"]').click();
    await page.locator('textarea[name="sharedEmployeesList"]').fill('test');
    await page.locator('input[name="location1SameAsMailing"]').check();
    await page.locator('input[name="location1OwnLease"]').nth(1).check();
    await page.locator('input[name="location1OwnLease"]').first().check();
    await page.locator('div').filter({ hasText: /^Mobile$/ }).nth(1).click();
    await page.locator('input[name="location1Mobile"]').check();
    await page.locator('div').filter({ hasText: /^Property Coverage$/ }).nth(2).click();
    await page.locator('input[name="location1PropertyCoverage"]').check();
    await page.locator('input[name="subjectOfInsurance_A"]').click();
    await page.locator('input[name="subjectOfInsurance_A"]').fill('test');
    await page.locator('input[name="amount_A"]').click();
    await page.locator('input[name="amount_A"]').fill('999');
    await page.locator('input[name="coinsurancePercent_A"]').click();
    await page.locator('input[name="coinsurancePercent_A"]').fill('999');
    await page.locator('input[name="valuation_A"]').click();
    await page.locator('input[name="valuation_A"]').fill('999');
    await page.locator('input[name="causeOfLoss_A"]').click();
    await page.locator('input[name="causeOfLoss_A"]').fill('999');
    await page.locator('input[name="valuation_A"]').click();
    await page.locator('input[name="causeOfLoss_A"]').fill('test');
    await page.locator('input[name="inflationGuard_A"]').click();
    await page.locator('input[name="inflationGuard_A"]').fill('99');
    await page.locator('input[name="deductible_A"]').click();
    await page.locator('input[name="deductible_A"]').fill('test');
    await page.locator('input[name="deductibleType_A"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="deductibleType_A"]').fill('test');
    await page.locator('input[name="blanketNumber_A"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="blanketNumber_A"]').fill('test');
    await page.locator('input[name="formsAndConditions_A"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="formsAndConditions_A"]').fill('test');
    await page.locator('input[name="constructionType"]').click();
    await page.locator('input[name="constructionType"]').fill('test');
    await page.getByRole('textbox', { name: 'FT' }).click();
    await page.getByRole('textbox', { name: 'FT' }).fill('999');
    await page.getByRole('textbox', { name: 'MI' }).click();
    await page.getByRole('textbox', { name: 'MI' }).fill('999');
    await page.locator('input[name="fireDistrict"]').click();
    await page.locator('input[name="fireDistrict"]').fill('test');
    await page.locator('input[name="codeNumber"]').click();
    await page.locator('input[name="codeNumber"]').fill('999');
    await page.locator('input[name="protCl"]').click();
    await page.locator('input[name="protCl"]').fill('test');
    await page.locator('input[name="stories"]').click();
    await page.locator('input[name="stories"]').fill('99');
    await page.locator('input[name="basements"]').click();
    await page.locator('input[name="basements"]').fill('99');
    await page.locator('input[name="yrBuilt"]').click();
    await page.locator('input[name="yrBuilt"]').fill('9999');
    await page.locator('input[name="totalArea"]').click();
    await page.locator('input[name="totalArea"]').fill('99999');
    await page.locator('input[name="wiringIndicator"]').check();
    await page.locator('input[name="roofingIndicator"]').check();
    await page.getByRole('dialog').click();
    await page.locator('input[name="otherIndicator"]').check();
    await page.locator('input[name="plumbingYear"]').click();
    await page.locator('input[name="plumbingYear"]').fill('999');
    await page.locator('input[name="heatingYear"]').click();
    await page.locator('input[name="heatingYear"]').fill('999');
    await page.locator('input[name="otherYear"]').click();
    await page.locator('input[name="otherYear"]').fill('999');
    await page.locator('input[name="otherDescription"]').click();
    await page.locator('input[name="otherDescription"]').fill('999');
    await page.locator('input[name="roofingYear"]').click();
    await page.locator('input[name="roofingYear"]').fill('999');
    await page.locator('input[name="wiringYear"]').click();
    await page.locator('input[name="wiringYear"]').fill('999');
    await page.locator('input[name="buildingCodeGrade"]').click();
    await page.locator('input[name="buildingCodeGrade"]').fill('9999');
    await page.locator('input[name="taxCode"]').click();
    await page.locator('input[name="taxCode"]').fill('999');
    await page.locator('input[name="roofType"]').click();
    await page.locator('input[name="roofType"]').fill('test');
    await page.locator('input[name="otherOccupancies"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="otherOccupancies"]').fill('test');
    await page.locator('input[name="windClassResistive"]').check();
    await page.locator('input[name="windClassSemiResistive"]').check();
    await page.getByText('HEATING SOURCE INCL WOODBURNING STOVE OR FIREPLACE INSERTSolid Fuel Heater').click();
    await page.locator('input[name="solidFuelHeaterIndicator"]').check();
    await page.locator('input[name="heatingSourceDateInstalled"]').click();
    await page.locator('input[name="heatingSourceDateInstalled"]').fill('test');
    await page.locator('input[name="heatingSourceManufacturer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="heatingSourceManufacturer"]').fill('test');
    await page.locator('input[name="solidFuelIndicator"]').nth(1).check();
    await page.locator('input[name="boilerIndicator"]').nth(1).check();
    await page.locator('input[name="solidFuelIndicator"]').first().check();
    await page.locator('input[name="boilerIndicator"]').first().check();
    await page.locator('input[name="primaryBoilerInsuredElsewhere"]').first().check();
    await page.locator('div').filter({ hasText: /^N$/ }).first().click();
    await page.getByRole('dialog').click();
    await page.locator('input[name="primaryBoilerInsuredElsewhere"]').nth(1).check();
    await page.locator('input[name="secondaryBoilerInsuredElsewhere"]').first().check();
    await page.locator('input[name="secondaryBoilerInsuredElsewhere"]').nth(1).check();
    await page.locator('input[name="rearDescription"]').click();
    await page.locator('input[name="rearDescription"]').fill('test');
    await page.locator('input[name="frontDescription"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="frontDescription"]').fill('test');
    await page.locator('input[name="leftDescription"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="leftDescription"]').fill('test');
    await page.locator('input[name="rightDescription"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="rightDescription"]').fill('test');
    await page.getByRole('textbox', { name: 'Type' }).click();
    await page.getByRole('textbox', { name: 'Type' }).fill('test');
    await page.locator('input[name="certificateNumber"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="certificateNumber"]').fill('test');
    await page.locator('input[name="expirationDate"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="expirationDate"]').fill('test');
    await page.locator('input[name="centralStationIndicator"]').first().check();
    await page.getByRole('dialog').click();
    await page.locator('input[name="localGongIndicator"]').first().check();
    await page.locator('input[name="withKeysIndicator"]').check();
    await page.locator('input[name="guardWatchmenCount"]').click();
    await page.locator('input[name="guardWatchmenCount"]').fill('test');
    await page.locator('input[name="clockHourlyIndicator"]').check();
    await page.locator('input[name="grade"]').click();
    await page.locator('input[name="grade"]').fill('test');
    await page.locator('input[name="extent"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="extent"]').fill('test');
    await page.locator('input[name="installedAndServicedBy"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="installedAndServicedBy"]').fill('test');
    await page.locator('input[name="protectionDescription"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="protectionDescription"]').fill('test');
    await page.locator('input[name="sprinklerPercent"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="sprinklerPercent"]').fill('test');
    await page.getByRole('dialog').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="fireAlarmManufacturer"]').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[name="fireAlarmManufacturer"]').fill('test');
    await page.locator('input[name="centralStationIndicator"]').nth(1).check();
    await page.locator('input[name="localGongIndicator"]').nth(1).check();
    await page.getByRole('button', { name: 'Save' }).click();
    await page.locator('input[name="operationsAtOtherLocations"]').nth(1).check();
    await page.locator('input[name="operationsAtOtherLocations"]').first().check();
    await page.locator('textarea[name="otherLocationsDetail"]').click();
    await page.locator('textarea[name="otherLocationsDetail"]').fill('test');
    await page.locator('input[name="leaseSpaceToOthers"]').nth(1).check();
    await page.locator('input[name="leaseSpaceToOthers"]').first().check();
    await page.locator('textarea[name="leaseSpaceDetail"]').click();
    await page.locator('textarea[name="leaseSpaceDetail"]').fill('test');
    await page.locator('input[name="shareLotWithOthers"]').nth(1).check();
    await page.locator('input[name="shareLotWithOthers"]').first().check();
    await page.locator('input[name="franchisedBusiness"]').nth(1).check();
    await page.locator('input[name="franchisedBusiness"]').first().check();
    await page.locator('textarea[name="franchiseDetail"]').click();
    await page.locator('textarea[name="franchiseDetail"]').fill('test');
    await page.locator('input[name="securityGuardDogs"]').nth(1).check();
    await page.locator('input[name="securityGuardDogs"]').first().check();
    await page.locator('input[name="firearmsOnPremises"]').nth(1).check();
    await page.locator('input[name="firearmsOnPremises"]').first().check();
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByText('CancelOK, Proceed to Next Step').click();
    await page.getByText('I confirm that all').click();
    await page.getByRole('checkbox', { name: 'I confirm that all' }).check();
    await page.getByRole('dialog').click();
    await page.getByRole('button', { name: 'OK, Proceed to Next Step' }).click();
    await page.getByRole('textbox', { name: 'Enter agency name' }).click();
    await page.getByRole('textbox', { name: 'Enter agency name' }).fill('Neitclem');
    await page.getByRole('textbox', { name: 'Enter street address' }).click();
    await page.getByRole('textbox', { name: 'Enter street address' }).fill('7442 N Figueroa Street, Los Angeles, CA 90041');
    await page.locator('.card-body').click();
    await page.getByRole('textbox', { name: 'Enter street address' }).fill('7442 N Figueroa Street');
    await page.getByRole('textbox', { name: 'Enter city' }).click();
    await page.getByRole('textbox', { name: 'Enter city' }).fill('Los Angeles');
    await page.getByRole('textbox', { name: 'Enter state' }).click();
    await page.getByRole('textbox', { name: 'Enter state' }).fill('CA');
    await page.getByRole('textbox', { name: 'Enter postal code' }).click();
    await page.getByRole('textbox', { name: 'Enter postal code' }).fill('90041');
    await page.getByRole('textbox', { name: 'Enter agent name' }).click();
    await page.getByRole('textbox', { name: 'Enter agent name' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter agent email' }).click();
    await page.getByRole('textbox', { name: 'Enter agent email' }).fill('ndelacruz@neitclem.com');
    await page.getByRole('textbox', { name: 'Enter any additional' }).click();
    await page.getByRole('textbox', { name: 'Enter any additional' }).fill('7442 N Figueroa Street, Los Angeles, CA 90041');
    await page.getByRole('textbox', { name: 'Enter any additional' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter any additional' }).fill('This is a test, no further action required.');
    await page.getByText('📁Drag & drop files hereor').click();
    await page.locator('#file-upload-input').setInputFiles(['test-document.pdf', 'test-image.png']);
    await page.getByRole('button', { name: '📤 Submit Application' }).click();
    await page.getByRole('button', { name: '📄 View PDFs' }).click();
    await page.getByRole('button', { name: 'Close' }).click();
    await page.getByRole('button', { name: '💬 Leave Feedback' }).click();
    await page.getByText('★').nth(4).click();
    await page.getByRole('textbox', { name: 'Any comments or suggestions' }).click();
    await page.getByRole('textbox', { name: 'Any comments or suggestions' }).fill('test');
    await page.getByRole('button', { name: 'Submit Feedback' }).click();
    await page.getByRole('button', { name: 'Close' }).click();
    await page.getByRole('button', { name: 'Start New Application' }).click();
});