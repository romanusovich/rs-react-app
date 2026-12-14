# Decision log — Weather Dashboard (Task 1)

## 2026-12-09 — Saved locations state management

- **Did:** Chose `useReducer` for the saved-locations list and per-item fetch lifecycle; implementation has not started.
- **Options considered:** `useState` or `useReducer`; compared the complexity of status transitions and how easily update logic can be tested. Reading: `docs/hooks.md` → Basic Hooks (`useState`) and Advanced Hooks (`useReducer`).
- **Decision & justification:** I chose `useReducer` because saved locations will likely be an array of objects with different fields (location, loading status, and weather data). I also think testing will be easier because the logic will be extracted into separate functions.
- **Concepts explained:** A reducer keeps state transitions separate and makes that logic testable.
- **TODO:** Sketch the component structure and data flow; decide what logic to extract into a custom hook and how to distinguish behavior tests from implementation details.

## 2026-12-13 — Initial component structure and weather source

- **Did:** Split the initial UI into `SearchBar`, `WeatherCard`, and `RadioGroup` components, with `App` composing them. Added a Celsius/Fahrenheit selector that converts the displayed temperature without refetching. Selected Open-Meteo as the weather source; search implementation has not started.
- **Options considered:** Keep the initial UI together or split it into role-based components; the student chose separate files to stay within the 50-line `App` limit. For weather data, use Open-Meteo as suggested by the task, another key-free API, or a local mock; the student chose Open-Meteo.
- **Decision & justification:** “I split components into separate files because there is a 50-line limit for the App component. I chose Open-Meteo because it is suggested in the task.”
- **Concepts explained:** Open-Meteo city search requires resolving a city to coordinates before requesting its forecast.
- **TODO:** Decide where controlled search input state and the submitted city should live; decide how to handle multiple geocoding matches. Confirm how the selected metric/imperial units are stored per location, as required by the task.

## 2026-12-13 — Search input state ownership

- **Did:** Chose to keep the controlled search text state inside `SearchBar`; search implementation has not started.
- **Options considered:** Keep the input state in `SearchBar` and submit the city through a callback, or keep it in `App` and pass the value and change handler as props. Considered component responsibility, required props, and behavior-test clarity. Reading: `docs/TASK.md` → Feature 2 and `docs/hooks.md` → Basic Hooks (`useState`).
- **Decision & justification:** “The search happens on button click or Enter, so `SearchBar` owns the state because the input data is not needed elsewhere before the request.”
- **Concepts explained:** A controlled input gets its displayed value from React state; submitting a form can pass the entered city to its parent.
- **TODO:** Add a submit callback from `SearchBar` to `App`; decide how to handle multiple geocoding matches.

## 2026-12-13 — Search submission and units model

- **Did:** Made `SearchBar` a controlled form that submits the city to `App`; added a temporary console log of the submitted city and selected units. Changed the units type and selector to `metric` / `imperial`.
- **Options considered:** Keep the earlier Celsius/Fahrenheit unit values or use the task's `metric` / `imperial` values; keep the entered city local or send it to `App` on submit. The task requires per-location units and a controlled search input.
- **Decision & justification:** “I reworked the units switcher so that later I can save the city with exactly the selected unit.”
- **Concepts explained:** The form submit event handles both clicking Search and pressing Enter; `App` receives the submitted city through a callback.
- **TODO:** Pass the trimmed city rather than the untrimmed input; decide how to handle multiple geocoding matches; replace the temporary log with the search flow.

## 2026-12-13 — Handling multiple city matches

- **Did:** Chose to show all matching cities, including their countries, so the user can select the intended location; implementation has not started.
- **Options considered:** Automatically use the first geocoding result or show all matches for user selection. Considered the risk of same-named cities and the extra UI and test scope. Reading: Open-Meteo Geocoding API and `docs/TASK.md` → Features 2–3.
- **Decision & justification:** “I want to show the full list because cities with the same name can be in different countries; the user can decide which city to save.”
- **Concepts explained:** Geocoding results include location details and coordinates; the selected city's coordinates are used for its weather request.
- **TODO:** Implement rendering and selection of geocoding matches; pass the trimmed city rather than the untrimmed input; replace the temporary log with the search flow.

