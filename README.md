# @feature-toggle-dev/sdk-react

React adapter for [@feature-toggle-dev/sdk-typescript](https://www.npmjs.com/package/@feature-toggle-dev/sdk-typescript) — `FeatureToggleProvider`, `useFeature`, and `useFeatureToggle`.

[![Publish to npm](https://github.com/feature-toggle/sdk-react/actions/workflows/publish.yml/badge.svg)](https://github.com/feature-toggle/sdk-react/actions/workflows/publish.yml)

## Install

```bash
npm install @feature-toggle-dev/sdk-react @feature-toggle-dev/sdk-typescript react
# or
pnpm add @feature-toggle-dev/sdk-react @feature-toggle-dev/sdk-typescript react
# or
yarn add @feature-toggle-dev/sdk-react @feature-toggle-dev/sdk-typescript react
# or
bun add @feature-toggle-dev/sdk-react @feature-toggle-dev/sdk-typescript react
```

Previously published as `featuretoggle-sdk-react`, which gets no new releases. The API is unchanged, so switching is a rename in `package.json` and your imports.

Peers: `react` (≥18), `@feature-toggle-dev/sdk-typescript` (^1.2.3).

## Quick start

```tsx
import { FeatureToggleProvider, useFeature } from "@feature-toggle-dev/sdk-react";

function App() {
  return (
    <FeatureToggleProvider apiKey={import.meta.env.VITE_FT_API_KEY}>
      <Checkout />
    </FeatureToggleProvider>
  );
}

function Checkout() {
  const { enabled, loading } = useFeature("new-checkout");
  if (loading) return null;
  return enabled ? <NewCheckout /> : <LegacyCheckout />;
}
```

## Cookbook

Full recipes in [INTEGRATION.md](./INTEGRATION.md) (Cookbook):

| Pattern | See |
|---------|-----|
| Client-only SPA | [INTEGRATION.md](./INTEGRATION.md#client-only-spa-simplest) |
| Stream off + poll | [INTEGRATION.md](./INTEGRATION.md#stream-off--poll) |
| Bring-your-own client | [INTEGRATION.md](./INTEGRATION.md#bring-your-own-client) |
| SSR seed (no flash) | [INTEGRATION.md](./INTEGRATION.md#ssr-seed-no-flash) |
| SSR props (component-level) | [INTEGRATION.md](./INTEGRATION.md#ssr-props-component-level) |
| Companion hook (bulk / refresh) | [INTEGRATION.md](./INTEGRATION.md#companion-hook-bulk--refresh) |
| Manual init | [INTEGRATION.md](./INTEGRATION.md#manual-init) |

Server loader patterns: [TypeScript cookbook](https://github.com/feature-toggle/sdk-typescript/blob/main/INTEGRATION.md#server-patterns-node).

## API

- `<FeatureToggleProvider>` — `apiKey`, optional `client`, `stream`, `pollInterval`, `initialFeatures`, `initialEtag`, `autoInit` (default `true`)
- `useFeature(key)` — `{ enabled, value, loading, error }`
- `useFeatureToggle()` — `{ init, refresh, getFeatures, loading, error }`

`stream` and `pollInterval` forward to the owned Core client (same semantics as `@feature-toggle-dev/sdk-typescript`). Use BYO `client` for custom `fetch` / visibility.

Import `FeatureResponse` from `@feature-toggle-dev/sdk-typescript` — not re-exported from this package.
