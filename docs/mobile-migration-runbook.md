# React Native + Expo Migration Runbook

## 1. Target repo structure

```text
calorieTracker/
  apps/
    web/                       # Vite web app
    mobile/                    # Expo app
  packages/
    shared/                    # zod schemas + shared types
  supabase/                    # existing backend
```

## 2. What is already scaffolded

- `apps/mobile` with Expo Router route groups:
  - `(auth)` sign-in/sign-up
  - `(tabs)` dashboard/add-meal/history/profile
- `packages/shared` with shared zod schemas:
  - meal types/items
  - analyze-food request/response contract
- Mobile `add-meal` screen already supports:
  - camera/gallery selection
  - optional local-food description
  - `analyze-food` edge function invocation

## 3. Commands (from repository root)

1. Install deps:
   - `npm install`
2. Start web:
   - `npm run web:dev`
3. Start mobile:
   - `npm run mobile:start`
4. Android:
   - `npm run mobile:android`
5. iOS:
   - `npm run mobile:ios`

## 4. Migration checklist

1. Replace duplicate local types in web with `@calorie-tracker/shared` imports.
2. Implement shared API client package (`packages/api`) for:
   - auth helpers
   - meal CRUD
   - analyze-food invoke
3. Mobile parity tasks:
   - dashboard calories/progress widgets
   - history calendar + 14-day chart
   - profile editing + goal updates
   - robust upload compression (before base64)
4. Offline support:
   - react-query persistence
   - queue create-meal writes offline
5. Monitoring parity:
   - hook global JS error handler in Expo
   - attach route/user context in `log-client-error`
6. Release:
   - configure EAS build profiles
   - internal Android + TestFlight testing
   - production rollout

## 5. Production readiness gates

- Auth flow smoke tested on real device.
- Photo analysis tested on slow 4G and large photos.
- Rate-limit behavior verified on mobile retries.
- App startup under 2.5s on mid-range Android.
- Crash/error events visible in `error_events` table.