## 2026-12-13 — Normalize submitted city

- **Did:** Updated `SearchBar` to pass the trimmed city to its submit callback.
- **Options considered:** Pass the raw input or remove surrounding whitespace before submitting.
- **Decision & justification:** Chose to submit the trimmed value so accidental spaces do not become part of the city search.
- **Concepts explained:** Trimming normalizes whitespace at the edges without changing spaces inside a city name.
- **TODO:** Decide whether to fetch weather only after the user selects a geocoding match or for every match.

## 2026-12-13 — Forecasts for all matching cities

- **Did:** Chose to show each geocoding match with its country and weather; implementation has not started.
- **Options considered:** Fetch a forecast after the user selects one city, or fetch forecasts for every match. Considered the intended interface and the loading/error behavior for multiple results. Reading: Open-Meteo Geocoding API and Forecast API.
- **Decision & justification:** “I want the original interface idea: after entering a city, show the matching cities with their countries and weather.”
- **Concepts explained:** The Forecast API accepts comma-separated coordinates for multiple locations and returns a list of results; the response shape differs from a single-location response.
- **TODO:** Define minimal response types and implement the geocoding-to-forecast data flow; decide how to represent loading/errors for multiple results.

## 2026-12-13 — Batch weather request

- **Did:** Chose one Forecast API request with multiple coordinates; implementation has not started.
- **Options considered:** Send one request with comma-separated coordinates or send one request per matching city. Considered API request count, per-result loading/error handling, and response-to-location mapping. Reading: Open-Meteo Forecast API and `docs/TASK.md` → Features 3, 6.
- **Decision & justification:** “One request means fewer API requests, though it may be harder to test.”
- **Concepts explained:** With multiple coordinates, the Forecast API response is a list of per-location responses.
- **TODO:** Define minimal geocoding and batch-forecast response types; design loading/error behavior and map each forecast result to its city.

## 2026-12-13 — Initial Open-Meteo response types

- **Did:** Added initial TypeScript interfaces for geocoding and forecast responses, modeling selected fields rather than the full API schema.
- **Options considered:** Type the complete API payload or type only the fields the app needs; the student chose the smaller set.
- **Decision & justification:** “I described the types according to the documentation with the needed fields.”
- **Concepts explained:** API response types describe external JSON; they are separate from the app's `SavedLocation` model.
- **TODO:** Correct response field names and optional fields; confirm how to pair each forecast result with its geocoding location before implementing requests.

## 2026-12-13 — Normalize temperature when saving

- **Did:** Chose to keep the forecast result in the API's requested unit for search display, then normalize it to Celsius when creating a `SavedLocation`.
- **Options considered:** Convert to Celsius immediately after receiving the API response or when converting a search result into the required `SavedLocation` shape. Considered the search display unit, state model, and conversion testability. Reading: `docs/TASK.md` → Features 3–4 and Open-Meteo Forecast API → Units.
- **Decision & justification:** “It is better to normalize when saving to `SavedLocation`, so search results can display in the unit requested.”
- **Concepts explained:** The task's saved-location model stores canonical Celsius in `weather.tempC`; `units` records the location's selected display preference.
- **TODO:** Correct and verify the API response types; decide and test how batch forecast results map back to geocoding results.

## 2026-12-13 — Correct Open-Meteo response types

- **Did:** Corrected the geocoding type name, made `country` and `results` optional, and changed the forecast temperature field to `temperature_2m`.
- **Options considered:** Keep the initial type definitions or align field names and optional fields with the API response shape.
- **Decision & justification:** Updated the types to match the documented response fields, including cases where optional data is absent.
- **Concepts explained:** A successful geocoding response may have no `results` field when no locations match.
- **TODO:** Decide and test how batch forecast results map back to geocoding results; implement the request effects with cleanup and error handling.

