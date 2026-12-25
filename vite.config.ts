import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ command, isPreview }) => ({
  plugins: [react(), tailwindcss()],
  // Dev serves one shell for every route. Preview serves the prerendered files as they are.
  appType: command === 'serve' && !isPreview ? 'spa' : 'mpa',
  test: { include: ['src/**/*.test.ts'], environment: 'node' },
}));
