# Decision log — Mini-shop (Task 3)

## 2026-12-25 — Choosing the state library

- **Did:** Selected Redux Toolkit for the global store.
- **Options considered:** Redux Toolkit vs Zustand; weighed structure and boilerplate, selective subscriptions, immutability, DevTools and persistence, testing, and the Task 4 query-library pairing. Reading: `docs/state-management.md` → Theory and Questions to weigh.
- **Decision & justification:** Redux Toolkit — the student prefers its structured approach; they also value its default DevTools, isolated slice testing, and pairing with RTK Query, despite Zustand's more minimal setup.
- **Concepts explained:** Both libraries support selective subscriptions; Redux Toolkit uses Immer in slice reducers, and derived values can be selected rather than stored.
- **TODO:** Confirm the final state interfaces and verify the chosen persistence integration against the starter's dependencies.

## 2026-12-25 — Shaping store state

- **Did:** Chose separate product-catalog and cart slices; cart entries will include product data and quantity, while totals and item count will be derived with selectors.
- **Options considered:** Keep products and cart together or separate them; store only product IDs and quantities or include product data; store totals or derive them; weigh lifecycle, persistence, duplication, and component subscriptions. Reading: `docs/state-management.md` → Redux Toolkit guide.
- **Decision & justification:** Separate slices because products and cart have different lifecycles; keep a product snapshot with each cart entry to render the cart without waiting for the API; derive totals with `createSelector` and subscribe product cards to their own quantity.
- **Concepts explained:** Derived selectors avoid duplicating computed state; narrow subscriptions are intended to limit unrelated UI updates.
- **TODO:** Specify the exact product/cart types and how catalog updates interact with product snapshots.

## 2026-12-25 — Separating theme and cart state

- **Did:** Confirmed theme in React Context and cart in the Redux store.
- **Options considered:** Put cross-cutting state in Context or a store; considered update frequency, consumers, and selective subscriptions. Reading: `docs/context-api.md` → Understanding Context API.
- **Decision & justification:** Use Context for theme because a theme change should affect the whole app; keep cart in the store because components can subscribe to only the values they need.
- **Concepts explained:** Context updates notify consumers when its value changes; store selectors support more targeted subscriptions.
- **TODO:** None.

## 2026-12-25 — Choosing cart persistence

- **Did:** Selected a persistence middleware approach for syncing the cart with `localStorage`.
- **Options considered:** Persistence middleware/store subscription vs a custom hook; weighed where synchronization lives, rehydration timing, and testability. Reading: `docs/state-management.md` → documentation for the chosen library.
- **Decision & justification:** Middleware — keep persistence logic outside the UI, rehydrate before the first render, and test persistence without rendering the React tree.
- **Concepts explained:** Persistence needs both saving state changes and restoring state on startup.
- **TODO:** Select and configure the concrete Redux persistence mechanism; confirm its synchronous/asynchronous rehydration behavior.

## 2026-12-25 — Choosing navigation

- **Did:** Selected React Router with nested routes and a shared parent layout.
- **Options considered:** React Router, TanStack Router, or no router; weighed Feature 4's navigation requirement, prior experience, and setup effort. Reading: `docs/router.md` and `docs/TASK.md` → Feature 4.
- **Decision & justification:** React Router with `Outlet` — the student knows it from the previous task, and a shared parent can keep the header, cart indicator, and theme control mounted while child routes change.
- **Concepts explained:** Nested routes render their matched child through `Outlet`.
- **TODO:** Confirm the specific catalog/cart route structure during implementation planning.

## 2026-12-25 — Selecting the product source

- **Did:** Selected FakeStore API as the catalog source.
- **Options considered:** FakeStore API vs local `products.json`; weighed using real product data against deterministic testing. Reading: `docs/TASK.md` → What you'll build.
- **Decision & justification:** FakeStore API — avoid inventing a product dataset; explicitly handle loading, network errors, and an empty catalog, and mock requests in tests so they do not depend on API availability.
- **Concepts explained:** Remote data requires explicit loading, error, and empty states.
- **TODO:** Decide the API boundary and product type before implementing the catalog.

## 2026-12-25 — Planning unit tests

- **Did:** Planned isolated store tests, user-oriented component tests, theme-context tests, and mocked API requests.
- **Options considered:** Unit-test store logic in isolation and/or test behavior through rendered components; considered context behavior, API failures, partial updates, and coverage thresholds. Reading: `docs/README.md` → Vitest and React Testing Library.
- **Decision & justification:** Test store actions/selectors without rendering React; test catalog/cart interactions as users experience them; test theme initialization, toggling, and document attributes; mock fetch responses and errors. Target at least 80% for statements, branches, functions, and lines.
- **Concepts explained:** Store-level tests and component tests verify different layers; API mocks make request outcomes controllable.
- **TODO:** Confirm the exact coverage configuration and how partial-update behavior will be measured.

## 2026-12-25 — Defining Playwright journeys

- **Did:** Planned E2E coverage for product/cart flows, navigation and reload persistence, theme behavior, and API loading/error states.
- **Options considered:** Cover the required journeys with inline selectors or a page-object helper; start each test with clean storage or seed it where needed; stub requests with `page.route` or use the real API. Weighed readability, isolation, CI reliability, and what each test proves. Reading: `docs/README.md` → Playwright and Mock APIs.
- **Decision & justification:** Use inline selectors for this small app; test adding multiple products, cart quantity/removal and totals, navigation, reload persistence for cart and theme, and loading/error states; use isolated browser contexts and `page.addInitScript` for seeded storage; stub API calls with `page.route` for repeatable tests.
- **Concepts explained:** E2E tests should assert user-visible behavior; fresh browser contexts and controlled network responses reduce cross-test and external-service dependence.
- **TODO:** Run the E2E suite against the built app using the configured build/preview flow.

## 2026-12-25 — Selecting deployment target

- **Did:** Selected GitHub Pages for deployment.
- **Options considered:** GitHub Pages, Netlify, Vercel, or another host; weighed existing GitHub Actions setup, Vite static output, configuration needs, and the live link required in the PR. Reading: `docs/TASK.md` → Technical Requirements.
- **Decision & justification:** GitHub Pages — the repository already has a GitHub Actions workflow, and Vite builds static assets; the student will verify `base`, Pages permissions, CI, and the deployed URL before adding it to the PR.
- **Concepts explained:** Static hosting may require a Vite `base` path aligned with the deployment URL.
- **TODO:** Verify the workflow and repository Pages settings when deployment is reached.
