import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://inland-marine.gratusinc.org/');
    await page.getByRole('button', { name: 'Start Application' }).click();
    await page.getByRole('button', { name: 'Contractor Equipment Coverage' }).click();
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('Test ND');
    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(1).fill('Test address, Test City, CA, 90041');
    await page.getByRole('textbox').nth(2).click();
    await page.getByRole('textbox').nth(2).fill('Test ND');
    await page.getByRole('textbox').nth(3).click();
    await page.getByRole('textbox').nth(3).fill('123456789');
    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(1).press('ControlOrMeta+a');
    await page.getByRole('textbox').nth(1).press('ControlOrMeta+c');
    await page.getByRole('textbox').nth(4).click();
    await page.getByRole('textbox').nth(4).fill('Test address, Test City, CA, 90041');
    await page.getByRole('textbox').nth(5).click();
    await page.getByRole('textbox').nth(5).fill('99');
    await page.locator('input[type="date"]').first().fill('2026-12-10');
    await page.locator('input[type="date"]').nth(1).fill('2026-12-10');
    await page.locator('div:nth-child(8) > div > .step2-input').click();
    await page.locator('div:nth-child(8) > div > .step2-input').fill('Test address, Test City, CA, 90041');
    await page.locator('div:nth-child(8) > div > .step2-input').press('ControlOrMeta+z');
    await page.locator('div:nth-child(8) > div > .step2-input').fill('99');
    await page.locator('textarea').first().click();
    await page.locator('textarea').first().fill('Test');
    await page.locator('textarea').first().press('ControlOrMeta+a');
    await page.locator('textarea').first().press('ControlOrMeta+c');
    await page.locator('textarea').nth(1).click();
    await page.locator('textarea').nth(1).fill('Test');
    await page.getByRole('checkbox', { name: 'Joint Venture' }).check();
    await page.getByRole('checkbox', { name: 'Corporation' }).check();
    await page.locator('div').filter({ hasText: /^Partnership$/ }).click();
    await page.getByRole('checkbox', { name: 'Partnership' }).check();
    await page.getByRole('checkbox', { name: 'Individual' }).check();
    await page.getByRole('textbox', { name: 'Coverage' }).click();
    await page.getByRole('textbox', { name: 'Coverage' }).fill('9999');
    await page.getByRole('textbox', { name: 'Deductible' }).click();
    await page.getByRole('textbox', { name: 'Deductible' }).fill('9999');
    await page.locator('td:nth-child(2) > div > .form-control').first().click();
    await page.locator('td:nth-child(2) > div > .form-control').first().fill('1');
    await page.locator('tr:nth-child(2) > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(2) > div > .form-control').first().fill('2');
    await page.locator('tr:nth-child(3) > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('tr:nth-child(3) > td:nth-child(2) > div > .form-control').first().fill('2');
    await page.locator('tr:nth-child(4) > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('tr:nth-child(4) > td:nth-child(2) > div > .form-control').first().fill('2');
    await page.locator('td:nth-child(3) > div > .form-control').first().click();
    await page.locator('td:nth-child(3) > div > .form-control').first().fill('1');
    await page.locator('tr:nth-child(2) > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(3) > div > .form-control').first().fill('1');
    await page.locator('tr:nth-child(3) > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('tr:nth-child(3) > td:nth-child(3) > div > .form-control').first().fill('2');
    await page.locator('tr:nth-child(4) > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('tr:nth-child(4) > td:nth-child(3) > div > .form-control').first().fill('3');
    await page.locator('td:nth-child(4) > div > .form-control').first().click();
    await page.locator('td:nth-child(4) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(2) > td:nth-child(4) > div > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(4) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(3) > td:nth-child(4) > div > .form-control').first().click();
    await page.locator('tr:nth-child(3) > td:nth-child(4) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(4) > td:nth-child(4) > div > .form-control').first().click();
    await page.locator('tr:nth-child(4) > td:nth-child(4) > div > .form-control').first().fill('9999');
    await page.locator('td:nth-child(5) > div > .form-control').first().click();
    await page.locator('td:nth-child(5) > div > .form-control').first().fill('9999');
    await page.locator('td:nth-child(5) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('td:nth-child(5) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('tr:nth-child(2) > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(5) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(3) > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(5) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(4) > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(5) > div > .form-control').first().fill('9999');
    await page.locator('td:nth-child(11) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(11) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(2) > td:nth-child(11) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(11) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(3) > td:nth-child(11) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(11) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(4) > td:nth-child(11) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(11) > div > .form-control').first().fill('9999');
    await page.locator('td:nth-child(12) > div > .form-control').first().click();
    await page.locator('td:nth-child(12) > div > .form-control').first().fill('50');
    await page.locator('td:nth-child(12) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('td:nth-child(12) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('tr:nth-child(2) > td:nth-child(12) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(12) > div > .form-control').first().fill('50');
    await page.locator('tr:nth-child(3) > td:nth-child(12) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(12) > div > .form-control').first().fill('50');
    await page.locator('tr:nth-child(4) > td:nth-child(12) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(12) > div > .form-control').first().fill('50');
    await page.locator('td:nth-child(6) > div > .form-control').first().click();
    await page.locator('td:nth-child(6) > div > .form-control').first().fill('test');
    await page.locator('td:nth-child(6) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('td:nth-child(6) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('tr:nth-child(2) > td:nth-child(6) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(6) > div > .form-control').first().fill('test');
    await page.locator('tr:nth-child(4) > td:nth-child(6)').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(6) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(6) > div > .form-control').first().fill('test');
    await page.locator('tr:nth-child(4) > td:nth-child(6) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(6) > div > .form-control').first().fill('test');
    await page.locator('td:nth-child(7) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(7) > div > .form-control').first().fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(7) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(7) > div > .form-control').first().fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(7) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(7) > div > .form-control').first().fill('test');
    await page.locator('tr:nth-child(4) > td:nth-child(7) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(7) > div > .form-control').first().fill('test');
    await page.locator('td:nth-child(8) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(8) > div > .form-control').first().fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(8) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(8) > div > .form-control').first().fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(8) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(8) > div > .form-control').first().fill('test');
    await page.locator('tr:nth-child(4) > td:nth-child(8) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(8) > div > .form-control').first().fill('test');
    await page.locator('td:nth-child(9) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(9) > div > .form-control').first().fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(9) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(9) > div > .form-control').first().fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(9) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(9) > div > .form-control').first().fill('test');
    await page.locator('tr:nth-child(4) > td:nth-child(9) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(9) > div > .form-control').first().fill('test');
    await page.locator('td:nth-child(10) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(10) > div > .form-control').first().fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(10) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(10) > div > .form-control').first().fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(10) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(10) > div > .form-control').first().fill('test');
    await page.locator('tr:nth-child(4) > td:nth-child(10) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(10) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(2)').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(2) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(2) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(2)').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(2) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(3) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(3) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(3) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(3) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(4) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(4) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(4) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(4) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(4) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(4) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(6) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(6) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(6) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(6) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(6) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(6) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(8) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(8) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(8) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(8) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(8) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(8) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(9) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(9) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(9) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(9) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(9) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(9) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(10) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(10) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(10) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(10) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(10) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(10) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(11) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(11) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(11) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(11) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(11) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(11) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(12) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(12) > div > .form-control').first().fill('50');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(12) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(12) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(12) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(12) > div > .form-control').fill('50');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(12) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(12) > div > .form-control').fill('50');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(7) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(7) > div > .form-control').first().fill('9999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(7) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(7) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(7) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(7) > div > .form-control').fill('9999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(7) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(7) > div > .form-control').fill('9999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(5) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(5) > div > .form-control').fill('9999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(5) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(5) > div > .form-control').fill('9999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(5) > div > .form-control').first().fill('9999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td > div > .form-control').first().fill('1');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td > div > .form-control').first().fill('2');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td > div > .form-control').first().fill('3');
    await page.locator('div').filter({ hasText: 'Basic InformationName of' }).nth(5).click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td > div > .form-control').first().fill('1');
    await page.locator('.col-12').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td > div > .form-control').first().fill('1');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(2) > div > .form-control').first().fill('1');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > div > .form-control').fill('2');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(2) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(2) > div > .form-control').fill('3');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(3) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(3) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(3) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(3) > div > .form-control').fill('test');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(3) > div > .form-control').fill('test');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(6) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(6) > div > .form-control').fill('test');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(6) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(6) > div > .form-control').fill('test');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(6) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(6) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(5) > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(5) > div > .form-control').first().fill('9999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(5) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(5) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(5)').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(5) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(5) > div > .form-control').fill('9999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(5) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(5) > div > .form-control').fill('9999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(4) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(4) > div > .form-control').fill('9999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(4)').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(4) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(4) > div > .form-control').first().fill('9999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(4) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(4) > div > .form-control').fill('9999');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('9999');
    await page.locator('tr:nth-child(2) > td > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.card-body').click();
    await page.getByRole('cell', { name: '9999' }).getByRole('textbox').fill('test');
    await page.getByRole('cell', { name: '9999' }).getByRole('textbox').press('ControlOrMeta+a');
    await page.getByRole('cell', { name: '9999' }).getByRole('textbox').press('ControlOrMeta+c');
    await page.locator('tr:nth-child(2) > td > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td > .table-input').first().fill('test');
    await page.locator('tr:nth-child(3) > td > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td > .table-input').first().fill('test');
    await page.getByRole('textbox').nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(1).fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .table-input').first().fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(2) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(2) > .table-input').first().fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(3) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(3) > .table-input').first().fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(3) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(3) > .table-input').first().fill('test');
    await page.getByRole('textbox').nth(2).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(2).fill('test');
    await page.getByRole('textbox').nth(3).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(3).fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(4) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(4) > .table-input').fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(4) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(4) > .table-input').fill('test');
    await page.getByRole('textbox').nth(4).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(4).fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(5) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(5) > .table-input').fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(5) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(5) > .table-input').fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(6) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(6) > .table-input').fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(6) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(6) > .table-input').fill('test');
    await page.getByRole('textbox').nth(5).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(5).fill('test');
    await page.getByRole('button', { name: '+ Add Row' }).click();
    await page.locator('tr:nth-child(4) > td:nth-child(6)').click();
    await page.locator('tr:nth-child(4) > td:nth-child(6) > .table-input').click();
    await page.locator('tr:nth-child(4) > td:nth-child(6) > .table-input').fill('test');
    await page.locator('tr:nth-child(4) > td:nth-child(5) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(5) > .table-input').fill('test');
    await page.locator('tr:nth-child(4) > td:nth-child(4) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(4) > .table-input').fill('test');
    await page.locator('tr:nth-child(4) > td:nth-child(3) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(3) > .table-input').fill('test');
    await page.locator('tr:nth-child(4) > td:nth-child(2) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(2) > .table-input').fill('test');
    await page.locator('tr:nth-child(4) > td > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td > .table-input').first().fill('test');
    await page.locator('div').filter({ hasText: /^No$/ }).first().click();
    await page.getByRole('checkbox').nth(1).check();
    await page.getByRole('checkbox').nth(1).uncheck();
    await page.getByRole('checkbox').first().check();
    await page.getByText('No').nth(1).click();
    await page.getByRole('checkbox').nth(3).check();
    await page.locator('div').filter({ hasText: /^Yes$/ }).nth(1).click();
    await page.locator('.col-md-4 > div > .step2-input').first().click();
    await page.locator('.col-md-4 > div > .step2-input').first().fill('test');
    await page.locator('.step2-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.step2-input').first().fill('test');
    await page.getByRole('checkbox').nth(5).check();
    await page.getByRole('checkbox').nth(4).check();
    await page.locator('div').filter({ hasText: /^No$/ }).nth(3).click();
    await page.locator('div:nth-child(6) > div > .yes-no-line > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(6) > div > .yes-no-line > .d-flex > div > .form-check-input').first().check();
    await page.locator('.col-md-6 > div > .step2-input').first().click();
    await page.locator('.col-md-6 > div > .step2-input').first().fill('test');
    await page.locator('div:nth-child(7) > .col-md-12 > .yes-no-line > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(7) > .col-md-12 > .yes-no-line > .d-flex > div > .form-check-input').first().click();
    await page.locator('div:nth-child(7) > .col-md-12 > .yes-no-line > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(8) > div:nth-child(2) > div > .step2-input').click();
    await page.locator('div:nth-child(8) > div:nth-child(2) > div > .step2-input').fill('test');
    await page.locator('div:nth-child(8) > div > div > .step2-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(8) > div > div > .step2-input').first().fill('test');
    await page.locator('.g-3.mb-4 > .col-md-4 > div > .step2-input').click();
    await page.locator('.g-3.mb-4 > .col-md-4 > div > .step2-input').fill('test');
    await page.locator('div:nth-child(11) > .col-md-12 > .yes-no-line > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(11) > .col-md-12 > .yes-no-line > .d-flex > div > .form-check-input').first().check();
    await page.locator('.limit-inline > .step2-input').click();
    await page.locator('.limit-inline > .step2-input').fill('test');
    await page.locator('.g-3.mb-4 > .col-md-6 > div > .step2-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.g-3.mb-4 > .col-md-6 > div > .step2-input').fill('test');
    await page.locator('.g-3.mb-4 > .col-md-12 > .yes-no-line > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('.g-3.mb-4 > .col-md-12 > .yes-no-line > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(14) > .col-md-12 > .yes-no-line > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(14) > .col-md-12 > .yes-no-line > .d-flex > div > .form-check-input').first().check();
    await page.locator('.col-md-12 > div > .step2-input').click();
    await page.locator('.col-md-12 > div > .step2-input').fill('test');
    await page.locator('textarea').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('textarea').first().fill('test');
    await page.locator('div:nth-child(17) > .col-md-6 > div > .step2-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(17) > .col-md-6 > div > .step2-input').fill('test');
    await page.locator('textarea').nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('textarea').nth(1).fill('test');
    await page.locator('div:nth-child(19) > .col-md-12 > .yes-no-line > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(19) > .col-md-12 > .yes-no-line > .d-flex > div > .form-check-input').first().check();
    await page.getByText('Present CarrierExpiring').click();
    await page.locator('textarea').nth(2).click();
    await page.locator('textarea').nth(2).fill('test');
    await page.locator('div:nth-child(21) > div > div > .step2-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(21) > div > div > .step2-input').first().fill('test');
    await page.locator('div:nth-child(21) > div:nth-child(2) > div > .step2-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(21) > div:nth-child(2) > div > .step2-input').fill('test');
    await page.locator('.g-3.mb-4 > div:nth-child(2) > div > .step2-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.g-3.mb-4 > div:nth-child(2) > div > .step2-input').fill('test');
    await page.locator('.col-md-3 > div > .step2-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.col-md-3 > div > .step2-input').first().fill('test');
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().click();
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().fill('test');
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td > .table-input').first().fill('test');
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr:nth-child(3) > td > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr:nth-child(3) > td > .table-input').first().fill('test');
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr:nth-child(3) > td:nth-child(2) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr:nth-child(3) > td:nth-child(2) > .table-input').fill('test');
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td:nth-child(2) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td:nth-child(2) > .table-input').fill('test');
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr > td:nth-child(2) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr > td:nth-child(2) > .table-input').first().fill('test');
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr > td:nth-child(3) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr > td:nth-child(3) > .table-input').first().fill('test');
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td:nth-child(3) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td:nth-child(3) > .table-input').fill('test');
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr:nth-child(3) > td:nth-child(3) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(23) > .table-responsive > .modern-table > tbody > tr:nth-child(3) > td:nth-child(3) > .table-input').fill('test');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('button', { name: '+ Add Row' }).click();
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('test');
    await page.getByRole('textbox').nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(1).fill('test');
    await page.getByRole('textbox').nth(2).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(2).fill('test');
    await page.getByRole('textbox').nth(3).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(3).fill('test');
    await page.getByRole('textbox').nth(4).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(4).fill('test');
    await page.getByRole('textbox').nth(5).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(5).fill('test');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('checkbox', { name: 'I confirm that all' }).check();
    await page.getByRole('button', { name: 'OK, Proceed to Next Step' }).click();
    await page.getByRole('textbox', { name: 'Enter agency name' }).click();
    await page.getByRole('textbox', { name: 'Enter agency name' }).fill('Neitclem');
    await page.getByRole('textbox', { name: 'Enter street address' }).click();
    await page.getByRole('textbox', { name: 'Enter street address' }).click();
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
    await page.getByRole('textbox', { name: 'Enter your full name' }).click();
    await page.getByRole('textbox', { name: 'Enter your full name' }).fill('Naehum Dela Cruz');
    await page.getByRole('textbox', { name: 'Enter your full name' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter your full name' }).fill('Test');
    await page.getByRole('textbox', { name: 'Enter your email address' }).click();
    await page.getByRole('textbox', { name: 'Enter agent email' }).click();
    await page.getByRole('textbox', { name: 'Enter agent email' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter agent email' }).press('ControlOrMeta+c');
    await page.getByRole('textbox', { name: 'Enter your email address' }).click();
    await page.getByRole('textbox', { name: 'Enter your email address' }).fill('ndelacruz@neitclem.com');
    await page.getByRole('textbox', { name: 'Enter any additional' }).click();
    await page.getByRole('textbox', { name: 'Enter any additional' }).fill('This is a test. No further action required.');
    await page.getByRole('button', { name: 'Choose File' }).setInputFiles(['test-document.pdf', 'test-image.png']);
    await page.getByRole('button', { name: '🖨️ Submit Application' }).click();
    await page.getByRole('button', { name: '⬇️ View PDFs' }).click();
    await page.getByRole('button', { name: 'Close' }).click();
    await page.getByRole('button', { name: '🔄 Start New Application' }).click();
    await page.getByRole('button', { name: 'Start Application' }).click();
    await page.getByRole('button', { name: 'Equipment Floater Inland' }).click();
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('button', { name: '← Back' }).click();
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('test');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.locator('textarea').nth(1).click();
    await page.locator('textarea').nth(1).fill('test');
    await page.locator('div:nth-child(18) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().click();
    await page.locator('div:nth-child(18) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().fill('test');
    await page.locator('div:nth-child(18) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().press('ControlOrMeta+a');
    await page.locator('div:nth-child(18) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().press('ControlOrMeta+c');
    await page.locator('div:nth-child(18) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(18) > .table-responsive > .modern-table > tbody > tr > td:nth-child(2) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(18) > .table-responsive > .modern-table > tbody > tr > td:nth-child(2) > .table-input').first().fill('test');
    await page.locator('div:nth-child(18) > .table-responsive > .modern-table > tbody > tr > td:nth-child(3) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(18) > .table-responsive > .modern-table > tbody > tr > td:nth-child(3) > .table-input').first().fill('test');
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('test');
    await page.getByRole('textbox').nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(1).fill('test');
    await page.getByRole('textbox').nth(2).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(2).fill('test');
    await page.getByRole('textbox').nth(3).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(3).fill('test');
    await page.getByRole('textbox').nth(4).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(4).fill('test');
    await page.getByRole('textbox').nth(5).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(5).fill('test');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('button', { name: '+ Add Row' }).click();
    await page.getByRole('textbox').nth(5).click();
    await page.getByRole('textbox').nth(5).fill('test');
    await page.getByRole('textbox').nth(4).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(4).fill('test');
    await page.getByRole('textbox').nth(3).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(3).fill('test');
    await page.getByRole('textbox').nth(2).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(2).fill('test');
    await page.getByRole('textbox').nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(1).fill('test');
    await page.getByRole('textbox').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').first().fill('test');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('checkbox', { name: 'I confirm that all' }).check();
    await page.getByRole('button', { name: 'OK, Proceed to Next Step' }).click();
    await page.getByRole('textbox', { name: 'Enter agency name' }).click();
    await page.getByRole('textbox', { name: 'Enter agency name' }).fill('Neitclem');
    await page.getByRole('textbox', { name: 'Enter street address' }).click();
    await page.getByRole('textbox', { name: 'Enter street address' }).fill('Test');
    await page.getByRole('textbox', { name: 'Enter city' }).click();
    await page.getByRole('textbox', { name: 'Enter city' }).fill('test');
    await page.getByRole('textbox', { name: 'Enter state' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter state' }).fill('test');
    await page.getByRole('textbox', { name: 'Enter postal code' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter postal code' }).fill('test');
    await page.getByRole('textbox', { name: 'Enter agent name' }).click();
    await page.getByRole('textbox', { name: 'Enter agent name' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter agent name' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter agent name' }).press('ControlOrMeta+c');
    await page.getByRole('textbox', { name: 'Enter your full name' }).click();
    await page.getByRole('textbox', { name: 'Enter your full name' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter agent email' }).click();
    await page.getByRole('textbox', { name: 'Enter agent email' }).fill('ndelacruz@neitclem.com');
    await page.getByRole('textbox', { name: 'Enter agent email' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter agent email' }).press('ControlOrMeta+c');
    await page.getByRole('textbox', { name: 'Enter your email address' }).click();
    await page.getByRole('textbox', { name: 'Enter your email address' }).fill('ndelacruz@neitclem.com');
    await page.getByRole('textbox', { name: 'Enter any additional' }).click();
    await page.getByRole('textbox', { name: 'Enter any additional' }).fill('This is a test. No further action required.');
    await page.getByRole('button', { name: 'Choose File' }).setInputFiles(['test-document.pdf', 'test-image.png']);
    await page.getByRole('button', { name: '🖨️ Submit Application' }).click();
    await page.getByRole('button', { name: '⬇️ View PDFs' }).click();
    await page.locator('div').filter({ hasText: '📄 Application PDFs' }).nth(3).click();
    await page.getByRole('button', { name: 'Close' }).click();
    await page.getByRole('button', { name: '🔄 Start New Application' }).click();
    await page.getByRole('button', { name: 'Start Application' }).click();
    await page.getByRole('button', { name: 'Motor Cargo Coverage for' }).click();
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('Test ND');
    await page.getByRole('textbox').first().press('ControlOrMeta+a');
    await page.getByRole('textbox').first().press('ControlOrMeta+c');
    await page.locator('input[type="date"]').first().fill('2026-12-10');
    await page.locator('div').filter({ hasText: /^Joint Venture$/ }).click();
    await page.getByRole('checkbox', { name: 'Corporation' }).check();
    await page.getByRole('checkbox', { name: 'Joint Venture' }).check();
    await page.getByRole('checkbox', { name: 'Partnership' }).check();
    await page.getByRole('checkbox', { name: 'Individual' }).check();
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('Test ND');
    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(1).fill('Test ND');
    await page.getByRole('textbox').nth(2).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(2).fill('Test ND');
    await page.locator('.table-input').first().click();
    await page.locator('.table-input').first().fill('Test ND');
    await page.locator('td:nth-child(3) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(3) > .table-input').first().fill('Test ND');
    await page.locator('td:nth-child(4) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(4) > .table-input').first().fill('Test ND');
    await page.locator('td:nth-child(5) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(5) > .table-input').first().fill('Test ND');
    await page.locator('td:nth-child(6) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(6) > .table-input').first().fill('Test ND');
    await page.locator('.modern-table-wrap.mb-4 > .table-responsive > .modern-table > tbody > tr > td:nth-child(2) > .table-input').first().click();
    await page.locator('.modern-table-wrap.mb-4 > .table-responsive > .modern-table > tbody > tr > td:nth-child(2) > .table-input').first().fill('Test ND');
    await page.locator('.modern-table-wrap.mb-4 > .table-responsive > .modern-table > tbody > tr > td:nth-child(3) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.modern-table-wrap.mb-4 > .table-responsive > .modern-table > tbody > tr > td:nth-child(3) > .table-input').first().fill('Test ND');
    await page.locator('.modern-table-wrap.mb-4 > .table-responsive > .modern-table > tbody > tr > td:nth-child(4) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.modern-table-wrap.mb-4 > .table-responsive > .modern-table > tbody > tr > td:nth-child(4) > .table-input').first().fill('Test ND');
    await page.getByRole('columnheader').filter({ hasText: /^$/ }).nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('columnheader').filter({ hasText: /^$/ }).first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(10) > .table-responsive > .modern-table > tbody > tr > td:nth-child(3) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(10) > .table-responsive > .modern-table > tbody > tr > td:nth-child(3) > .table-input').first().fill('Test ND');
    await page.locator('div:nth-child(10) > .table-responsive > .modern-table > tbody > tr > td:nth-child(4) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(10) > .table-responsive > .modern-table > tbody > tr > td:nth-child(4) > .table-input').first().fill('Test ND');
    await page.locator('div:nth-child(10) > .table-responsive > .modern-table > tbody > tr > td:nth-child(2) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(10) > .table-responsive > .modern-table > tbody > tr > td:nth-child(2) > .table-input').first().fill('Test ND');
    await page.locator('div:nth-child(10) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(10) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().fill('Test ND');
    await page.locator('.col-md-5 > div > .step2-input').click();
    await page.locator('.col-md-5 > div > .step2-input').fill('Test ND');
    await page.getByRole('checkbox').nth(3).check();
    await page.locator('.col-md-12').first().click();
    await page.getByRole('checkbox').nth(2).check();
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('textbox', { name: 'Carrier name' }).first().click();
    await page.getByRole('textbox', { name: 'Carrier name' }).first().fill('Test ND');
    await page.getByRole('textbox', { name: 'Policy No.' }).first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Policy No.' }).first().fill('Test ND');
    await page.getByRole('textbox', { name: 'Carrier name' }).nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Carrier name' }).nth(1).fill('Test ND');
    await page.getByRole('textbox', { name: 'Policy No.' }).nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Policy No.' }).nth(1).fill('Test ND');
    await page.locator('textarea').click();
    await page.locator('textarea').fill('Test ND');
    await page.getByRole('textbox').nth(5).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(5).fill('Test ND');
    await page.locator('input[type="text"]').nth(5).click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('input[type="text"]').nth(5).fill('Test ND');
    await page.locator('div:nth-child(3) > div > .d-flex > .step2-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div > .d-flex > .step2-input').fill('Test ND');
    await page.locator('div:nth-child(4) > div > .d-flex > .step2-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(4) > div > .d-flex > .step2-input').fill('Test ND');
    await page.locator('.d-flex.align-items-center.gap-2 > .step2-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.d-flex.align-items-center.gap-2 > .step2-input').fill('Test ND');
    await page.getByRole('checkbox').nth(3).check();
    await page.getByRole('checkbox').nth(2).check();
    await page.locator('.table-input').first().click();
    await page.locator('.table-input').first().fill('Test ND');
    await page.locator('td:nth-child(2) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(2) > .table-input').first().fill('Test ND');
    await page.locator('td:nth-child(3) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(3) > .table-input').first().fill('Test ND');
    await page.locator('td:nth-child(4) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(4) > .table-input').first().fill('Test ND');
    await page.locator('div:nth-child(9) > .table-responsive > .modern-table > tbody > tr > td:nth-child(4) > .table-input').first().click();
    await page.locator('div:nth-child(9) > .table-responsive > .modern-table > tbody > tr > td:nth-child(4) > .table-input').first().fill('Test ND');
    await page.locator('div:nth-child(9) > .table-responsive > .modern-table > tbody > tr > td:nth-child(3) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(9) > .table-responsive > .modern-table > tbody > tr > td:nth-child(3) > .table-input').first().fill('Test ND');
    await page.locator('div:nth-child(9) > .table-responsive > .modern-table > tbody > tr > td:nth-child(2) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(9) > .table-responsive > .modern-table > tbody > tr > td:nth-child(2) > .table-input').first().fill('Test ND');
    await page.locator('div:nth-child(9) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(9) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().fill('Test ND');
    await page.locator('div:nth-child(11) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().click();
    await page.locator('div:nth-child(11) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().fill('Test ND');
    await page.locator('div:nth-child(11) > .table-responsive > .modern-table > tbody > tr > td:nth-child(2) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(11) > .table-responsive > .modern-table > tbody > tr > td:nth-child(2) > .table-input').first().fill('Test ND');
    await page.locator('div:nth-child(11) > .table-responsive > .modern-table > tbody > tr > td:nth-child(3) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(11) > .table-responsive > .modern-table > tbody > tr > td:nth-child(3) > .table-input').first().fill('Test ND');
    await page.locator('div:nth-child(11) > .table-responsive > .modern-table > tbody > tr > td:nth-child(4) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(11) > .table-responsive > .modern-table > tbody > tr > td:nth-child(4) > .table-input').first().fill('Test ND');
    await page.locator('td:nth-child(5) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(5) > .table-input').first().fill('Test ND');
    await page.locator('td:nth-child(6) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(6) > .table-input').first().fill('Test ND');
    await page.locator('.d-flex > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.d-flex > .table-input').first().fill('Test ND');
    await page.locator('div:nth-child(13) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td:nth-child(6) > .table-input').click();
    await page.locator('div:nth-child(13) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td:nth-child(6) > .table-input').fill('Test ND');
    await page.locator('td:nth-child(7) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(7) > .table-input').first().fill('Test ND');
    await page.locator('td:nth-child(8) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(8) > .table-input').first().fill('Test ND');
    await page.locator('td:nth-child(4) > .d-flex > .table-input').first().click();
    await page.locator('td:nth-child(4) > .d-flex > .table-input').first().fill('Test ND');
    await page.locator('td:nth-child(3) > .d-flex > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(3) > .d-flex > .table-input').first().fill('Test ND');
    await page.locator('td:nth-child(2) > .d-flex > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('td:nth-child(2) > .d-flex > .table-input').first().fill('Test ND');
    await page.locator('.modern-table-wrap.mb-2 > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.modern-table-wrap.mb-2 > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().fill('Test ND');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.locator('div').filter({ hasText: '← BackNext →' }).nth(2).click();
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.locator('div').filter({ hasText: /^I confirm that all information entered is correct and complete\.$/ }).click();
    await page.getByRole('checkbox', { name: 'I confirm that all' }).check();
    await page.getByRole('button', { name: 'OK, Proceed to Next Step' }).click();
    await page.getByRole('textbox', { name: 'Enter agent name' }).click();
    await page.getByRole('textbox', { name: 'Enter agent name' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter your full name' }).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox', { name: 'Enter your full name' }).fill('Test ND');
    await page.getByRole('textbox', { name: 'Enter agent email' }).click();
    await page.getByRole('textbox', { name: 'Enter agent email' }).fill('ndelacruz@neitclem.com');
    await page.getByRole('textbox', { name: 'Enter agent email' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter agent email' }).press('ControlOrMeta+c');
    await page.getByRole('textbox', { name: 'Enter your email address' }).click();
    await page.getByRole('textbox', { name: 'Enter your email address' }).fill('ndelacruz@neitclem.com');
    await page.getByRole('textbox', { name: 'Enter agent name' }).click();
    await page.getByRole('textbox', { name: 'Enter agent name' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter agent name' }).press('ControlOrMeta+c');
    await page.getByRole('textbox', { name: 'Enter agency name' }).click({
        modifiers: ['ControlOrMeta']
    });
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
    await page.getByRole('textbox', { name: 'Enter any additional' }).click();
    await page.getByRole('textbox', { name: 'Enter any additional' }).fill('This is a test. No further action required.');
    await page.getByRole('button', { name: 'Choose File' }).setInputFiles(['test-document.pdf', 'test-image.png']);
    await page.getByRole('button', { name: '🖨️ Submit Application' }).click();
    await page.getByText('⬇️ View PDFs🔄 Start New').click();
    await page.getByRole('button', { name: '⬇️ View PDFs' }).dblclick();
    await page.getByRole('button', { name: '⬇️ View PDFs' }).click();
    await page.locator('div').filter({ hasText: '📄 Application PDFs' }).nth(3).click();
    await page.getByRole('button', { name: 'Close' }).click();
    await page.getByRole('button', { name: '🔄 Start New Application' }).click();
});