## 2026-12-13 — Search orchestration boundary

- **Did:** Chose to organize search state and request effects in a `useWeatherSearch` custom hook; implementation has not started.
- **Options considered:** Keep search orchestration in `App` or extract it into `useWeatherSearch`. Considered component responsibility, shared forecast logic for saved-location refetch, effect cleanup, and isolated testability. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`) and Custom Hooks.
- **Decision & justification:** “Keeping everything in `App` would make it bloated. The search has geocoding and forecast requests, and saved locations can reuse forecast logic later; testing the hook separately is easier than testing the whole App scenario.”
- **Concepts explained:** A custom hook can encapsulate stateful request orchestration while leaving reusable API request functions available to other flows.
- **TODO:** Define the hook's inputs, returned state, and request lifecycle; decide and test how batch forecast results map back to geocoding results.

## 2026-12-13 — Search hook contract and cancellation

- **Did:** Chose for `useWeatherSearch` to receive the city and units, and return search results, loading status, and an error. Chose to abort in-flight requests when a new search starts.
- **Options considered:** Abort obsolete requests with `AbortController` or allow them to finish and ignore stale responses. Considered preventing old results from replacing newer search results and keeping request state manageable. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** “If a new search starts before the previous one finishes, cancel the previous request completely with `AbortController` and start the new one.”
- **Concepts explained:** Pass an `AbortSignal` to each `fetch` in the request chain and abort it during effect cleanup or before starting the next request.
- **TODO:** Decide how repeated submissions with identical city and units trigger a fresh request; decide and test how batch forecast results map back to geocoding results.

## 2026-12-13 — Triggering repeated searches

- **Did:** Chose for `useWeatherSearch` to expose an explicit search method so every submission can start a request, including repeated identical searches.
- **Options considered:** Pass a request object with a unique attempt ID from `App`, or call an explicit search method on the hook. Considered which layer owns the submit event, extra state in `App`, and testability of repeated requests and cancellation. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** “`App` should only request data; the hook should handle restarting the effect, so `App` does not need an attempt counter and the repeated-search cancellation is easier to test.”
- **Concepts explained:** An effect does not rerun when its dependencies remain unchanged; an explicit call can create a new request even for identical arguments.
- **TODO:** Decide and test how batch forecast results map back to geocoding results; define loading and error behavior for the two-request chain.

## 2026-12-13 — Mapping batch forecasts to cities

- **Did:** Chose to pair batch forecast results with geocoding results by array index, preserving the original coordinate order.
- **Options considered:** Pair a batched response by index or issue a separate forecast request for each city. Considered request count, result association, cancellation, and error handling.
- **Decision & justification:** “This keeps the total number of API requests at two—geocoding and forecast—and makes cancellation easier.”
- **Concepts explained:** The forecast response may be an object for one location or an array for multiple locations; normalize the shape before mapping.
- **TODO:** Implement the hook's two-request sequence, typed response handling, cancellation, and loading/error states.

## 2026-12-13 — First weather-search hook draft

- **Did:** Implemented the geocoding and batch-forecast request flow in `useWeatherSearch`; added unit-aware forecast requests, result-count checks, and a separate `SearchResultLocation` model for unsaved search results.
- **Options considered:** Implemented the previously logged choices: expose an explicit search method, abort prior requests, fetch forecasts in one batch, map results by index, and normalize to Celsius only when saving.
- **Decision & justification:** Followed the student's previously recorded choices for request flow, cancellation, batching, and unit conversion.
- **Concepts explained:** Search results use the requested API unit; persisted `SavedLocation.weather.tempC` remains Celsius.
- **TODO:** Connect the hook to `App`; confirm whether `count=10` is the intended geocoding result cap; add focused tests for no matches, batch mapping, unit selection, and cancellation.

## 2026-12-13 — Geocoding result limit

- **Did:** Chose to request up to 10 geocoding matches.
- **Options considered:** Keep the current limit of 10 or allow up to the API maximum of 100. Considered response size/performance and the chance that the desired city is outside the returned list. Reading: Open-Meteo Geocoding API → `count`.
- **Decision & justification:** “Keep 10 to improve request performance; hopefully the needed result will be in the response.”
- **Concepts explained:** `count=10` caps the candidate list; a city omitted by that cap cannot be selected in the UI.
- **TODO:** Revisit the cap if users cannot find expected city matches.

## 2026-12-13 — Extracting weather API functions

- **Did:** Split API orchestration, geocoding, forecast fetching, and forecast-to-location mapping into separate functions in `src/api/weatherApi.ts`.
- **Options considered:** Keep the request flow in one function or separate responsibilities into smaller functions, considering the single-responsibility principle, lint limits, readability, and testability.
- **Decision & justification:** “The main reason is the single-responsibility principle, followed by lint constraints; the split also improves readability and will make the functions easier to test.”
- **Concepts explained:** Keeping request orchestration separate from API-specific functions makes each step easier to inspect and test.
- **TODO:** Add focused tests for API response mapping and errors; connect the search hook to `App`; map weather codes to user-readable descriptions.

## 2026-12-13 — Integrating weather search

- **Did:** Connected `useWeatherSearch` to `App`, rendered loading, error and result states, and mapped weather codes to descriptions. Added tests for forecast-to-location mapping and malformed results.
- **Options considered:** Followed the previously chosen search hook and batch forecast mapping.
- **Decision & justification:** Followed the student's earlier search-flow decisions.
- **Concepts explained:** Results remain in state when a new search starts; the UI needs to make it clear when displayed data belongs to an earlier search.
- **TODO:** Decide how to display previous results during a new search; test the integrated search and cancellation with mocked network calls; implement saved locations and the error-boundary trigger.

## 2026-12-14 — Search loading UI and abort handling test

- **Did:** Hid previous search cards while a new search is loading and added a hook test that simulates an `AbortError`.
- **Options considered:** Followed the existing choice to abort obsolete requests and avoid showing stale results alongside a new loading state.
- **Decision & justification:** Followed the previously recorded search lifecycle decision.
- **Concepts explained:** An abort error can be ignored without surfacing it as a user-facing search failure.
- **TODO:** Strengthen the test to start two overlapping searches and assert the first signal is aborted and cannot overwrite the second result; fix Oxfmt output and the test's Oxlint warnings.

## 2026-12-14 — Overlapping search race test

- **Did:** Added a hook test that starts two searches, checks that the first request's signal is aborted, resolves the second request first, then resolves the stale first request and verifies the newer result remains.
- **Options considered:** Tested the previously selected abort-and-ignore-stale-results behavior with deferred request promises.
- **Decision & justification:** Followed the previously recorded search lifecycle decision.
- **Concepts explained:** A race test should control completion order to verify an older request cannot overwrite newer state.
- **TODO:** Consider guarding all state updates in the catch path when a request has been aborted; resolve the remaining Oxfmt issue.

## 2026-12-14 — Stale request error guard and formatting

- **Did:** Added an aborted-signal guard in the search hook's catch path and formatted the changed test file.
- **Options considered:** Ignore only `AbortError` or ignore any completion from a request whose controller has been aborted.
- **Decision & justification:** Ignore aborted requests so stale failures cannot replace the current search state.
- **Concepts explained:** A request may become stale independently of the specific error type it later rejects with.
- **TODO:** Continue with saved locations and remaining task requirements.

## 2026-12-14 — Duplicate saved locations

- **Did:** Chose to ignore attempts to add a location that is already saved, using the Open-Meteo location ID to identify it.
- **Options considered:** Ignore duplicate locations or allow duplicate entries. Considered list clarity, the distinction between saved locations and search history, and ID uniqueness.
- **Decision & justification:** “Ignore duplicates so the saved list does not contain repeated cities or become confusing like search history; the Open-Meteo city ID identifies the location.”
- **Concepts explained:** Convert a search result into the required `SavedLocation` shape when adding it, retaining the chosen units and storing the cached temperature in Celsius.
- **TODO:** Implement the reducer's add action and connect the search-result add button; test duplicate prevention and unit-to-Celsius conversion.

## 2026-12-14 — Adding locations to favorites

- **Did:** Added an `ADD_FAVORITE` reducer action that ignores duplicate IDs and converts imperial search temperatures to Celsius for `SavedLocation.weather.tempC`. Connected search-result cards to dispatch the action and rendered saved locations.
- **Options considered:** Followed the previously logged choices to use `useReducer`, identify duplicates by location ID, and normalize temperature when saving.
- **Decision & justification:** Followed the student's previously recorded choices.
- **Concepts explained:** The reducer returns a new array for a successful add and preserves the existing state reference for a duplicate.
- **TODO:** Add focused reducer tests; implement removing favorites and persistence with `useLocalStorage`; keep `App` within the repository's 50-line lint limit and run Oxfmt on the reducer.

## 2026-12-14 — Favorites reducer test strategy

- **Did:** Chose to test `favoritesReducer` directly as a pure function; UI behavior will have separate tests.
- **Options considered:** Test the reducer directly, test only through RTL, or combine reducer tests with a focused UI test. Considered proving state transitions versus user-visible behavior and avoiding duplicate assertions. Reading: `docs/TASK.md` → Feature 8 and `docs/README.md` → Testing.
- **Decision & justification:** “Test the reducer as a pure function now for preserving units, converting imperial temperature to Celsius, and returning the same state for a duplicate ID; test the UI separately.”
- **Concepts explained:** Reducer unit tests verify state-transition logic, while RTL tests should assert user-visible behavior.
- **TODO:** Add reducer tests for add, duplicate ID, units preservation and temperature conversion.

## 2026-12-14 — Favorites reducer tests

- **Did:** Added reducer tests covering metric values, imperial-to-Celsius conversion while preserving imperial preference, and duplicate-ID prevention including referential equality.
- **Options considered:** Followed the selected strategy to test reducer state transitions directly, with UI behavior tested separately.
- **Decision & justification:** Followed the student's recorded testing choice.
- **Concepts explained:** A pure reducer test can assert both the resulting state and unchanged state identity for an ignored duplicate.
- **TODO:** Implement remove/refetch behavior and persistence; add focused UI behavior tests; bring `App` below the 50-line lint limit.

## 2026-12-14 — Removing favorite locations

- **Did:** Added a `REMOVE_FAVORITE` reducer action that filters by ID, connected both search-result toggles and favorite-card buttons to add/remove actions, and tested removal while retaining other locations.
- **Options considered:** Followed the existing reducer-based state choice and the selected pure-reducer testing strategy.
- **Decision & justification:** Followed the student's previously recorded choices.
- **Concepts explained:** Filtering returns a new collection containing every saved location except the removed ID.
- **TODO:** UI tests for add/remove are deferred by the student; implement persistence through `useLocalStorage`, per-location refetch, and the Error Boundary; bring `App` below the 50-line lint limit.

## 2026-12-14 — Local storage hook boundary

- **Did:** Chose a generic `useLocalStorage<T>` hook for persistence; implementation has not started.
- **Options considered:** A generic storage hook or a favorites-specific persistence hook. Considered reuse beyond favorites, reducer coupling, and isolated testing of storage behavior. Reading: `docs/hooks.md` → Custom Hooks and `docs/TASK.md` → Feature 5.
- **Decision & justification:** “A generic hook is genuinely reusable and can persist cities or other information.”
- **Concepts explained:** A custom hook can share stateful storage behavior while callers supply the value type.
- **TODO:** Define initialization, update, and malformed-storage behavior before implementing the hook.

## 2026-12-14 — Generic local-storage hook and tests

- **Did:** Implemented `useLocalStorage<T>`, connected it to favorite state, and added tests for missing keys, valid JSON, malformed JSON fallback, and state/storage updates.
- **Options considered:** Followed the selected generic-hook boundary and tested its observable state and storage behavior.
- **Decision & justification:** Followed the student's recorded choice of a generic reusable hook.
- **Concepts explained:** `JSON.parse` returns runtime data; a TypeScript assertion does not validate that data against `T`.
- **TODO:** Decide how storage read/parse/write failures should be surfaced; consider runtime validation for persisted favorites; address `App` exceeding the 50-line lint limit.

## 2026-12-14 — Local-storage error and validation policy

- **Did:** Chose to fall back to `initialValue` and expose a human-readable error when storage read/write fails or persisted data is invalid.
- **Options considered:** Fall back with a surfaced error or fail explicitly and let the caller handle the failure. Considered whether the UI can distinguish persisted data from in-memory-only data and how to recover from invalid stored JSON.
- **Decision & justification:** “The UI should show a clear error that data was not saved and will only remain until the tab closes. Validate loaded data; if it is invalid, use `initialValue` and inform the user.”
- **Concepts explained:** A TypeScript generic does not validate JSON at runtime; a validator must check the parsed value.
- **TODO:** Choose how a generic `useLocalStorage<T>` receives runtime validation logic; implement and test surfaced read/write/validation errors.

## 2026-12-14 — Local-storage validator boundary

- **Did:** Chose to pass a validator into the generic `useLocalStorage<T>` hook so it can validate loaded data without knowing the domain model.
- **Options considered:** Pass a validator to the generic hook or validate saved favorites in a favorites-specific layer. Considered reuse and keeping domain knowledge out of the generic hook.
- **Decision & justification:** “The hook remains reusable because it knows neither about cities nor other stored data; it only calls the validator and falls back to the safe `initialValue` with an error when the data is invalid.”
- **Concepts explained:** A type guard can narrow parsed `unknown` data to `T` only after runtime checks succeed.
- **TODO:** Add the validator to the hook contract and test valid data, invalid shape fallback, and surfaced read/write failures.

## 2026-12-14 — Storage validation and App extraction

- **Did:** Added an `isSavedLocationArray` validator, passed it to the favorites storage hook, displayed storage errors in `App`, initialized hook state and error together, and extracted search-results/favorites rendering helpers.
- **Options considered:** Followed the selected generic validator boundary and fallback-with-error policy.
- **Decision & justification:** Followed the student's recorded storage and component-structure choices.
- **Concepts explained:** The type guard validates loaded values before narrowing them to `SavedLocation[]`; UI helpers keep `App` focused on composing the page.
- **TODO:** Validate every field required by `SavedLocation` (including `weather.fetchedAt` and optional `error`); consider making the validator required for typed persistence; test the concrete favorites validator; resolve the remaining Oxlint warning; implement per-location refetch and Error Boundary.

## 2026-12-14 — Preserve invalid-storage warning on startup

- **Did:** Guarded the initial favorites-to-storage effect so it does not immediately write the reducer's initial state back over stored data and clear its validation error.
- **Options considered:** Followed the selected behavior to preserve and show the invalid-storage warning while using the safe fallback state.
- **Decision & justification:** Followed the student's previously recorded fallback-with-error decision.
- **Concepts explained:** The reducer and storage hook share the same initial array reference; checking whether their values have diverged distinguishes initialization from an actual state update.
- **TODO:** Add a focused UI test for the startup warning when invalid persisted favorites are encountered; implement per-location refetch and Error Boundary.

## 2026-12-14 — Favorite weather refetch

- **Did:** Added per-location refresh actions, loading and error UI, and a hook that fetches current weather and aborts in-flight requests on cleanup.
- **Options considered:** Followed the previously chosen reducer state model and effect cleanup approach.
- **Decision & justification:** Followed the student's recorded state-management and cancellation decisions.
- **Concepts explained:** An effect depending on the entire favorites array restarts when any item's state changes; one shared abort controller consequently cancels all in-flight requests in that effect.
- **TODO:** Fix repeated requests caused by unrelated favorites updates and distinguish unavailable weather from a real zero temperature. Refetch tests skipped at the student's request; add them before considering Feature 8 complete.

## 2026-12-14 — Local-storage validator implementation

- **Did:** Added an optional runtime validator and an error value to `useLocalStorage`; added tests for valid and invalid data plus malformed JSON and a simulated write failure.
- **Options considered:** Followed the selected generic-hook validator boundary and fallback-with-error policy.
- **Decision & justification:** Followed the student's recorded choices.
- **Concepts explained:** A malformed JSON parse is different from `localStorage.getItem` itself throwing; both are read failures but exercise different paths.
- **TODO:** Require and pass the favorites validator in `App`, display the returned storage error, test an actual read-access failure, and avoid calling a state setter during the state initializer.

## 2026-12-14 — Saved-location validator hardening

- **Did:** Made the storage validator required, checked `weather.fetchedAt` and optional `error`, added focused `SavedLocation[]` validator tests, and integrated the validator and storage error into `App`.
- **Options considered:** Followed the selected generic runtime-validator and fallback-with-error decisions.
- **Decision & justification:** Followed the student's recorded choices.
- **Concepts explained:** Runtime validation needs to check every required field in the persisted type, not just fields currently displayed.
- **TODO:** Ensure the initial favorites-to-storage synchronization does not immediately clear the invalid-storage warning; implement per-location refetch and Error Boundary; UI behavior tests remain deferred.

## 2026-12-14 — Independent favorite refetch effects

- **Did:** Moved per-location refetch into `FavoriteCardItem` so unrelated favorites updates no longer restart all in-flight requests; stopped displaying zero as a fallback for missing weather.
- **Options considered:** Followed the earlier decision to use effect cleanup and independently refetch each saved location.
- **Decision & justification:** Followed the student's recorded refetch and cancellation decisions.
- **Concepts explained:** Each card's effect has its own abort controller; its successful completion must also be guarded against an already-aborted request.
- **TODO:** Guard stale successful responses and avoid suppressing the `App` function-length lint rule; refetch tests remain skipped at the student's request.

## 2026-12-14 — Error boundary and refetch cleanup

- **Did:** Guarded successful refetch responses against cancellation. Added an `ErrorBoundary` around `App`, a fallback with retry, error logging, and a render-error trigger button.
- **Options considered:** Boundary placement and recovery behavior had not yet been discussed; reading: `docs/README.md` → Error Boundary.
- **Decision & justification:** Unresolved (not student's call) — the boundary design decision was not discussed before implementation.
- **Concepts explained:** A render error must occur in a descendant for an Error Boundary to catch it; retrying a persistent error may show the fallback again.
- **TODO:** Discuss and record the student's boundary placement and recovery rationale; test fallback, logging and retry when testing resumes; remove the `App` length-rule suppression.

## 2026-12-14 — Error boundary design rationale

- **Did:** Reviewed the student's existing whole-`App` boundary, fallback, retry behavior, and error logging.
- **Options considered:** Wrap the whole app or individual subtrees; recover by retrying the render or reloading the page. Considered the scope of lost UI, repeated failures, and which details belong in the console versus the user-facing fallback. Reading: `docs/README.md` → Error Boundary.
- **Decision & justification:** “The app is small and the trigger is inside `App`, so I wrapped the whole app to show a fallback instead of a blank screen. Users see a message without technical details and a retry button; `componentDidCatch` logs details to the console. If the error repeats, the fallback appears again.”
- **Concepts explained:** The current retry resets the boundary and remounts its children; it does not reload the browser page. Boundaries catch descendant rendering errors, not errors in the boundary itself.
- **TODO:** Test the fallback, logging and retry when testing resumes; remove the `App` length-rule suppression.
