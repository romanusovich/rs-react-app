import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.
const mockDataRick = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: {
    name: 'Earth (C-137)',
    url: 'https://rickandmortyapi.com/api/location/1',
  },
  location: {
    name: 'Earth (Replacement Dimension)',
    url: 'https://rickandmortyapi.com/api/location/20',
  },
  image: '1.jpeg',
  episode: [],
  url: 'https://rickandmortyapi.com/api/character/1',
  created: '2017-11-04T18:48:46.250Z',
};

const mockData = {
  info: {
    count: 1,
    pages: 2,
    next: 'url',
    prev: null,
  },
  results: [mockDataRick],
};

test.beforeEach(async ({ page }) => {
  await page.route('**/api/character?*', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockData),
    }),
  );

  await page.route('**/api/character/1', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockDataRick),
    }),
  );
});

test('Characters catalog renders and redirects to /characters?page=1', async ({ page }) => {
  await page.goto('./');
  await expect(page).toHaveURL(/\/characters\?page=1$/iu);
  await expect(page.getByRole('heading', { name: /characters catalog/iu })).toBeVisible();
});

test('Characters catalog opens and closes detail view', async ({ page }) => {
  await page.goto('./characters?page=1');
  const linkRick = page.getByRole('link', { name: /rick sanchez/iu });
  await expect(linkRick).toBeVisible();

  await linkRick.click();
  await expect(page.getByRole('heading', { name: /character details/iu })).toBeVisible();
  await expect(page).toHaveURL(/\/characters\/1\?page=1$/iu);

  await page.getByRole('button', { name: /close/iu }).click();
  await expect(page.getByRole('heading', { name: /character details/iu })).toBeHidden();
  await expect(page).toHaveURL(/\/characters\?page=1$/iu);
});

test('Characters catalog pagination', async ({ page }) => {
  await page.goto('./characters?page=1');

  const nextButton = page.getByRole('button', { name: /next/iu });
  const prevButton = page.getByRole('button', { name: /prev/iu });

  await expect(nextButton).toBeVisible();
  await expect(prevButton).toBeVisible();
  await expect(prevButton).toBeDisabled();
  await nextButton.click();
  await expect(page).toHaveURL(/\/characters\?page=2$/iu);

  await expect(prevButton).toBeEnabled();
  await prevButton.click();
  await expect(page).toHaveURL(/\/characters\?page=1$/iu);
});

test('Characters catalog search updates URL', async ({ page }) => {
  await page.goto('./characters?page=2');

  await page.getByPlaceholder(/search characters/iu).fill('rick');
  await page.getByRole('button', { name: /search/iu }).click();

  await expect(page).toHaveURL(/\/characters\?page=1&search=rick$/iu);
  await expect(page.getByText(/rick sanchez/iu)).toBeVisible();
});

test('Unknown route renders 404 page', async ({ page }) => {
  await page.goto('./unknown-route');

  await expect(page.getByText(/page not found/iu)).toBeVisible();
  await page.getByRole('link', { name: /go home/iu }).click();
  await expect(page).toHaveURL(/\/characters\?page=1$/iu);
});
