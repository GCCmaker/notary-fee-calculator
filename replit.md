# Notary Fee Calculator

Free, offline notary fee reference and calculator for all 50 states and Washington, DC.

## Product and scope

- Version 1 has no accounts, payments, backend, database, analytics, advertising, or lead capture.
- Preserve the approved Nomads Notary compass, name, green/gold/cream palette, and existing screen sequence.
- Preserve the app identifiers. Keep fee data local and unchanged unless the owner authorizes a data update.
- Cover → StatePicker → ActType → Result; About is accessible from the cover and utility screens.
- External links open only after a tap. The Apostille store URL remains unset until the owner supplies it.
- The privacy policy belongs on the owner's existing site, not a new deployment.
- Do not create native/store builds or publish without a new explicit instruction.

## Run and verify

- `pnpm install --frozen-lockfile`
- `pnpm run typecheck`
- Managed workflow: `artifacts/notary-fee-calculator: expo`.
- `pnpm --filter @workspace/notary-fee-calculator exec expo export --platform all --output-dir ../../generated-artifacts/notary-offline`
- JavaScript exports are local checks, not store/native builds or publishing.

## Structure and operation

- `artifacts/notary-fee-calculator/index.js` registers the active `App.js` entry; Expo Router is not used.
- `data/notaryFees.js` holds the original fee dataset; `constants/links.js` holds the unset companion URL.
- Keep `REPLIT_EXPO_SESSION_SECRET` for Expo Go preview authentication. The app does not read it.
- API service/source and purchase setup were removed. Retired API artifact metadata is not a running service.
- An unrelated component-preview Canvas remains in the workspace; do not remove its dependencies to prune the mobile app.
- SDK 58 uses React Native 0.88 and React 19.3. Keep Expo Go-compatible stable versions.
- No native directories or dev-client plugins. Never run Expo prebuild as a configuration check.
- Generated exports/reports belong in ignored `generated-artifacts/`.
