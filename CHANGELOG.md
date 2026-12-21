# Decision log — Character Catalog (Task 2)

## 2026-12-18 — Router choice

- **Did:** Recorded the router choice before implementation.
- **Options considered:** React Router versus TanStack Router. Criteria: routing APIs, data-loading model, learning cost, and compatibility with the later state/query stack; reading: `docs/router.md` — Getting Started and API Reference.
- **Decision & justification:** The student chose React Router because they want to first learn with the standard set of tools, not because it is considered universally better.
- **Concepts explained:** React Router and TanStack Router are both SPA routing options; this step chooses the tool but not the implementation details.
- **TODO:** Decide whether to use React Router data or declarative mode, then proceed to setup.

## 2026-12-18 — React Router mode

- **Did:** Recorded the React Router mode choice before implementation.
- **Options considered:** Declarative mode versus data mode. Criteria: route setup, where loading/error handling lives, testability, and whether loading is managed in components or by the router; reading: `docs/router.md` — Getting Started and data-router links.
- **Decision & justification:** Declarative mode is suitable because the student wants to start with `BrowserRouter`/`Routes` and component-based data fetching through hooks.
- **Concepts explained:** Declarative mode does not automatically fetch API data or cancel requests; component hooks/effects can implement loading, errors, and cancellation, for example with `AbortController`. Data mode instead provides router loaders/actions and route-level error handling.
- **TODO:** Decide the URL schema for page, search, and selected detail.

## 2026-12-18 — URL schema

- **Did:** Recorded the URL schema before implementation.
- **Options considered:** Pagination/detail/search in query parameters; detail in a route parameter with filters in query parameters; or a route-based hybrid. Criteria: bookmarkable state, Back/Forward behavior, separation of resource identity from filters, and use of `useParams` versus `useSearchParams`; reading: `docs/router.md` — Basic Routing/URL values and Hooks.
- **Decision & justification:** The student chose a hybrid scheme, for example `/characters/1?page=1&search=rick`, because it separates responsibilities: route params identify a specific resource, while query parameters represent filters and pagination.
- **Concepts explained:** `useParams` reads dynamic route values such as a character ID; `useSearchParams` reads and updates query parameters such as `page` and `search`.
- **TODO:** Decide the unit-testing strategy and E2E scope/structure.

## 2026-12-18 — Unit-testing strategy

- **Did:** Recorded the unit-testing approach before implementation.
- **Options considered:** Vitest mocks for fetch functions, MSW HTTP interception, or tests without network mocks. Criteria: isolation of the network layer, setup cost, dependencies, and coverage of routing/pagination/detail behavior; reading: `docs/README.md` — Vitest and RTL links.
- **Decision & justification:** The student chose Vitest fetch-function mocks because they compactly isolate the network layer, avoid adding extra packages, and align with the task requirements.
- **Concepts explained:** A mocked fetch function lets RTL tests verify routed UI behavior while controlling API responses deterministically. MSW would mock HTTP at a higher interception level.
- **TODO:** Decide the Playwright E2E scope and spec structure.

## 2026-12-18 — Playwright scope and structure

- **Did:** Recorded the Playwright scope and organization before implementation.
- **Options considered:** Covering pagination, search, master-detail, About, 404, and direct reload; organizing specs with page-object helpers versus inline scenarios. Criteria: task requirements, regression coverage, small-project complexity, and avoiding unnecessary abstraction; reading: `docs/README.md` — Playwright.
- **Decision & justification:** The student chose inline scenarios for a small app. `pagination`, `search`, `master-detail`, and `404` are required, while `About` and reload/direct-URL checks provide extra coverage. Specs will be organized as `e2e/catalog.spec.ts` for catalog behavior and `e2e/navigation.spec.ts` for About, 404, and reload/direct URL.
- **Concepts explained:** E2E tests should assert user-visible behavior and stable URLs without testing implementation details. Inline scenarios avoid page-object abstraction in a small project.
- **TODO:** Implement the first small slice after dependencies and route structure are prepared.

## 2026-12-18 — Routing skeleton

- **Did:** Added the initial declarative React Router structure in `src/App.tsx`.
- **Options considered:** Starting with a complete catalog or building isolated pages incrementally. Criteria: visible route structure, ability to test navigation early, and keeping implementation slices small.
- **Decision & justification:** The student chose an incremental approach: add the routing skeleton first, then implement each page separately.
- **Concepts explained:** `BrowserRouter` supplies browser history routing; `Routes` selects a route; the parent `/characters` route provides a shared layout and `Outlet` renders the nested character detail; `Navigate` redirects `/` to `/characters?page=1`; `*` handles unknown routes.
- **TODO:** Implement the first page slice and update it according to the chosen routes and URL schema.

## 2026-12-18 — First implementation slice

- **Did:** Recorded the first page selected for incremental implementation.
- **Options considered:** Catalog, About, 404, or Character detail as the first page. Criteria: core SPA functionality, route and URL visibility, and dependency on other pages.
- **Decision & justification:** The student chose Catalog because it is the main page with core functionality and is the right place to start for a minimally working SPA.
- **Concepts explained:** The Catalog slice should separate API data types/fetching, URL state for `page` and `search`, list rendering, pagination, and loading/error UI.
- **TODO:** Define the Catalog component slice and test behavior before adding the detail, About, and 404 implementations.

