import { defineConfig } from 'vitest/config';

// Unit tests only; Playwright specs live in tests/e2e and run via `npm run test:e2e`.
// (The upstream repo keeps this in vite.config.ts; here it is a dedicated file.)
export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.{ts,tsx}'],
  },
});
