import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see docs/TASK.md, Feature 9):
// add to cart, change quantity, the cart persists across navigation and reload, toggle the theme.
const mockProducts = [
  { id: 1, title: 'Test Bag', price: 40, description: 'Bag', category: 'bags', image: '' },
  { id: 2, title: 'Test Coat', price: 60, description: 'Coat', category: 'wear', image: '' },
];

test('catalog to cart journey and totals calculation', async ({ page }) => {
  await page.route('**/products*', (route) => route.fulfill({ json: mockProducts }));

  await page.goto('./');
  await expect(page.getByText('Test Bag')).toBeVisible();

  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.getByRole('button', { name: 'Add to cart' }).click();

  await page.getByRole('link', { name: 'Cart (2)' }).click();
  await expect(page.getByRole('heading', { name: 'Cart' })).toBeVisible();
  await expect(page.getByText('$100.00')).toBeVisible();

  await page.getByRole('button', { name: 'Increase quantity of Test Bag' }).click();
  await expect(page.getByText('$140.00')).toBeVisible();

  await page.getByRole('button', { name: 'Remove Test Coat' }).click();
  await expect(page.getByText('$80.00').first()).toBeVisible();
});

test('persists cart and theme across navigation and page reload', async ({ page }) => {
  await page.route('**/products*', (route) => route.fulfill({ json: mockProducts }));

  await page.goto('./');

  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.getByRole('button', { name: /Switch to/iu }).click();

  await page.reload();

  await expect(page.getByRole('link', { name: 'Cart (1)' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('shows error state when API fails', async ({ page }) => {
  await page.route('**/products*', (route) => route.fulfill({ status: 500 }));

  await page.goto('./');

  await expect(page.getByRole('alert')).toContainText('Failed to fetch products');
});
