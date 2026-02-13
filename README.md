# mini-ci-demo-target

A minimal TypeScript project designed as a CI target for agents that diagnose and fix failing checks.

## Purpose

This repository intentionally has one failing test due to a real bug in `deletePetResponse(...)`.

- `npm run lint` should pass.
- `npm run build` should pass.
- `npm run test` should fail initially.

The intentional bug: empty response bodies are parsed unsafely and currently throw, but the intended behavior is to return `null` for an empty body.

## Commands

```bash
npm install
npm run lint
npm run test
npm run build
```

## Expected Initial CI State

- Lint: passing
- Build: passing
- Test: failing

The failing case is in `src/petstore-client.test.ts`:

- `returns null when response body is empty`

## Intended Fix Behavior

Update `deletePetResponse(...)` so that it handles empty response bodies safely by returning `null` before attempting JSON parsing.
