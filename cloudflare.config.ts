import { defineConfig } from 'cf/config';

export default defineConfig(({ mode }) => ({
  worker: {
    // `cf build --mode dev` targets the development Worker; every other build targets production.
    name: mode === 'dev' ? 'portfolio-dev' : 'portfolio',
    compatibilityDate: '2026-12-17',
    observability: { enabled: true },
  },
}));
