# waitlist-demo

A small waitlist service used to exercise code review tooling. Throwaway repository, not a real project.

## Scripts

- `npm test` runs the unit tests with the built-in Node test runner.
- `npm run build` writes `dist/build.json`.
- `npm run lint` checks for tabs and stray `console.log` calls.

## Layout

- `src/auth.js` role and document permission checks
- `src/cart.js` pricing, discounts and shipping
- `src/invite.js` invite tokens and expiry
- `src/pagination.js` 1-based offset pagination

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, test commands and pull request expectations.
