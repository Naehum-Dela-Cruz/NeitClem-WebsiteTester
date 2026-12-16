import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://title-agent.gratusinc.org/');
    await page.getByRole('button', { name: 'Start Application' }).click();
    await page.getByRole('textbox', { name: 'Enter legal business name' }).click();
    await page.getByRole('textbox', { name: 'Enter legal business name' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter legal business name' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter legal business name' }).press('ControlOrMeta+c');
    await page.getByRole('textbox', { name: 'Enter address' }).click();
    await page.getByRole('textbox', { name: 'Enter address' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter city' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter city' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter state' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter state' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter zip code' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter zip code' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'List any branch office' }).click();
    await page.getByRole('textbox', { name: 'List any branch office' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter website URL' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter website URL' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter phone number' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter phone number' }).fill('Test ND');
    await page.locator('input[type="date"]').first().fill('2026-12-15');
    await page.locator('input[type="date"]').nth(1).fill('2026-12-15');
    await page.locator('span:nth-child(6) > .box-indicator').click();
    await page.locator('span:nth-child(5) > .box-indicator').click();
    await page.locator('span:nth-child(4) > .box-indicator').click();
    await page.locator('span:nth-child(3) > .box-indicator').click();
    await page.locator('span:nth-child(2) > .box-indicator').click();
    await page.locator('.box-indicator').first().click();
    await page.locator('span:nth-child(6) > .box-indicator').click();
    await page.getByRole('textbox', { name: 'Describe entity type' }).click();
    await page.getByRole('textbox', { name: 'Describe entity type' }).fill('Test ND');
    await page.getByRole('button', { name: 'Continue →' }).click();
    await page.getByRole('row', { name: '1 $ $' }).getByPlaceholder('Company name').click();
    await page.getByRole('row', { name: '1 $ $' }).getByPlaceholder('Company name').fill('Test ND');
    await page.getByRole('row', { name: '2 $ $' }).getByPlaceholder('Company name').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '2 $ $' }).getByPlaceholder('Company name').fill('Test ND');
    await page.locator('span').filter({ hasText: 'If none, check here' }).locator('span').click();
    await page.locator('span').filter({ hasText: 'If none, check here' }).locator('span').dblclick();
    await page.getByRole('row', { name: '1 Test ND $ $' }).getByPlaceholder('mm/dd/yyyy - mm/dd/yyyy').click();
    await page.getByRole('row', { name: '1 Test ND $ $' }).getByPlaceholder('mm/dd/yyyy - mm/dd/yyyy').fill('Test ND');
    await page.getByRole('row', { name: '2 Test ND $ $' }).getByPlaceholder('mm/dd/yyyy - mm/dd/yyyy').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '2 Test ND $ $' }).getByPlaceholder('mm/dd/yyyy - mm/dd/yyyy').fill('Test ND');
    await page.getByRole('textbox', { name: 'Amount' }).nth(2).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Amount' }).nth(2).fill('Test ND');
    await page.getByRole('textbox', { name: 'Amount' }).first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Amount' }).first().fill('Test ND');
    await page.getByRole('textbox', { name: 'Amount' }).nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Amount' }).nth(1).fill('Test ND');
    await page.getByRole('textbox', { name: 'Amount' }).nth(3).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Amount' }).nth(3).fill('Test ND');
    await page.getByRole('row', { name: '2 Test ND Test ND $ Test ND' }).getByPlaceholder('mm/dd/yyyy', { exact: true }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '2 Test ND Test ND $ Test ND' }).getByPlaceholder('mm/dd/yyyy', { exact: true }).fill('Test ND');
    await page.getByRole('row', { name: '1 Test ND Test ND $ Test ND' }).getByPlaceholder('mm/dd/yyyy', { exact: true }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '1 Test ND Test ND $ Test ND' }).getByPlaceholder('mm/dd/yyyy', { exact: true }).fill('Test ND');
    await page.locator('span:nth-child(2) > .box-indicator').first().click();
    await page.locator('.yesno-group > span > .box-indicator').first().click();
    await page.locator('.choice-option > .box-indicator').first().click();
    await page.locator('.choice-list > span:nth-child(2) > .box-indicator').first().click();
    await page.getByText('$1,000,000 / $2,000,000').click();
    await page.locator('span:nth-child(3) > .box-indicator').first().click();
    await page.locator('span:nth-child(4) > .box-indicator').first().click();
    await page.getByRole('textbox', { name: 'Per occurrence' }).click();
    await page.getByRole('textbox', { name: 'Per occurrence' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Aggregate' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Aggregate' }).fill('Test ND');
    await page.locator('div:nth-child(5) > .choice-list > span > .box-indicator').first().click();
    await page.locator('div:nth-child(5) > .choice-list > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(5) > .choice-list > span:nth-child(3) > .box-indicator').click();
    await page.locator('div:nth-child(5) > .choice-list > span:nth-child(4) > .box-indicator').click();
    await page.locator('.field > .input-prefix-group > .input').click();
    await page.locator('.field > .input-prefix-group > .input').fill('Test ND');
    await page.locator('div:nth-child(3) > .field-grid > div > .yesno-group > span:nth-child(2) > .box-indicator').first().click();
    await page.locator('div:nth-child(3) > .field-grid > div > .yesno-group > span > .box-indicator').first().click();
    await page.locator('textarea').click();
    await page.locator('textarea').fill('Test ND');
    await page.locator('div:nth-child(3) > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(3) > .yesno-group > span > .box-indicator').first().click();
    await page.locator('textarea').nth(1).click();
    await page.locator('textarea').nth(1).fill('Test ND');
    await page.locator('div:nth-child(5) > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.getByText('Yes').nth(4).click();
    await page.locator('textarea').nth(2).click();
    await page.locator('textarea').nth(2).fill('Test ND');
    await page.locator('div:nth-child(7) > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(7) > .yesno-group > span > .box-indicator').first().click();
    await page.locator('textarea').nth(3).click();
    await page.locator('textarea').nth(3).fill('Test ND');
    await page.getByRole('button', { name: 'Continue →' }).click();
    await page.getByRole('row', { name: 'a', exact: true }).getByPlaceholder('Full name').click();
    await page.getByRole('row', { name: 'a', exact: true }).getByPlaceholder('Full name').fill('Test ND');
    await page.getByRole('row', { name: 'a Test ND' }).getByPlaceholder('%').click();
    await page.getByRole('row', { name: 'a Test ND' }).getByPlaceholder('%').fill('Test ND');
    await page.getByRole('row', { name: 'a Test ND Test ND' }).getByPlaceholder('Years').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: 'a Test ND Test ND' }).getByPlaceholder('Years').fill('Test ND');
    await page.getByRole('row', { name: 'b' }).getByPlaceholder('Years').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: 'b' }).getByPlaceholder('Years').fill('Test ND');
    await page.getByRole('row', { name: 'b Test ND' }).getByPlaceholder('%').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: 'b Test ND' }).getByPlaceholder('%').fill('Test ND');
    await page.getByRole('row', { name: 'b Test ND Test ND' }).getByPlaceholder('Full name').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: 'b Test ND Test ND' }).getByPlaceholder('Full name').fill('Test ND');
    await page.getByRole('row', { name: 'c', exact: true }).getByPlaceholder('Full name').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: 'c', exact: true }).getByPlaceholder('Full name').fill('Test ND');
    await page.getByRole('row', { name: 'c Test ND' }).getByPlaceholder('%').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: 'c Test ND' }).getByPlaceholder('%').fill('Test ND');
    await page.getByRole('row', { name: 'c Test ND Test ND' }).getByPlaceholder('Years').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: 'c Test ND Test ND' }).getByPlaceholder('Years').fill('Test ND');
    await page.locator('div:nth-child(3) > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > .input').fill('Test ND');
    await page.locator('div:nth-child(2) > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(2) > .input').fill('Test ND');
    await page.locator('.field > .input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.field > .input').first().fill('Test ND');
    await page.locator('div:nth-child(4) > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .input').fill('Test ND');
    await page.getByText('Section 4. PersonnelOwnership').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .input').fill('Test ND');
    await page.locator('div:nth-child(6) > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(6) > .input').fill('Test ND');
    await page.locator('span').filter({ hasText: 'Surety (Performance Bond)' }).locator('span').click();
    await page.locator('span').filter({ hasText: 'Fidelity (Crime, Employee' }).locator('span').click();
    await page.getByRole('button', { name: 'Continue →' }).click();
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('Test ND');
    await page.getByRole('textbox').nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(1).fill('Test ND');
    await page.getByRole('textbox').nth(4).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(4).fill('Test ND');
    await page.getByRole('textbox', { name: 'Label' }).first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Label' }).first().fill('Test ND');
    await page.getByRole('textbox', { name: '%' }).first().click();
    await page.getByRole('textbox', { name: '%' }).first().fill('Test ND');
    await page.getByRole('textbox').nth(3).click();
    await page.getByRole('textbox').nth(3).fill('Test ND');
    await page.getByRole('textbox').nth(2).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(2).fill('Test ND');
    await page.getByText('Residential%').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[type="text"]').nth(5).click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[type="text"]').nth(5).fill('Test ND');
    await page.locator('div:nth-child(4) > .field-grid > div:nth-child(2) > .input-prefix-group > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .field-grid > div:nth-child(2) > .input-prefix-group > .input').fill('Test ND');
    await page.locator('div:nth-child(4) > .field-grid > div:nth-child(3) > .input-prefix-group > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > .field-grid > div:nth-child(3) > .input-prefix-group > .input').fill('Test ND');
    await page.locator('div:nth-child(4) > .input-prefix-group > .input').first().fill('Test ND');
    await page.locator('div:nth-child(4) > .input-prefix-group > .input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: '%' }).nth(1).click();
    await page.getByRole('textbox', { name: '%' }).nth(1).fill('Test ND');
    await page.getByRole('textbox', { name: 'Label' }).nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Label' }).nth(1).fill('Test ND');
    await page.locator('div:nth-child(5) > .input-prefix-group > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .input-prefix-group > .input').fill('Test ND');
    await page.locator('div:nth-child(5) > .field-grid > div > .input-prefix-group > .input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .field-grid > div > .input-prefix-group > .input').first().fill('Test ND');
    await page.locator('div:nth-child(5) > .field-grid > div:nth-child(2) > .input-prefix-group > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .field-grid > div:nth-child(2) > .input-prefix-group > .input').fill('Test ND');
    await page.locator('div:nth-child(5) > .field-grid > div:nth-child(3) > .input-prefix-group > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .field-grid > div:nth-child(3) > .input-prefix-group > .input').fill('Test ND');
    await page.locator('div:nth-child(5) > .field-grid > div:nth-child(4) > .input-prefix-group > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(5) > .field-grid > div:nth-child(4) > .input-prefix-group > .input').fill('Test ND');
    await page.getByRole('textbox', { name: 'Label' }).nth(2).click();
    await page.getByRole('textbox', { name: 'Label' }).nth(2).fill('Test ND');
    await page.getByRole('textbox', { name: '%' }).nth(2).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: '%' }).nth(2).fill('Test ND');
    await page.locator('div:nth-child(6) > .field-grid > div > .input-prefix-group > .input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(6) > .field-grid > div > .input-prefix-group > .input').first().fill('Test ND');
    await page.locator('div:nth-child(6) > .field-grid > div:nth-child(2) > .input-prefix-group > .input').click();
    await page.locator('div:nth-child(6) > .field-grid > div:nth-child(2) > .input-prefix-group > .input').fill('Test ND');
    await page.locator('span:nth-child(2) > .box-indicator').first().click();
    await page.locator('div').filter({ hasText: 'Section 5. Operations1.' }).nth(3).click();
    await page.locator('.box-indicator').first().click();
    await page.locator('textarea').click();
    await page.locator('textarea').fill('Test ND');
    await page.getByRole('row', { name: '1' }).getByPlaceholder('Company name').click();
    await page.getByRole('row', { name: '1' }).getByPlaceholder('Company name').fill('Test ND');
    await page.getByRole('row', { name: '2' }).getByPlaceholder('Company name').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '2' }).getByPlaceholder('Company name').fill('Test ND');
    await page.getByRole('row', { name: '3' }).getByPlaceholder('Company name').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '3' }).getByPlaceholder('Company name').fill('Test ND');
    await page.getByRole('row', { name: '1 Test ND' }).getByPlaceholder('%').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '1 Test ND' }).getByPlaceholder('%').fill('Test ND');
    await page.getByRole('row', { name: '2 Test ND' }).getByPlaceholder('%').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '2 Test ND' }).getByPlaceholder('%').fill('Test ND');
    await page.getByRole('row', { name: '3 Test ND' }).getByPlaceholder('%').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '3 Test ND' }).getByPlaceholder('%').fill('Test ND');
    await page.getByRole('row', { name: '1 Test ND Test ND' }).getByPlaceholder('Year').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '1 Test ND Test ND' }).getByPlaceholder('Year').fill('Test ND');
    await page.getByRole('row', { name: '2 Test ND Test ND' }).getByPlaceholder('Year').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '2 Test ND Test ND' }).getByPlaceholder('Year').fill('Test ND');
    await page.getByRole('row', { name: '3 Test ND Test ND' }).getByPlaceholder('Year').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '3 Test ND Test ND' }).getByPlaceholder('Year').fill('Test ND');
    await page.locator('div:nth-child(9) > .field-grid > .field > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(9) > .field-grid > .field > .yesno-group > span > .box-indicator').first().click();
    await page.locator('textarea').nth(1).click();
    await page.locator('textarea').nth(1).fill('Test ND');
    await page.locator('div:nth-child(10) > .field-grid > div > .input-prefix-group > .input').first().click();
    await page.locator('div:nth-child(10) > .field-grid > div > .input-prefix-group > .input').first().fill('Test ND');
    await page.locator('div:nth-child(10) > .field-grid > div:nth-child(2) > .input-prefix-group > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(10) > .field-grid > div:nth-child(2) > .input-prefix-group > .input').fill('Test ND');
    await page.locator('div:nth-child(10) > .field-grid > div:nth-child(3) > .input-prefix-group > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(10) > .field-grid > div:nth-child(3) > .input-prefix-group > .input').fill('Test ND');
    await page.locator('div:nth-child(10) > .field-grid > div:nth-child(4) > .input-prefix-group > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(10) > .field-grid > div:nth-child(4) > .input-prefix-group > .input').fill('Test ND');
    await page.locator('div:nth-child(2) > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(2) > .yesno-group > span > .box-indicator').first().click();
    await page.locator('div:nth-child(11) > .field-grid > div > .yesno-group > span:nth-child(2) > .box-indicator').first().click();
    await page.locator('div:nth-child(11) > .field-grid > div > .yesno-group > span > .box-indicator').first().click();
    await page.locator('div:nth-child(4) > .input').click();
    await page.locator('div:nth-child(4) > .input').fill('Test ND');
    await page.locator('div:nth-child(11) > .field-grid > div:nth-child(2) > .input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(11) > .field-grid > div:nth-child(2) > .input').fill('Test ND');
    await page.getByRole('button', { name: 'Continue →' }).click();
    await page.locator('span').nth(4).click();
    await page.locator('span').nth(2).click();
    await page.locator('div:nth-child(3) > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(3) > .yesno-group > span > .box-indicator').first().click();
    await page.locator('div:nth-child(5) > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(5) > .yesno-group > span > .box-indicator').first().click();
    await page.locator('div:nth-child(7) > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(7) > .yesno-group > span > .box-indicator').first().click();
    await page.locator('div:nth-child(9) > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(9) > .yesno-group > span > .box-indicator').first().click();
    await page.locator('input[type="text"]').click();
    await page.locator('input[type="text"]').fill('Test ND');
    await page.locator('textarea').click();
    await page.locator('textarea').fill('Test ND');
    await page.locator('div:nth-child(2) > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(2) > .yesno-group > span > .box-indicator').first().click();
    await page.locator('div:nth-child(4) > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(4) > .yesno-group > span > .box-indicator').first().click();
    await page.locator('div:nth-child(6) > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(6) > .yesno-group > span > .box-indicator').first().click();
    await page.locator('div:nth-child(8) > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(8) > .yesno-group > span > .box-indicator').first().click();
    await page.getByText('Test ND').click();
    await page.getByRole('button', { name: 'Continue →' }).click();
    await page.locator('span').nth(4).click();
    await page.locator('span').nth(2).click();
    await page.locator('textarea').click();
    await page.locator('textarea').fill('Test ND');
    await page.locator('div:nth-child(3) > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(3) > .yesno-group > span > .box-indicator').first().click();
    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(1).fill('Test ND');
    await page.locator('div:nth-child(5) > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(5) > .yesno-group > span > .box-indicator').first().click();
    await page.getByRole('columnheader', { name: 'Date' }).click();
    await page.getByRole('textbox').nth(2).click();
    await page.getByRole('textbox').nth(2).fill('Test ND');
    await page.getByRole('row', { name: '1 $' }).getByPlaceholder('mm/dd/yyyy').click();
    await page.getByRole('row', { name: '1 $' }).getByPlaceholder('mm/dd/yyyy').fill('Test ND');
    await page.getByRole('row', { name: 'Test ND $' }).getByPlaceholder('Describe the incident').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: 'Test ND $' }).getByPlaceholder('Describe the incident').fill('Test ND');
    await page.getByRole('row', { name: 'Test ND Test ND $' }).getByPlaceholder('Amount').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: 'Test ND Test ND $' }).getByPlaceholder('Amount').fill('Test ND');
    await page.getByRole('row', { name: '2 $' }).getByPlaceholder('mm/dd/yyyy').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '2 $' }).getByPlaceholder('mm/dd/yyyy').fill('Test ND');
    await page.getByRole('row', { name: '2 Test ND $' }).getByPlaceholder('Describe the incident').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '2 Test ND $' }).getByPlaceholder('Describe the incident').fill('Test ND');
    await page.getByRole('row', { name: '2 Test ND Test ND $' }).getByPlaceholder('Amount').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '2 Test ND Test ND $' }).getByPlaceholder('Amount').fill('Test ND');
    await page.getByRole('row', { name: '3 $' }).getByPlaceholder('Amount').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '3 $' }).getByPlaceholder('Amount').fill('Test ND');
    await page.getByRole('row', { name: '3 $ Test ND' }).getByPlaceholder('Describe the incident').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '3 $ Test ND' }).getByPlaceholder('Describe the incident').fill('Test ND');
    await page.getByRole('row', { name: '3 Test ND $ Test ND' }).getByPlaceholder('mm/dd/yyyy').click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('row', { name: '3 Test ND $ Test ND' }).getByPlaceholder('mm/dd/yyyy').fill('Test ND');
    await page.getByText('Do you have knowledge of any incident which may lead to a claim?YesNo').click();
    await page.locator('div:nth-child(4) > .field > .yesno-group > span:nth-child(2) > .box-indicator').click();
    await page.locator('div:nth-child(4) > .field > .yesno-group > span > .box-indicator').first().click();
    await page.locator('textarea').nth(3).click();
    await page.locator('textarea').nth(3).fill('Test ND');
    await page.getByRole('button', { name: 'Review Application' }).click();
    await page.getByRole('button', { name: 'Edit' }).first().click();
    await page.getByRole('button', { name: 'Continue →' }).click();
    await page.getByRole('button', { name: 'Continue →' }).click({
        clickCount: 4
    });
    await page.getByRole('button', { name: 'Review Application' }).click({
        clickCount: 5
    });
    await page.getByRole('button', { name: 'Submit Application' }).click();
    await page.getByText('⬆Click to upload or drag and').click();
    await page.locator('input[type="file"]').setInputFiles(['test-document.pdf', 'test-image.png']);
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('textbox', { name: 'Agency name' }).click();
    await page.getByRole('textbox', { name: 'Agency name' }).fill('Neitclem');
    await page.getByRole('textbox', { name: 'Full name' }).click();
    await page.getByRole('textbox', { name: 'Full name' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'name@agency.com' }).click();
    await page.getByRole('textbox', { name: 'name@agency.com' }).fill('ndelacruz@neitclem.com');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('checkbox', { name: 'I confirm that all' }).click();
    await page.getByRole('checkbox', { name: 'I confirm that all' }).check();
    await page.getByRole('dialog').getByRole('button', { name: 'Submit Application' }).click();
    await page.getByRole('button', { name: 'View PDF' }).click();
    await page.getByRole('button', { name: 'Close' }).click();
    await page.getByRole('button', { name: 'Start New Application' }).click();
});