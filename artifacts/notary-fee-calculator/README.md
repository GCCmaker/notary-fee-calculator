# Notary Fee Calculator

A free offline utility published by Gallivant Core Consulting, LLC.

The active entry is `index.js` → `App.js`, using React Navigation, not Expo Router.
All 51 jurisdiction records and four act types are bundled in `data/notaryFees.js`.
No registration, server, purchase library, installation identifier, token storage,
analytics, or autonomous application requests are required.

## Development

Use pnpm and the managed Expo preview workflow. Keep `REPLIT_EXPO_SESSION_SECRET`
for workspace preview authentication; it is not read by the installed app.

```sh
pnpm install --frozen-lockfile
pnpm run typecheck
pnpm --filter @workspace/notary-fee-calculator exec expo export --platform all --output-dir ../../generated-artifacts/notary-offline
```

The export generates JavaScript/assets only, not a native store binary.

## Links and release limits

- Privacy policy: https://gallivantcore.org/app-privacy
- Support: info@gallivantcore.org
- Publisher: https://gallivantcore.org
- Notary services: https://nomadsnotary.com
- The Apostille companion card has no store destination yet. Set
  `APOSTILLE_APP_STORE_URL` only after the owner provides the real URL.
- Former paid-release materials were removed because they no longer describe this app.
  Existing externally published policy text is not changed by repository edits.
- Configuration inspection is not a compiled Android manifest. Verify final merged
  permissions and Android back-button behavior on a later authorized native build.