## 2026-12-18 — Switch to React Router data mode

- **Did:** Recorded the change from declarative mode to data mode; the routing skeleton has not yet been migrated.
- **Options considered:** Keep declarative mode with component-driven fetching or switch to data mode with route loaders. Criteria: where data loading and errors are handled, request cancellation, and testability; reading: `docs/router.md` — Getting Started and data-router links.
- **Decision & justification:** The student chose data mode to move API loading out of the UI into loaders, use automatic request cancellation, and simplify error handling.
- **Concepts explained:** Interrupted router requests provide an abort signal; a loader must pass `request.signal` to `fetch` for the network request to be cancelled. Route error boundaries can handle loader errors.
- **TODO:** Migrate the existing route skeleton to a data router, preserving the URL scheme and nested detail route; then implement the catalog loader.

## 2026-12-18 — Data-router migration plan

- **Did:** Recorded the student's plan; no routing code was changed.
- **Options considered:** Defining the data router in `App.tsx` or a separate router file; representing nested routes using `children`. Criteria: organizing route configuration and preserving the existing nested detail route; reading: `docs/router.md` — Getting Started and data-router links.
- **Decision & justification:** The student plans to define `createBrowserRouter` in `src/router/index.tsx`, render `RouterProvider` in `App.tsx`, and put the character route in the catalog route's `children`.
- **Concepts explained:** A child route still needs its parent's `Outlet` as the place where it renders.
- **TODO:** Migrate and verify the existing routes before adding the catalog loader.

## 2026-12-18 — Data-router skeleton

- **Did:** The student migrated the route skeleton to `createBrowserRouter` in `src/router/router.tsx` and connected `RouterProvider` in `App.tsx`; the catalog and detail routes retain nested outlets.
- **Options considered:** Follow the previously recorded data-router migration plan, keeping the route configuration separate from `App.tsx`.
- **Decision & justification:** The student implemented the previously chosen data-mode approach to enable route loaders, request cancellation, and route-level error handling.
- **Concepts explained:** The catalog's `Outlet` renders its matched detail child; the shared layout's `Outlet` renders matched child pages.
- **TODO:** The production build passes, but the starter test fails because it expects a heading and the catalog placeholder is a `div`. Resolve the test and verify navigation before adding loaders.

**2026-12-18 — Note:** The student accidentally undid the changelog changes; the entries were restored from the conversation at their request.

## 2026-12-18 — API functions and route loaders

- **Did:** The student added list and detail fetch functions, connected loaders to their routes, and passed the router's abort signal to fetch.
- **Options considered:** Follow the previously selected data-mode approach with route loaders and Vitest fetch mocks; reading: `docs/router.md` — data-router links, and `docs/README.md` — Vitest and RTL links.
- **Decision & justification:** The student implemented the previously chosen data-mode approach to move loading out of the UI and support cancellation and error handling.
- **Concepts explained:** Loaders run before their route renders; `request.signal` can cancel the associated fetch when a navigation is interrupted.
- **TODO:** Reconcile the loader's `name` query parameter with the chosen `search` URL scheme, consider invalid page values and API 404 handling, and update the asynchronous smoke test with a network mock. The build passes; the existing test fails before the catalog heading appears.

## 2026-12-18 — Search parameter mapping

- **Did:** Recorded the mapping decision before changing the loader.
- **Options considered:** Read `search` or `name` from the application URL and map the value to the API's `name` parameter. Criteria: the chosen URL schema and the API's parameter name; reading: `docs/router.md` — URL values.
- **Decision & justification:** The student chose to read `search` in the loader and set `name` in the request function, matching Feature 5 and the API.
- **Concepts explained:** Application URL parameters and API query parameters can use different names when their values are mapped explicitly.
- **TODO:** Apply the mapping and test it with a mocked request; revisit invalid pages, 404 handling, and the asynchronous smoke test.

## 2026-12-18 — Test timing

- **Did:** The student updated the loader to read `search` from the application URL.
- **Options considered:** Write tests alongside implementation or defer them until the end; consider feedback timing and the task's unit and E2E requirements.
- **Decision & justification:** Deferred by student — write tests at the end of implementation.
- **Concepts explained:** No new concepts discussed.
- **TODO:** At the end, update the failing smoke test and add the planned unit and E2E tests, including the search parameter mapping.

## 2026-12-21 — E2E API mocking

- **Did:** The student added Playwright request mocks for catalog and character-detail API responses.
- **Options considered:** Use real API requests or mocked API responses in E2E tests; the student compared test stability after trying real requests.
- **Decision & justification:** The student chose mocked requests because tests using the real API were unstable: the same tests could pass or fail on different runs.
- **Concepts explained:** Mocked responses make test data predictable, but do not verify integration with the live API.
- **TODO:** Verify the E2E suite and task coverage.
