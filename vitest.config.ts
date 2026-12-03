import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    pool: "threads",   // ← evita el crash de forks/undici en CI
    exclude: [
      'src/lib/app-data/app-data.test.ts',
      'src/lib/auth/gate-identity.test.ts',
    ],
    coverage: {
      provider: 'v8',
      include: [
        'src/lib/swap.ts',
        'src/lib/format.ts',
        'src/lib/images.ts',
        'src/lib/utils.ts',
        'src/lib/market-rules.ts',
        'src/components/image-gallery.tsx',
        'src/components/vehicle-card.tsx',
      ],
      exclude: [
        'src/**/*.{test,spec}.{ts,tsx}',
        'src/lib/**/types.ts',
      ],
      reporter: ['text', 'html'],
      thresholds: { lines: 80, functions: 60, branches: 80, statements: 80 },
    },
  },
});