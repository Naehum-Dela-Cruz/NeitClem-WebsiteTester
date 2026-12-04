import { test, expect } from '@playwright/test';

test('Ransomware Application end-to-end submission', async ({ page }) => {
  test.setTimeout(180_000); // Long multi-step form incl. slow save/PDF generation

  // Auto-accept any browser confirm dialogs (e.g. "Start New Application" confirmation)
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept().catch(() => { });
  });

  // ==========================================
  // STEP 1: Applicant Information
  // ==========================================
  await page.goto('https://ransomware.gratusinc.org/');

  await page.getByRole('textbox', { name: 'Enter insured name' }).fill('Test ND');
  await page.getByRole('textbox').nth(1).fill('2026-11-19');
  await page.getByRole('textbox', { name: 'Enter phone number' }).fill('69420');
  await page.getByRole('textbox', { name: 'Enter email address' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter address' }).fill('Test st, test sub, test add');
  await page.getByRole('textbox', { name: 'Enter city' }).first().fill('Los Angeles');
  await page.getByRole('combobox').first().selectOption('CA');
  await page.getByRole('textbox', { name: 'Enter zip code' }).first().fill('90048');
  await page.getByRole('textbox', { name: 'Enter county' }).first().fill('Los Angeles');
  await page.locator('input[type="date"]').nth(1).fill('2026-11-19');
  await page.locator('input[type="date"]').nth(2).fill('2027-11-19');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 2: Security Controls
  // ==========================================
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();
  await page.locator('div:nth-child(6) > .flex.space-x-6 > label').first().click();
  await page.locator('input[name="mfaNonCritical"]').first().check();
  await page.locator('input[name="workstationsProhibitedAdminRights"]').first().check();
  await page.getByRole('textbox', { name: 'Enter details' }).fill('test');
  await page.locator('input[name="managesPrivilegedAccounts"]').first().check();
  await page.getByRole('textbox', { name: 'Enter number of users' }).fill('10');
  await page.getByRole('textbox', { name: 'Describe security controls' }).fill('test');
  await page.locator('input[name="networkSegmentation"]').first().check();
  await page.getByRole('textbox', { name: 'e.g., Monthly, Quarterly' }).first().fill('test');
  await page.getByRole('textbox', { name: 'e.g., Monthly, Quarterly' }).nth(1).fill('test');
  await page.getByRole('textbox', { name: 'Enter frequency or N/A' }).fill('test');
  await page.locator('input[name="responsibleForCustomerPatching"]').first().check();
  await page.getByRole('textbox', { name: 'Enter frequency', exact: true }).fill('test');
  await page.locator('input[name="webProxyMonitoring"]').first().check();
  await page.locator('input[name="externalEmailTagging"]').first().check();
  await page.locator('input[name="utilizesMicrosoft365"]').first().check();
  await page.locator('input[name="includesThreatProtection"]').first().check();
  await page.locator('input[name="includesThreatProtection"]').nth(1).check();
  await page.getByRole('textbox', { name: 'Provide explanation' }).fill('test');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 3: Security Practices & Encryption
  // ==========================================
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();
  await page.locator('input[name="testingPhysicalSecurity"]').first().check();
  await page.locator('input[name="encryptionInTransit"]').first().check();
  await page.locator('input[name="encryptionAtRest"]').first().check();
  await page.getByRole('textbox', { name: 'Describe how encryption keys' }).fill('test');
  await page.locator('input[name="rapidAccountTermination"]').first().check();
  await page.getByRole('textbox', { name: 'Provide explanation' }).fill('test');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 4: Backups & Recovery
  // ==========================================
  await page.getByRole('radio', { name: 'Yes' }).first().check();
  await page.getByRole('textbox', { name: 'e.g., Daily, Weekly' }).fill('test');
  await page.getByRole('textbox', { name: 'e.g., Monthly, Quarterly' }).fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(1).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(2).check();
  await page.getByRole('checkbox', { name: 'Cloud' }).check();
  await page.getByRole('checkbox', { name: 'On Premises' }).check();
  await page.getByRole('textbox', { name: 'Enter cloud vendor(s)' }).fill('test');
  await page.getByRole('radio', { name: 'Yes' }).nth(3).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(4).check();
  await page.getByRole('radio', { name: 'Yes' }).nth(5).check();
  await page.getByRole('textbox', { name: 'Enter frequency' }).fill('test');
  await page.getByRole('textbox', { name: 'Provide explanation' }).fill('test');
  await page.getByRole('textbox', { name: 'Additional information' }).fill('test');
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 5: Liability Limits (pre-filled, nothing to enter)
  // ==========================================
  await page.getByRole('button', { name: 'Next' }).click();

  // ==========================================
  // STEP 6: Application Summary → Confirm Review modal
  // ==========================================
  await expect(page.getByRole('heading', { name: 'Application Summary' })).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByRole('button', { name: 'Proceed' })).toBeVisible({ timeout: 10_000 });
  await page.getByRole('button', { name: 'Proceed' }).click();

  // ==========================================
  // STEP 7: Save / Submit
  // ==========================================
  await page.getByRole('button', { name: 'Save Application' }).click();
  await page.getByRole('textbox', { name: 'Sender Full Name *' }).fill('Test ND');
  await page.getByRole('textbox', { name: 'Sender Email Address *' }).fill('ndelacruz@neitclem.com');
  await page.getByRole('textbox', { name: 'Enter your agency name (' }).fill('Neitclem Wholesale Insurance Inc.');
  await page.getByRole('textbox', { name: 'Other Information' }).fill('This is a test. No further action required.');
  await page.getByRole('checkbox', { name: 'By checking this box you' }).check();
  await page.getByRole('button', { name: 'Save Application' }).nth(1).click();

  // Wait for the save overlay to finish
  await expect(page.getByRole('heading', { name: 'Saving Application' })).toBeHidden({ timeout: 60_000 });

  // ==========================================
  // STEP 8: Post-submission verification
  // ==========================================
  const startNew = page.getByRole('button', { name: 'Start New Application' });
  try {
    await expect(startNew).toBeVisible({ timeout: 15_000 });
  } catch (e) {
    await page.screenshot({ path: 'test-results/ransomware-final-step.png', fullPage: true });
    throw e;
  }
  await startNew.click();
});
