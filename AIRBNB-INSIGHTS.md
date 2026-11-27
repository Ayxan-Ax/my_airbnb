# Airbnb App Implementation Insights

## Step 3: Custom hooks and state

Extracting booking behavior into a hook keeps date-night calculation and step validation in one place, while input components remain focused on rendering and dispatching actions. A shared local-storage hook is useful for independent persisted features such as theme, wishlist, saved searches, and reviews.

## Step 4: Performance

Search input is debounced before the property filter runs, and the infinite-scroll hook observes a sentinel rather than attaching scroll listeners. `PropertyCard` receives primitive `liked` state and stable callbacks, so the memo comparison can skip cards whose relevant props did not change. Native image lazy loading and a lazy-loaded property-details boundary reduce upfront work.

Expected render behavior from the component props: toggling a favorite changes the `liked` prop for that property; cards whose `id`, `liked`, and callbacks are unchanged can be skipped by `React.memo`. This is a code-level expectation, not a measured React DevTools result.

### React Profiler comparison

**Not measured in this environment.** Record one favorite toggle in React DevTools Profiler, then repeat with the `memo` wrapper temporarily removed. Add the actual commit/render counts and observed highlighted cards here; do not treat the expected behavior above as a profiler measurement.

## Step 5: Property, booking, and account flows

- Selecting a listing opens a lazy-loaded details modal. Escape and backdrop clicks close it.
- Booking state transitions are handled by a reducer; booking records are stored after the demo payment form validates the inputs.
- Card numbers are only held in component state while the form is open and are not written to local storage.
- Reviews are scoped to a property ID, preventing one property's reviews from appearing on another.
- Wishlist, bookings, searches, profile, reviews, and theme use browser local storage so they survive reloads.

## Implementation challenges

- The project uses the `@/` import alias, so new modules should follow the existing alias convention and TypeScript/Vite configuration.
- Memoization only helps when callbacks passed to memoized cards remain stable; the wishlist reducer actions and selected-property callbacks are stable.
- Debouncing needs to apply to the filter value used by the search hook, while keeping the filter controls immediately responsive.
- Property detail code-splitting is verified by the production build output, which emits a separate `PropertyDetails` chunk.

## What I would improve next

- Add automated tests for booking validation, price calculation, local-storage persistence, and property filtering.
- Replace mock listings and the demo payment form with trusted backend services before production use.
- Add keyboard focus management and a focus trap to the modal for more complete dialog accessibility.
- Capture and document actual Profiler measurements before drawing conclusions about render performance.