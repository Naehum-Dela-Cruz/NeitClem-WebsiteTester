import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test('Owners Interest Application end-to-end submission with file uploads', async ({ page }) => {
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

  await page.goto('https://owners-interest.gratusinc.org/');

  await page.getByRole('button', { name: 'Get Started' }).click();
  // ==========================================
  // STEP 1
  // ==========================================
  await page.getByRole('textbox', { name: 'Broker Name:' }).fill('Test ND');
  await page.getByRole('textbox', { name: '2. Broker Mailing Address,' }).fill('Test Address, Test City, CA');
  await page.getByRole('textbox', { name: 'Broker Contact Name:' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Broker Contact Email:' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Broker Contact Phone:' }).fill('123456789');
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 2
  // ==========================================
  await page.getByRole('textbox', { name: '7. Enter Entity Name directly' }).fill('Test ND');
  await page.getByRole('textbox', { name: '8. DBA Name (if different' }).fill('Test ND');
  await page.getByRole('radio', { name: 'Corporation', exact: true }).check();
  await page.getByRole('radio', { name: 'Joint Employer' }).check();
  await page.getByRole('radio', { name: 'Subchapter S Corporation' }).check();
  await page.getByRole('radio', { name: 'Association' }).check();
  await page.getByRole('radio', { name: 'Individual/Sole Proprietor' }).check();
  await page.getByRole('radio', { name: 'Limited Liability Company (' }).check();
  await page.getByRole('radio', { name: 'Trust/Estate' }).check();
  await page.getByRole('radio', { name: 'Non-Profit' }).check();
  await page.getByRole('radio', { name: 'Religious Organization' }).check();
  await page.getByRole('radio', { name: 'Trustee/Executor' }).check();
  await page.getByRole('radio', { name: 'Limited Liability Partnership' }).check();
  await page.getByRole('radio', { name: 'Joint Venture' }).check();
  await page.getByRole('radio', { name: 'No', exact: true }).check();
  await page.getByRole('radio', { name: 'Yes' }).check();
  await page.getByRole('textbox', { name: 'Enter the other Named Insureds:' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Insured Mailing Address:' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Insured Contact Name:' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Contact Phone:' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Insured Contact Email:' }).fill('Test ND');
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 3
  // ==========================================
  await page.getByRole('textbox', { name: 'Project Name:' }).fill('Test ND');
  await page.getByRole('textbox', { name: '2. Project Address (include' }).fill('Test ND');
  await page.getByRole('radio', { name: 'No' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('textbox', { name: 'Project start date:' }).fill('2026-12-14');
  await page.getByRole('textbox', { name: '5. Intended project' }).fill('2026-12-14');
  await page.getByRole('textbox', { name: 'Total Construction Costs:' }).fill('Test ND');
  await page.getByRole('radio', { name: 'No' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Residential Use' }).check();
  await page.getByRole('radio', { name: 'Commercial Use' }).check();
  await page.getByRole('radio', { name: 'Mixed-Use' }).check();
  await page.getByRole('checkbox', { name: 'Condominiums' }).check();
  await page.getByRole('checkbox', { name: 'Site Work' }).first().check();
  await page.getByRole('checkbox', { name: 'Townhomes' }).check();
  await page.getByRole('checkbox', { name: 'Condominium Conversions' }).check();
  await page.getByRole('checkbox', { name: 'Single Family Tract Homes' }).check();
  await page.getByRole('checkbox', { name: 'Custom Homes/Single Family' }).check();
  await page.getByRole('checkbox', { name: 'Apartments' }).check();
  await page.getByRole('checkbox', { name: 'Manufacturing/Warehouse' }).check();
  await page.getByRole('checkbox', { name: 'Site Work' }).nth(1).check();
  await page.getByRole('checkbox', { name: 'Industrial', exact: true }).check();
  await page.getByRole('checkbox', { name: 'Municipalities' }).check();
  await page.getByRole('checkbox', { name: 'Hotel' }).check();
  await page.getByRole('checkbox', { name: 'General Commercial Space' }).check();
  await page.getByRole('checkbox', { name: 'Retail' }).check();
  await page.getByRole('checkbox', { name: 'Not applicable' }).first().check();
  await page.getByRole('checkbox', { name: 'Stadiums' }).check();
  await page.getByRole('checkbox', { name: 'Amusement Parks/Rides' }).check();
  await page.getByRole('checkbox', { name: 'Airports/Runways/Hangars' }).check();
  await page.getByRole('checkbox', { name: 'None of the above' }).first().check();
  await page.getByRole('checkbox', { name: 'Not applicable' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('radio', { name: 'No' }).nth(2).check();
  await page.getByRole('radio', { name: 'Not applicable' }).first().check();
  await page.getByRole('checkbox', { name: 'Asbestos/lead/mold abatement' }).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('checkbox', { name: 'Parking garages (over 3' }).check();
  await page.getByRole('checkbox', { name: 'EIFS/DEFS' }).check();
  await page.getByRole('checkbox', { name: 'Waterproofing' }).check();
  await page.getByRole('checkbox', { name: 'None of the above' }).nth(1).check();
  await page.getByRole('checkbox', { name: 'House jacking/lifting' }).check();
  await page.getByRole('checkbox', { name: 'Blasting' }).check();
  await page.getByRole('checkbox', { name: 'Demolition work (3 stories or' }).check();
  await page.getByRole('checkbox', { name: 'Seismic retrofitting' }).check();
  await page.getByRole('checkbox', { name: 'Underground construction' }).check();
  await page.getByRole('checkbox', { name: 'None of the above' }).nth(2).check();
  await page.getByRole('checkbox', { name: 'Shoring/underpinning' }).check();
  await page.getByRole('checkbox', { name: 'Pile driving' }).check();
  await page.getByRole('checkbox', { name: 'Crane work', exact: true }).check();
  await page.getByRole('checkbox', { name: 'Demolition work (under 3' }).check();
  await page.getByRole('checkbox', { name: 'Scaffolding (over 3 stories)' }).check();
  await page.getByRole('checkbox', { name: 'Tower crane work' }).check();
  await page.getByRole('checkbox', { name: 'Maritime/offshore work' }).check();
  await page.getByRole('checkbox', { name: 'None of the above' }).nth(3).check();
  await page.getByRole('checkbox', { name: 'Railroads' }).check();
  await page.getByRole('checkbox', { name: 'Dam/tunnel/cofferdam work' }).check();
  await page.getByRole('checkbox', { name: 'Bridge construction' }).check();
  await page.getByRole('checkbox', { name: 'Public roads/streets' }).check();
  await page.getByRole('checkbox', { name: 'Not applicable' }).nth(2).check();
  await page.getByRole('radio', { name: 'The project involves work' }).check();
  await page.getByRole('radio', { name: 'The project only involves' }).check();
  await page.getByRole('radio', { name: 'Not applicable' }).nth(1).check();
  await page.getByRole('radio', { name: 'The project involves work' }).check();
  await page.getByRole('checkbox', { name: 'Amtrak' }).check();
  await page.getByRole('checkbox', { name: 'Metra' }).check();
  await page.getByRole('checkbox', { name: 'Canadian Pacific Kansas City' }).check();
  await page.getByRole('checkbox', { name: 'Union Pacific Railroad' }).check();
  await page.getByRole('checkbox', { name: 'MARC Train' }).check();
  await page.getByRole('checkbox', { name: 'Canadian National Railway' }).check();
  await page.getByRole('checkbox', { name: 'Norfolk Southern Railway' }).check();
  await page.getByRole('checkbox', { name: 'Other' }).check();
  await page.getByRole('checkbox', { name: 'Not applicable' }).nth(3).check();
  await page.getByRole('checkbox', { name: 'CSX Transportation' }).check();
  await page.getByRole('checkbox', { name: 'NJ Transit' }).check();
  await page.getByRole('checkbox', { name: 'BNSF Railway (Burlington' }).check();
  await page.getByRole('textbox', { name: '17a. Other railroad (describe' }).fill('Test ND');
  await page.getByRole('checkbox', { name: 'Chemical pipelines/plumbing' }).check();
  await page.getByRole('checkbox', { name: 'Hazardous waste removal' }).check();
  await page.getByRole('checkbox', { name: 'Nuclear' }).check();
  await page.getByRole('checkbox', { name: 'Refineries/Oil & gas fields' }).check();
  await page.getByRole('checkbox', { name: 'Not applicable' }).nth(4).check();
  await page.getByRole('checkbox', { name: 'Chemical storage' }).check();
  await page.getByRole('checkbox', { name: 'Landfill' }).check();
  await page.getByRole('checkbox', { name: 'Fuel pipelines' }).check();
  await page.getByRole('checkbox', { name: 'Tank construction/repair' }).check();
  await page.getByRole('checkbox', { name: 'Cleanroom work' }).check();
  await page.getByRole('checkbox', { name: 'Medical & Industrial Life' }).check();
  await page.getByRole('checkbox', { name: 'Power plants' }).check();
  await page.getByRole('checkbox', { name: 'None of the above' }).nth(4).check();
  await page.getByRole('spinbutton', { name: '20. Number of Condominium/' }).fill('4');
  await page.getByRole('spinbutton', { name: '19. How many stories tall is' }).fill('3');
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('radio', { name: 'No' }).nth(5).check();
  await page.getByRole('radio', { name: 'Not applicable' }).nth(2).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('radio', { name: 'Not applicable' }).nth(3).check();
  await page.getByRole('radio', { name: 'No', exact: true }).nth(4).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('radio', { name: 'Not applicable' }).nth(4).check();
  await page.getByRole('radio', { name: 'No', exact: true }).nth(5).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();
  await page.getByRole('radio', { name: 'Not applicable' }).nth(5).check();
  await page.locator('input[name="exteriorOver5"]').first().check();
  await page.locator('input[name="verticalExpansionOver4"]').nth(2).check();
  await page.locator('input[name="verticalExpansionOver4"]').first().check();
  await page.locator('input[name="occupiedDuringConstruction"]').nth(2).check();
  await page.locator('input[name="occupiedDuringConstruction"]').first().check();
  await page.getByRole('textbox', { name: '27. Describe intended' }).fill('Test ND');
  await page.getByRole('checkbox', { name: 'Lighting' }).check();
  await page.getByRole('checkbox', { name: 'Fencing' }).check();
  await page.getByRole('checkbox', { name: 'Not applicable' }).nth(5).check();
  await page.getByRole('checkbox', { name: 'Security guards/patrol' }).check();
  await page.getByRole('checkbox', { name: 'Cameras' }).check();
  await page.getByRole('radio', { name: 'Other' }).check();
  await page.getByRole('radio', { name: 'General contractor' }).check();
  await page.locator('input[name="sidewalkParty"]').nth(3).check();
  await page.getByRole('radio', { name: 'Owner' }).check();
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 4
  // ==========================================
  await page.getByRole('textbox', { name: 'General Contractor\'s Name:' }).fill('Test ND');
  await page.getByRole('textbox', { name: '31. General Contractor\'s' }).fill('Test ND');
  await page.getByRole('textbox', { name: '32. General Contractor\'s' }).fill('Test ND');
  await page.getByRole('textbox', { name: '33. General Contractor\'s' }).fill('Test ND');
  await page.getByRole('radio', { name: 'No' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'No' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Not applicable' }).first().check();
  await page.getByRole('radio', { name: 'No' }).nth(2).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('textbox', { name: '37. Enter the General' }).fill('Test ND');
  await page.getByRole('radio', { name: 'Not applicable' }).nth(1).check();
  await page.getByRole('radio', { name: 'No' }).nth(4).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('textbox', { name: 'Demolition contractor name:' }).fill('Test ND');
  await page.getByRole('textbox', { name: '40. Demolition contractor\'s' }).fill('Test ND');
  await page.getByRole('textbox', { name: '41. Total demolition costs' }).fill('Test ND');
  await page.getByRole('spinbutton', { name: '43. How long will the' }).fill('4');
  await page.getByRole('checkbox', { name: 'Excavators/bulldozers' }).check();
  await page.getByRole('checkbox', { name: 'Not applicable' }).check();
  await page.getByRole('checkbox', { name: 'Manually' }).check();
  await page.getByRole('checkbox', { name: 'Cranes' }).check();
  await page.getByRole('checkbox', { name: 'Ball & chain' }).check();
  await page.getByRole('checkbox', { name: 'Explosives' }).check();
  await page.getByRole('radio', { name: 'Not applicable' }).nth(2).check();
  await page.getByRole('radio', { name: 'No', exact: true }).nth(4).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('textbox', { name: 'Crane Contractor Name:' }).fill('Test ND');
  await page.getByRole('textbox', { name: '46. Crane Contractor\'s' }).fill('Test ND');
  await page.getByRole('textbox', { name: '47. Total Crane costs for the' }).fill('Test ND');
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 5
  // ==========================================
  await page.getByRole('radio', { name: 'No' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('checkbox', { name: 'Asbestos removal' }).check();
  await page.getByRole('checkbox', { name: 'Concrete' }).check();
  await page.getByRole('checkbox', { name: 'Doors & windows' }).check();
  await page.getByRole('checkbox', { name: 'Electrical' }).check();
  await page.getByRole('checkbox', { name: 'HVAC' }).check();
  await page.getByRole('checkbox', { name: 'Maintenance' }).check();
  await page.getByRole('checkbox', { name: 'Painting' }).check();
  await page.getByRole('checkbox', { name: 'Roofing' }).check();
  await page.getByRole('checkbox', { name: 'Steel ornamental' }).check();
  await page.getByRole('checkbox', { name: 'Traffic control' }).check();
  await page.getByRole('checkbox', { name: 'None of the above' }).check();
  await page.getByRole('checkbox', { name: 'Not applicable' }).check();
  await page.getByRole('checkbox', { name: 'Water, gas & utilities' }).check();
  await page.getByRole('checkbox', { name: 'Steel structural' }).check();
  await page.getByRole('checkbox', { name: 'Scaffolding' }).check();
  await page.getByRole('checkbox', { name: 'Plastering' }).check();
  await page.getByRole('checkbox', { name: 'Masonry' }).check();
  await page.getByRole('checkbox', { name: 'Insulation' }).check();
  await page.getByRole('checkbox', { name: 'Excavation' }).check();
  await page.getByRole('checkbox', { name: 'Drilling' }).check();
  await page.getByRole('checkbox', { name: 'Crane' }).check();
  await page.getByRole('checkbox', { name: 'Blasting' }).check();
  await page.getByRole('checkbox', { name: 'Carpentry' }).check();
  await page.getByRole('checkbox', { name: 'Demolition' }).check();
  await page.getByRole('checkbox', { name: 'Drywall' }).check();
  await page.getByRole('checkbox', { name: 'Fire sprinklers' }).check();
  await page.getByRole('checkbox', { name: 'Land grading' }).check();
  await page.getByRole('checkbox', { name: 'Mechanical' }).check();
  await page.getByRole('checkbox', { name: 'Plumbing' }).check();
  await page.getByRole('checkbox', { name: 'Sewer' }).check();
  await page.getByRole('checkbox', { name: 'Streets & roads' }).check();
  await page.getByRole('checkbox', { name: 'Other' }).check();
  await page.getByRole('textbox', { name: '52. Describe other' }).fill('Test ND');
  await page.locator('label').filter({ hasText: 'Not applicable' }).nth(1).check();
  await page.getByRole('radio', { name: 'No' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Not applicable' }).nth(1).check();
  await page.getByRole('radio', { name: 'No' }).nth(3).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('radio', { name: 'No' }).nth(5).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('textbox', { name: 'List the Additional Insureds:' }).fill('Test ND');
  await page.getByRole('button', { name: 'Next →' }).click();

  // ==========================================
  // STEP 6
  // ==========================================
  await page.getByRole('textbox', { name: 'Desired Policy Effective Date:*' }).fill('2026-12-14');
  await page.getByRole('radio', { name: '$2,500' }).check();
  await page.getByRole('radio', { name: '$25,000' }).check();
  await page.getByRole('radio', { name: '$5,000', exact: true }).check();
  await page.getByRole('radio', { name: 'Other' }).first().check();
  await page.getByRole('radio', { name: '$10,000', exact: true }).check();
  await page.getByRole('radio', { name: 'Other' }).first().check();
  await page.getByRole('textbox', { name: '59a. Other deductible:' }).fill('Test ND');
  await page.getByRole('radio', { name: '$1,000,000' }).check();
  await page.getByRole('radio', { name: '$2,000,000' }).check();
  await page.getByRole('radio', { name: '$3,000,000' }).check();
  await page.getByRole('radio', { name: '$6,000,000' }).check();
  await page.getByRole('radio', { name: '$5,000,000' }).check();
  await page.getByRole('radio', { name: '$4,000,000' }).check();
  await page.getByRole('radio', { name: '$7,000,000' }).check();
  await page.getByRole('radio', { name: '$8,000,000' }).check();
  await page.getByRole('radio', { name: '$9,000,000' }).check();
  await page.getByRole('radio', { name: '$10,000,000' }).check();
  await page.getByRole('radio', { name: 'Other' }).nth(1).check();
  await page.getByRole('textbox', { name: '60a. Other per occurrence' }).fill('Test ND');
  await page.getByRole('radio', { name: '1X per occurrence limit' }).check();
  await page.getByRole('radio', { name: 'Other' }).nth(2).check();
  await page.getByRole('radio', { name: '2X per occurrence limit' }).check();
  await page.getByRole('radio', { name: '3X per occurrence limit' }).check();
  await page.getByRole('radio', { name: 'Other' }).nth(2).check();
  await page.getByRole('textbox', { name: '61a. Other aggregate limit:' }).fill('Test ND');
  await page.getByRole('radio', { name: 'Not applicable' }).first().check();
  await page.getByRole('radio', { name: 'Reject' }).check();
  await page.getByRole('radio', { name: 'Accept' }).check();
  await page.getByRole('radio', { name: 'No' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'No' }).nth(2).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Total Pollution Exclusion', exact: true }).check();
  await page.locator('label').filter({ hasText: 'Total Pollution Exclusion with a hostile fire exception' }).check();
  await page.getByRole('radio', { name: 'Total Pollution Exclusion with a building heating, cooling and dehumidifying' }).check();
  await page.getByRole('radio', { name: 'Not applicable' }).nth(1).check();
  await page.getByRole('radio', { name: 'No' }).nth(3).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('textbox', { name: '67. Describe the work' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Total costs completed to date:' }).fill('Test ND');
  await page.getByRole('radio', { name: 'Not applicable' }).nth(2).check();
  await page.getByRole('radio', { name: 'No' }).nth(5).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('textbox', { name: '70. Name of General' }).fill('Test ND');
  await page.getByRole('textbox', { name: '71. Prior General Contractor\'' }).fill('Test ND');
  await page.getByRole('textbox', { name: '72. Prior General Contractor\'' }).fill('Test ND');
  await page.getByRole('button', { name: 'Choose File Click to upload' }).click();

  await page.getByRole('button', { name: 'Choose File', exact: true }).setInputFiles([testFile1, testFile2]);
  await page.getByRole('button', { name: 'Next →' }).click();
  await page.locator('div:nth-child(8) > .review-group-head > .review-edit-btn').click();
  await page.getByRole('textbox', { name: 'Desired Policy Expiration Date:*' }).fill('2026-12-14');
  await page.getByRole('button', { name: 'Done' }).click();
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.getByRole('checkbox', { name: 'Yes, all the information is' }).check();
  await page.getByRole('button', { name: 'Submit Application' }).click();
  await page.getByRole('button', { name: 'View PDF' }).click();
  await page.getByText('Close').click();
  await page.getByRole('button', { name: 'Start a new application' }).click();
});
