import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Base path resolution (needed for GitHub Pages project sites, which live at
 * https://<user>.github.io/<repo>/):
 *   1. BASE_PATH env var, if set (the deploy workflow sets it to "/<repo>/").
 *   2. VITE_BASE_PATH from a .env file.
 *   3. "/" for local development and custom domains.
 */
function normaliseBase(raw: string | undefined): string {
  if (!raw || raw === '/') return '/';
  let base = raw.trim();
  if (!base.startsWith('/') && !base.startsWith('.')) base = `/${base}`;
  if (!base.endsWith('/')) base = `${base}/`;
  return base;
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    base: normaliseBase(process.env.BASE_PATH ?? env.VITE_BASE_PATH),
    plugins: [react()],
    build: {
      target: 'es2020',
      sourcemap: false,
      assetsInlineLimit: 2048,
    },
  };
});
