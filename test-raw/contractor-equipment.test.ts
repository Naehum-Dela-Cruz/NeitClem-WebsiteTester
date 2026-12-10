import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://contractors-equipment.gratusinc.org/');
    await page.getByRole('button', { name: 'Start Application' }).click();
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('Test ND');
    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(1).fill('Test Address, Test City, CA');
    await page.getByRole('textbox').nth(2).click();
    await page.getByRole('textbox').nth(2).fill('Test ND');
    await page.getByRole('textbox').nth(3).click();
    await page.getByRole('textbox').nth(3).fill('123456789');
    await page.getByRole('textbox').nth(4).click();
    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(1).press('ControlOrMeta+a');
    await page.getByRole('textbox').nth(1).press('ControlOrMeta+c');
    await page.getByRole('textbox').nth(4).click();
    await page.getByRole('textbox').nth(4).fill('Test Address, Test City, CA');
    await page.getByRole('textbox').nth(5).click();
    await page.getByRole('textbox').nth(5).fill('99');
    await page.locator('input[type="date"]').first().fill('2026-12-09');
    await page.locator('input[type="date"]').nth(1).fill('2026-12-09');
    await page.locator('div:nth-child(8) > div > .step2-input').click();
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
    await page.getByRole('textbox', { name: 'Coverage' }).fill('99999');
    await page.getByRole('textbox', { name: 'Deductible' }).click();
    await page.getByRole('textbox', { name: 'Deductible' }).fill('99999');
    await page.locator('td:nth-child(2) > div > .form-control').first().click();
    await page.locator('td:nth-child(2) > div > .form-control').first().fill('1');
    await page.locator('tr:nth-child(2) > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(2) > div > .form-control').first().fill('1');
    await page.locator('tr:nth-child(3) > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('tr:nth-child(3) > td:nth-child(2) > div > .form-control').first().fill('2');
    await page.locator('tr:nth-child(4) > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('tr:nth-child(4) > td:nth-child(2) > div > .form-control').first().fill('2');
    await page.locator('tr:nth-child(5) > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('tr:nth-child(5) > td:nth-child(2) > div > .form-control').first().fill('3');
    await page.locator('tr:nth-child(6) > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('tr:nth-child(6) > td:nth-child(2) > div > .form-control').first().fill('3');
    await page.locator('td:nth-child(3) > div > .form-control').first().click();
    await page.locator('td:nth-child(3) > div > .form-control').first().fill('1');
    await page.locator('tr:nth-child(2) > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(3) > div > .form-control').first().fill('2');
    await page.locator('tr:nth-child(3) > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('tr:nth-child(3) > td:nth-child(3) > div > .form-control').first().fill('12');
    await page.locator('tr:nth-child(4) > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('tr:nth-child(4) > td:nth-child(3) > div > .form-control').first().fill('2');
    await page.locator('tr:nth-child(3) > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('tr:nth-child(3) > td:nth-child(3) > div > .form-control').first().fill('1');
    await page.locator('tr:nth-child(5) > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('tr:nth-child(5) > td:nth-child(3) > div > .form-control').first().fill('1');
    await page.locator('tr:nth-child(6) > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('tr:nth-child(6) > td:nth-child(3) > div > .form-control').first().fill('2');
    await page.locator('tr:nth-child(7) > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('tr:nth-child(7) > td:nth-child(2) > div > .form-control').first().fill('4');
    await page.locator('tr:nth-child(8) > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('tr:nth-child(8) > td:nth-child(2) > div > .form-control').first().fill('4');
    await page.locator('tr:nth-child(9) > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('tr:nth-child(9) > td:nth-child(2) > div > .form-control').first().fill('4');
    await page.locator('tr:nth-child(10) > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('tr:nth-child(10) > td:nth-child(2) > div > .form-control').first().fill('4');
    await page.locator('tr:nth-child(7) > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('tr:nth-child(7) > td:nth-child(3) > div > .form-control').first().fill('1');
    await page.locator('tr:nth-child(8) > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('tr:nth-child(8) > td:nth-child(3) > div > .form-control').first().fill('2');
    await page.locator('tr:nth-child(9) > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('tr:nth-child(9) > td:nth-child(3) > div > .form-control').first().fill('3');
    await page.locator('tr:nth-child(10) > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('tr:nth-child(10) > td:nth-child(3) > div > .form-control').first().fill('4');
    await page.locator('td:nth-child(4) > div > .form-control').first().click();
    await page.locator('td:nth-child(4) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(2) > td:nth-child(4) > div > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(4) > div > .form-control').first().fill('99999');
    await page.locator('td:nth-child(4) > div > .form-control').first().click();
    await page.locator('td:nth-child(4) > div > .form-control').first().fill('99999');
    await page.locator('td:nth-child(4) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('td:nth-child(4) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('tr:nth-child(3) > td:nth-child(4) > div > .form-control').first().click();
    await page.locator('tr:nth-child(3) > td:nth-child(4) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(4) > td:nth-child(4) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(4) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(5) > td:nth-child(4) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(5) > td:nth-child(4) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(6) > td:nth-child(4) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(6) > td:nth-child(4) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(7) > td:nth-child(4) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(7) > td:nth-child(4) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(8) > td:nth-child(4) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(8) > td:nth-child(4) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(9) > td:nth-child(4) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(9) > td:nth-child(4) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(10) > td:nth-child(4) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(10) > td:nth-child(4) > div > .form-control').first().fill('99999');
    await page.locator('td:nth-child(5) > div > .form-control').first().click();
    await page.locator('td:nth-child(5) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(2) > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(5) > div > .form-control').first().fill('9999999999');
    await page.locator('tr:nth-child(3) > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(5)').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(5) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(4) > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(5) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(5) > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(5) > td:nth-child(5) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(2) > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(5) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('tr:nth-child(2) > td:nth-child(5) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(6) > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(6) > td:nth-child(5) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(7) > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(7) > td:nth-child(5) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(8) > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(8) > td:nth-child(5) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(9) > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(9) > td:nth-child(5) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(10) > td:nth-child(5) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(10) > td:nth-child(5) > div > .form-control').first().fill('99999');
    await page.locator('td:nth-child(6) > div > .form-control').first().click();
    await page.locator('td:nth-child(6) > div > .form-control').first().fill('Test');
    await page.locator('td:nth-child(6) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('td:nth-child(6) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('tr:nth-child(2) > td:nth-child(6) > div > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(6) > div > .form-control').first().fill('Test');
    await page.locator('tr:nth-child(3) > td:nth-child(6) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(6) > div > .form-control').first().fill('Test');
    await page.locator('tr:nth-child(4) > td:nth-child(6) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(6) > div > .form-control').first().fill('Test');
    await page.locator('tr:nth-child(5) > td:nth-child(6) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(5) > td:nth-child(6) > div > .form-control').first().fill('Test');
    await page.locator('tr:nth-child(6) > td:nth-child(6) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(6) > td:nth-child(6) > div > .form-control').first().fill('Test');
    await page.locator('tr:nth-child(7) > td:nth-child(6) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(7) > td:nth-child(6) > div > .form-control').first().fill('Test');
    await page.locator('tr:nth-child(8) > td:nth-child(6) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(8) > td:nth-child(6) > div > .form-control').first().fill('Test');
    await page.locator('tr:nth-child(9) > td:nth-child(6) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(9) > td:nth-child(6) > div > .form-control').first().fill('Test');
    await page.locator('tr:nth-child(10) > td:nth-child(6) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(10) > td:nth-child(6) > div > .form-control').first().fill('Test');
    await page.locator('td:nth-child(7) > div > .form-control').first().click();
    await page.locator('td:nth-child(7) > div > .form-control').first().fill('Y');
    await page.locator('tr:nth-child(2) > td:nth-child(7) > div > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(7) > div > .form-control').first().fill('Y');
    await page.locator('tr:nth-child(2) > td:nth-child(7) > div > .form-control').first().press('ArrowDown');
    await page.locator('tr:nth-child(3) > td:nth-child(7) > div > .form-control').first().click();
    await page.locator('tr:nth-child(3) > td:nth-child(7) > div > .form-control').first().fill('y');
    await page.locator('tr:nth-child(4) > td:nth-child(7) > div > .form-control').first().click();
    await page.locator('tr:nth-child(4) > td:nth-child(7) > div > .form-control').first().fill('y');
    await page.locator('tr:nth-child(5) > td:nth-child(7) > div > .form-control').first().click();
    await page.locator('tr:nth-child(5) > td:nth-child(7) > div > .form-control').first().fill('Y');
    await page.locator('tr:nth-child(6) > td:nth-child(7) > div > .form-control').first().click();
    await page.locator('tr:nth-child(6) > td:nth-child(7) > div > .form-control').first().fill('N');
    await page.locator('tr:nth-child(7) > td:nth-child(7) > div > .form-control').first().click();
    await page.locator('tr:nth-child(7) > td:nth-child(7) > div > .form-control').first().fill('N');
    await page.locator('tr:nth-child(8) > td:nth-child(7) > div > .form-control').first().click();
    await page.locator('tr:nth-child(8) > td:nth-child(7) > div > .form-control').first().fill('n');
    await page.locator('tr:nth-child(9) > td:nth-child(7) > div > .form-control').first().click();
    await page.locator('tr:nth-child(9) > td:nth-child(7) > div > .form-control').first().fill('n');
    await page.locator('tr:nth-child(10) > td:nth-child(7) > div > .form-control').first().click();
    await page.locator('tr:nth-child(10) > td:nth-child(7) > div > .form-control').first().fill('N');
    await page.locator('td:nth-child(8) > div > .form-control').first().click();
    await page.locator('td:nth-child(8) > div > .form-control').first().fill('99');
    await page.locator('tr:nth-child(2) > td:nth-child(8) > div > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(8) > div > .form-control').first().fill('99');
    await page.locator('tr:nth-child(3) > td:nth-child(8) > div > .form-control').first().click();
    await page.locator('tr:nth-child(3) > td:nth-child(8) > div > .form-control').first().fill('99');
    await page.locator('tr:nth-child(4) > td:nth-child(8) > div > .form-control').first().click();
    await page.locator('tr:nth-child(4) > td:nth-child(8) > div > .form-control').first().fill('999');
    await page.locator('tr:nth-child(5) > td:nth-child(8) > div > .form-control').first().click();
    await page.locator('tr:nth-child(5) > td:nth-child(8) > div > .form-control').first().fill('99');
    await page.locator('tr:nth-child(6) > td:nth-child(8) > div > .form-control').first().click();
    await page.locator('tr:nth-child(6) > td:nth-child(8) > div > .form-control').first().fill('99');
    await page.locator('tr:nth-child(7) > td:nth-child(8) > div > .form-control').first().click();
    await page.locator('tr:nth-child(7) > td:nth-child(8) > div > .form-control').first().fill('99');
    await page.locator('tr:nth-child(8) > td:nth-child(8) > div > .form-control').first().click();
    await page.locator('tr:nth-child(8) > td:nth-child(8) > div > .form-control').first().fill('99');
    await page.locator('tr:nth-child(9) > td:nth-child(8) > div > .form-control').first().click();
    await page.locator('tr:nth-child(9) > td:nth-child(8) > div > .form-control').first().fill('99');
    await page.locator('tr:nth-child(10) > td:nth-child(8) > div > .form-control').first().click();
    await page.locator('tr:nth-child(10) > td:nth-child(8) > div > .form-control').first().fill('99');
    await page.locator('tr:nth-child(4) > td:nth-child(8) > div > .form-control').first().click();
    await page.locator('tr:nth-child(4) > td:nth-child(8) > div > .form-control').first().fill('99');
    await page.locator('td:nth-child(9) > div > .form-control').first().click();
    await page.locator('td:nth-child(9) > div > .form-control').first().fill('9999');
    await page.locator('td:nth-child(9) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('td:nth-child(9) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('tr:nth-child(2) > td:nth-child(9) > div > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(9) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(3) > td:nth-child(9) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(9) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(4) > td:nth-child(9) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(9) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(6) > td:nth-child(9)').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(5) > td:nth-child(9) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(5) > td:nth-child(9) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(6) > td:nth-child(9) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(6) > td:nth-child(9) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(7) > td:nth-child(9) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(7) > td:nth-child(9) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(8) > td:nth-child(9) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(8) > td:nth-child(9) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(9) > td:nth-child(9) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(9) > td:nth-child(9) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(10) > td:nth-child(9) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(10) > td:nth-child(9) > div > .form-control').first().fill('9999');
    await page.locator('td:nth-child(10) > div > .form-control').first().click();
    await page.locator('td:nth-child(10) > div > .form-control').first().fill('1');
    await page.locator('tr:nth-child(2) > td:nth-child(10) > div > .form-control').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(10) > div > .form-control').first().fill('2');
    await page.locator('tr:nth-child(3) > td:nth-child(10) > div > .form-control').first().click();
    await page.locator('tr:nth-child(3) > td:nth-child(10) > div > .form-control').first().fill('3');
    await page.locator('tr:nth-child(4) > td:nth-child(10) > div > .form-control').first().click();
    await page.locator('tr:nth-child(4) > td:nth-child(10) > div > .form-control').first().fill('4');
    await page.locator('tr:nth-child(5) > td:nth-child(10) > div > .form-control').first().click();
    await page.locator('tr:nth-child(5) > td:nth-child(10) > div > .form-control').first().fill('5');
    await page.locator('tr:nth-child(6) > td:nth-child(10) > div > .form-control').first().click();
    await page.locator('tr:nth-child(6) > td:nth-child(10) > div > .form-control').first().fill('6');
    await page.locator('tr:nth-child(7) > td:nth-child(10) > div > .form-control').first().click();
    await page.locator('tr:nth-child(7) > td:nth-child(10) > div > .form-control').first().fill('7');
    await page.locator('tr:nth-child(8) > td:nth-child(10) > div > .form-control').first().click();
    await page.locator('tr:nth-child(8) > td:nth-child(10) > div > .form-control').first().fill('8');
    await page.locator('tr:nth-child(9) > td:nth-child(10) > div > .form-control').first().click();
    await page.locator('tr:nth-child(9) > td:nth-child(10) > div > .form-control').first().fill('9');
    await page.locator('tr:nth-child(10) > td:nth-child(10) > div > .form-control').first().click();
    await page.locator('tr:nth-child(10) > td:nth-child(10) > div > .form-control').first().fill('10');
    await page.locator('td:nth-child(11) > div > .form-control').first().click();
    await page.locator('td:nth-child(11) > div > .form-control').first().fill('99999');
    await page.locator('td:nth-child(11) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('td:nth-child(11) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('tr:nth-child(2) > td:nth-child(11) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(11) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(3) > td:nth-child(11) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(11) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(4) > td:nth-child(11) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(11) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(5) > td:nth-child(11) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(5) > td:nth-child(11) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(6) > td:nth-child(11) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(6) > td:nth-child(11) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(7) > td:nth-child(11) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(7) > td:nth-child(11) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(8) > td:nth-child(11) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(8) > td:nth-child(11) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(9) > td:nth-child(11) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(9) > td:nth-child(11) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(10) > td:nth-child(11) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(10) > td:nth-child(11) > div > .form-control').first().fill('99999');
    await page.locator('td:nth-child(12) > div > .form-control').first().click();
    await page.locator('td:nth-child(12) > div > .form-control').first().fill('25');
    await page.locator('td:nth-child(12) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('td:nth-child(12) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('tr:nth-child(2) > td:nth-child(12) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(12) > div > .form-control').first().fill('25');
    await page.locator('tr:nth-child(3) > td:nth-child(12) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(12) > div > .form-control').first().fill('25');
    await page.locator('tr:nth-child(4) > td:nth-child(12) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(4) > td:nth-child(12) > div > .form-control').first().fill('25');
    await page.locator('tr:nth-child(5) > td:nth-child(12) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(5) > td:nth-child(12) > div > .form-control').first().fill('25');
    await page.locator('tr:nth-child(6) > td:nth-child(12) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(6) > td:nth-child(12) > div > .form-control').first().fill('25');
    await page.locator('tr:nth-child(7) > td:nth-child(12) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(7) > td:nth-child(12) > div > .form-control').first().fill('25');
    await page.getByRole('cell', { name: '%', exact: true }).first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(8) > td:nth-child(12) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(8) > td:nth-child(12) > div > .form-control').first().fill('25');
    await page.locator('tr:nth-child(9) > td:nth-child(12) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(9) > td:nth-child(12) > div > .form-control').first().fill('25');
    await page.locator('tr:nth-child(10) > td:nth-child(12) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(10) > td:nth-child(12) > div > .form-control').first().fill('25');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(2) > div > .form-control').first().fill('Y');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > div > .form-control').fill('Y');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['Shift']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > div > .form-control').press('ControlOrMeta+a');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > div > .form-control').press('ControlOrMeta+c');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(2) > div > .form-control').fill('Y');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(2) > div > .form-control').fill('Y');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(5) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(5) > td:nth-child(2) > div > .form-control').fill('Y');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(6) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(6) > td:nth-child(2) > div > .form-control').fill('Y');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(7) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(7) > td:nth-child(2) > div > .form-control').fill('Y');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(8) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(8) > td:nth-child(2) > div > .form-control').fill('Y');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(9) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(9) > td:nth-child(2) > div > .form-control').fill('Y');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(10) > td:nth-child(2) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(10) > td:nth-child(2) > div > .form-control').fill('Y');
    await page.locator('tr:nth-child(11) > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('tr:nth-child(11) > td:nth-child(2) > div > .form-control').first().fill('N');
    await page.locator('tr:nth-child(11) > td:nth-child(2) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('tr:nth-child(11) > td:nth-child(2) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('tr:nth-child(12) > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('tr:nth-child(12) > td:nth-child(2) > div > .form-control').first().fill('N');
    await page.locator('tr:nth-child(13) > td:nth-child(2) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(13) > td:nth-child(2) > div > .form-control').first().fill('N');
    await page.locator('tr:nth-child(14) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(14) > td:nth-child(2) > div > .form-control').fill('N');
    await page.locator('tr:nth-child(15) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(15) > td:nth-child(2) > div > .form-control').fill('N');
    await page.locator('tr:nth-child(16) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(16) > td:nth-child(2) > div > .form-control').fill('N');
    await page.locator('tr:nth-child(17) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(17) > td:nth-child(2) > div > .form-control').fill('N');
    await page.locator('tr:nth-child(18) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(18) > td:nth-child(2) > div > .form-control').fill('N');
    await page.locator('tr:nth-child(19) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(19) > td:nth-child(2) > div > .form-control').fill('N');
    await page.locator('tr:nth-child(20) > td:nth-child(2) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(20) > td:nth-child(2) > div > .form-control').fill('N');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(3) > div > .form-control').first().fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(3) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(3) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(5) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(5) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(6) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(6) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(7) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(7) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(8) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(8) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(9) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(9) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(10) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(10) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('tr:nth-child(11) > td:nth-child(3) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(11) > td:nth-child(3) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(12) > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('tr:nth-child(12) > td:nth-child(3) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(13) > td:nth-child(3) > div > .form-control').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(13) > td:nth-child(3) > div > .form-control').first().fill('99999');
    await page.locator('tr:nth-child(14) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(14) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('tr:nth-child(15) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(15) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('tr:nth-child(16) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(16) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('tr:nth-child(17) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(17) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('tr:nth-child(18) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(18) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('tr:nth-child(19) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(19) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('tr:nth-child(20) > td:nth-child(3) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(20) > td:nth-child(3) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(4) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(4) > div > .form-control').first().fill('Test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(4) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(4) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(4) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(4) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(5) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(5) > div > .form-control').first().fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(5) > div > .form-control').first().press('ControlOrMeta+a');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(5) > div > .form-control').first().press('ControlOrMeta+c');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(5) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(5) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(5) > div > .form-control').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(5) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(6) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(6) > div > .form-control').first().fill('1');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(6) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(6) > div > .form-control').fill('2');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(6) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(6) > div > .form-control').fill('3');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(6) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(6) > div > .form-control').first().fill('1A');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(6) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(6) > div > .form-control').fill('2B');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(6) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(6) > div > .form-control').fill('3C');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(7) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(7) > div > .form-control').first().fill('99');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(7) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(7) > div > .form-control').fill('9999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(7) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(7) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(7) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(7) > div > .form-control').first().fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(7) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(7) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(8) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(8) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(8) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(8) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(8) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(8) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(9) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(9) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(9) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(9) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(9) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(9) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(9) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(10) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(10) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(10) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(10) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(10) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(10) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(11) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(11) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(11) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(11) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(11) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(11) > div > .form-control').fill('test');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(12) > div > .form-control').first().click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr > td:nth-child(12) > div > .form-control').first().fill('50');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(12) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(12) > div > .form-control').fill('50');
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(12) > div > .form-control').click();
    await page.locator('div:nth-child(3) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(12) > div > .form-control').fill('50');
    await page.locator('td:nth-child(13) > div > .form-control').first().click();
    await page.locator('td:nth-child(13) > div > .form-control').first().fill('9999');
    await page.locator('tr:nth-child(2) > td:nth-child(13) > div > .form-control').click();
    await page.locator('tr:nth-child(2) > td:nth-child(13) > div > .form-control').fill('9999');
    await page.locator('tr:nth-child(3) > td:nth-child(13) > div > .form-control').click();
    await page.locator('tr:nth-child(3) > td:nth-child(13) > div > .form-control').fill('9999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td > div > .form-control').first().fill('1');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td > div > .form-control').first().fill('1');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td > div > .form-control').first().fill('2');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td > div > .form-control').first().fill('2');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(2) > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(2) > div > .form-control').first().fill('1');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(2) > div > .form-control').fill('2');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(2) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(2) > div > .form-control').fill('1');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(2) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(2) > div > .form-control').fill('2');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(3) > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(3) > div > .form-control').first().fill('1');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(3) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(3) > div > .form-control').fill('2');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(3) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(3) > div > .form-control').fill('3');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(3) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(3) > div > .form-control').fill('4');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(4) > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(4) > div > .form-control').first().fill('9999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(4) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(4) > div > .form-control').fill('9999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(4) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(4) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(4) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(4) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(4) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(4) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(4) > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(4) > div > .form-control').first().fill('99999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(5) > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(5) > div > .form-control').first().fill('999999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(5) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(5) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(5) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(5) > div > .form-control').fill('99999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(5) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(5) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(5) > div > .form-control').fill('999999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(5) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(5) > div > .form-control').fill('999999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(5) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(5) > div > .form-control').fill('999999');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(6) > div > .form-control').first().click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr > td:nth-child(6) > div > .form-control').first().fill('test');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(6) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(2) > td:nth-child(6) > div > .form-control').fill('test');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(6) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(3) > td:nth-child(6) > div > .form-control').fill('test');
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(6) > div > .form-control').click();
    await page.locator('div:nth-child(4) > div:nth-child(2) > .table > tbody > tr:nth-child(4) > td:nth-child(6) > div > .form-control').fill('test');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('test');
    await page.locator('tr:nth-child(2) > td > .table-input').first().click();
    await page.locator('tr:nth-child(2) > td > .table-input').first().fill('test');
    await page.locator('tr:nth-child(3) > td > .table-input').first().click();
    await page.locator('tr:nth-child(3) > td > .table-input').first().fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(2) > .table-input').first().click();
    await page.locator('tr:nth-child(3) > td:nth-child(2) > .table-input').first().fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .table-input').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .table-input').first().fill('test');
    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(1).fill('test');
    await page.getByRole('cell').nth(2).click();
    await page.getByRole('textbox').nth(2).fill('t');
    await page.getByRole('textbox').nth(2).click();
    await page.getByRole('textbox').nth(2).fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(3) > .table-input').first().click();
    await page.locator('tr:nth-child(2) > td:nth-child(3) > .table-input').first().fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(3) > .table-input').first().click();
    await page.locator('tr:nth-child(3) > td:nth-child(3) > .table-input').first().fill('test');
    await page.getByRole('textbox').nth(3).click();
    await page.getByRole('textbox').nth(3).click();
    await page.getByRole('textbox').nth(3).fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(4) > .table-input').click();
    await page.locator('tr:nth-child(2) > td:nth-child(4) > .table-input').fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(4) > .table-input').click();
    await page.locator('tr:nth-child(3) > td:nth-child(4) > .table-input').fill('test');
    await page.getByRole('textbox').nth(4).click();
    await page.getByRole('textbox').nth(4).fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(5) > .table-input').click();
    await page.locator('tr:nth-child(2) > td:nth-child(5) > .table-input').fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(5) > .table-input').click();
    await page.locator('tr:nth-child(3) > td:nth-child(5) > .table-input').fill('test');
    await page.getByRole('textbox').nth(5).click();
    await page.getByRole('textbox').nth(5).fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(6) > .table-input').click();
    await page.locator('tr:nth-child(2) > td:nth-child(6) > .table-input').fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(6) > .table-input').click();
    await page.locator('tr:nth-child(3) > td:nth-child(6) > .table-input').fill('test');
    await page.getByRole('checkbox').nth(3).check();
    await page.getByRole('checkbox').nth(2).check();
    await page.getByRole('checkbox').nth(1).check();
    await page.locator('div').filter({ hasText: /^Yes$/ }).first().click();
    await page.getByRole('checkbox').first().check();
    await page.locator('.step2-input').first().click();
    await page.locator('.step2-input').first().fill('test');
    await page.locator('.col-md-4 > div > .step2-input').first().click();
    await page.locator('.col-md-4 > div > .step2-input').first().fill('test');
    await page.locator('.col-md-4 > div > .step2-input').first().press('ControlOrMeta+a');
    await page.locator('.col-md-4 > div > .step2-input').first().press('ControlOrMeta+c');
    await page.locator('div').filter({ hasText: /^No$/ }).nth(2).click();
    await page.getByRole('checkbox').nth(5).check();
    await page.getByRole('checkbox').nth(4).check();
    await page.locator('div:nth-child(5) > div > .yes-no-line > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(5) > div > .yes-no-line > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(6) > .col-md-12 > .yes-no-line > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(6) > .col-md-12 > .yes-no-line > .d-flex > div > .form-check-input').first().check();
    await page.locator('.col-md-6 > div > .step2-input').first().click();
    await page.locator('.col-md-6 > div > .step2-input').first().fill('999999');
    await page.locator('div:nth-child(7) > div > div > .step2-input').first().click();
    await page.locator('div:nth-child(7) > div > div > .step2-input').first().fill('9999999');
    await page.locator('div:nth-child(7) > div:nth-child(2) > div > .step2-input').click();
    await page.locator('div:nth-child(7) > div:nth-child(2) > div > .step2-input').fill('9999999999');
    await page.locator('div').filter({ hasText: /^Limit Desired$/ }).nth(4).click();
    await page.locator('.g-3.mb-4 > .col-md-4 > div > .step2-input').click();
    await page.locator('.g-3.mb-4 > .col-md-4 > div > .step2-input').fill('999999');
    await page.locator('div:nth-child(10) > .col-md-12 > .yes-no-line > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(10) > .col-md-12 > .yes-no-line > .d-flex > div > .form-check-input').first().check();
    await page.locator('.limit-inline > .step2-input').click();
    await page.locator('.limit-inline > .step2-input').fill('9999999');
    await page.locator('.g-3.mb-4 > .col-md-6 > div > .step2-input').click();
    await page.locator('.g-3.mb-4 > .col-md-6 > div > .step2-input').fill('99999');
    await page.locator('.g-3.mb-4 > .col-md-12 > .yes-no-line > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('.g-3.mb-4 > .col-md-12 > .yes-no-line > .d-flex > div > .form-check-input').first().check();
    await page.locator('div:nth-child(13) > .col-md-12 > .yes-no-line > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(13) > .col-md-12 > .yes-no-line > .d-flex > div > .form-check-input').first().check();
    await page.locator('.col-md-12 > div > .step2-input').click();
    await page.locator('.col-md-12 > div > .step2-input').fill('test');
    await page.locator('textarea').first().click();
    await page.locator('textarea').first().fill('test');
    await page.locator('div:nth-child(16) > .col-md-6 > div > .step2-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(16) > .col-md-6 > div > .step2-input').fill('test');
    await page.locator('textarea').nth(1).click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('textarea').nth(1).fill('test');
    await page.locator('div:nth-child(18) > .col-md-12 > .yes-no-line > .d-flex > div:nth-child(2) > .form-check-input').check();
    await page.locator('div:nth-child(18) > .col-md-12 > .yes-no-line > .d-flex > div > .form-check-input').first().check();
    await page.locator('textarea').nth(2).click();
    await page.locator('textarea').nth(2).fill('test');
    await page.locator('div:nth-child(20) > div > div > .step2-input').first().click();
    await page.locator('div:nth-child(20) > div > div > .step2-input').first().fill('test');
    await page.locator('div:nth-child(20) > div:nth-child(2) > div > .step2-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(20) > div:nth-child(2) > div > .step2-input').fill('test');
    await page.locator('.g-3.mb-4 > div:nth-child(2) > div > .step2-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.g-3.mb-4 > div:nth-child(2) > div > .step2-input').fill('test');
    await page.locator('.col-md-3 > div > .step2-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('.col-md-3 > div > .step2-input').first().fill('test');
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().click();
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().fill('test');
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div').filter({ hasText: 'Equipment' }).nth(5).click();
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().fill('999');
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td > .table-input').first().click();
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td > .table-input').first().fill('9999');
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr:nth-child(3) > td > .table-input').first().click();
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr:nth-child(3) > td > .table-input').first().fill('9999');
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().click();
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr > td > .table-input').first().fill('9999');
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr > td:nth-child(2) > .table-input').first().click();
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr > td:nth-child(2) > .table-input').first().fill('test');
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td:nth-child(2) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td:nth-child(2) > .table-input').fill('test');
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr:nth-child(3) > td:nth-child(2) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr:nth-child(3) > td:nth-child(2) > .table-input').fill('test');
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr:nth-child(3) > td:nth-child(3) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr:nth-child(3) > td:nth-child(3) > .table-input').fill('test');
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td:nth-child(3) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr:nth-child(2) > td:nth-child(3) > .table-input').fill('test');
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr > td:nth-child(3) > .table-input').first().click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('div:nth-child(22) > .table-responsive > .modern-table > tbody > tr > td:nth-child(3) > .table-input').first().fill('test');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill('1234');
    await page.locator('tr:nth-child(2) > td > .table-input').first().click();
    await page.locator('tr:nth-child(2) > td > .table-input').first().fill('1234');
    await page.locator('tr:nth-child(3) > td > .table-input').first().click();
    await page.locator('tr:nth-child(3) > td > .table-input').first().fill('1234');
    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(1).fill('9999');
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .table-input').click();
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .table-input').fill('9999');
    await page.locator('tr:nth-child(3) > td:nth-child(2) > .table-input').click();
    await page.locator('tr:nth-child(3) > td:nth-child(2) > .table-input').fill('9999');
    await page.getByRole('textbox').nth(2).click();
    await page.getByRole('textbox').nth(2).fill('test');
    await page.getByRole('textbox').nth(2).press('ControlOrMeta+a');
    await page.getByRole('textbox').nth(2).press('ControlOrMeta+c');
    await page.locator('tr:nth-child(2) > td:nth-child(3) > .table-input').click();
    await page.locator('tr:nth-child(2) > td:nth-child(3) > .table-input').fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(3) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(3) > .table-input').fill('test');
    await page.locator('tr:nth-child(3) > td:nth-child(4) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(4) > .table-input').fill('test');
    await page.locator('tr:nth-child(2) > td:nth-child(4) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(4) > .table-input').fill('test');
    await page.getByRole('textbox').nth(3).click({
        modifiers: ['ControlOrMeta']
    });
    await page.getByRole('textbox').nth(3).fill('test');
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
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .table-input').press('ControlOrMeta+a');
    await page.locator('tr:nth-child(2) > td:nth-child(2) > .table-input').press('ControlOrMeta+c');
    await page.getByRole('textbox').nth(5).click();
    await page.getByRole('textbox').nth(5).fill('9999');
    await page.locator('tr:nth-child(2) > td:nth-child(6) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(2) > td:nth-child(6) > .table-input').fill('9999');
    await page.locator('tr:nth-child(3) > td:nth-child(6) > .table-input').click({
        modifiers: ['ControlOrMeta']
    });
    await page.locator('tr:nth-child(3) > td:nth-child(6) > .table-input').fill('9999');
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByRole('button', { name: 'Next →' }).click();
    await page.getByText('I confirm that all').click();
    await page.getByRole('checkbox', { name: 'I confirm that all' }).check();
    await page.getByRole('button', { name: 'OK, Proceed to Next Step' }).click();
    await page.getByRole('button', { name: '⬆ Click to upload or drag and' }).click();
    await page.locator('input[type="file"]').setInputFiles(['test-document.pdf', 'test-image.png']);
    await page.getByRole('textbox', { name: 'Enter any additional' }).click();
    await page.getByRole('textbox', { name: 'Enter any additional' }).fill('test');
    await page.getByRole('textbox', { name: 'Enter agency name' }).click();
    await page.getByRole('textbox', { name: 'Enter agency name' }).fill('Neitclem');
    await page.getByRole('textbox', { name: 'Enter street address' }).click();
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
    await page.getByRole('textbox', { name: 'Enter agent contact number' }).click();
    await page.getByRole('textbox', { name: 'Enter agent contact number' }).fill('123456789');
    await page.getByRole('textbox', { name: 'Enter your full name' }).click();
    await page.getByRole('textbox', { name: 'Enter your full name' }).fill('Naehum Dela Cruz');
    await page.getByRole('textbox', { name: 'Enter agent email' }).click();
    await page.getByRole('textbox', { name: 'Enter agent email' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter agent email' }).press('ControlOrMeta+c');
    await page.getByRole('textbox', { name: 'Enter your email address' }).click();
    await page.getByRole('textbox', { name: 'Enter your email address' }).fill('ndelacruz@neitclem.com');
    await page.getByRole('textbox', { name: 'Enter any additional' }).click();
    await page.getByRole('textbox', { name: 'Enter any additional' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter any additional' }).fill('This is a test. No further action required.');
    await page.getByRole('button', { name: '📋 Submit Application' }).click();
    await page.getByRole('button', { name: '🔍 View PDFs' }).click();
    await page.getByRole('button', { name: 'acord125.pdf' }).click();
    await page.getByRole('button', { name: 'acord152-equipment-schedule.' }).click();
    await page.getByRole('button', { name: 'contractors-equipment-' }).click();
    await page.getByRole('button', { name: 'acord125.pdf' }).click();
    await page.getByRole('button', { name: 'acord152-equipment-schedule.' }).click();
    const download2Promise = page.waitForEvent('download');
    await page.getByRole('button', { name: '⬇ Download All PDFs' }).click();
    const download2 = await download2Promise;
    await page.getByRole('button', { name: 'Close' }).click();
    await page.getByRole('button', { name: '📄 Start New Application' }).click();
});