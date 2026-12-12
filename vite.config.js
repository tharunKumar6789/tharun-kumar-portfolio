import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { profile } from './src/data/profile.js';

// Resolved at build time, so the live site never requests a missing PDF.
const resumeAvailable = existsSync(join('public', profile.resume));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __RESUME_AVAILABLE__: JSON.stringify(resumeAvailable),
  },
  build: {
    rolldownOptions: {
      output: {
        // Long-term-cacheable vendor chunks; app code changes don't bust them.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'motion', test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/ },
            { name: 'icons', test: /node_modules[\\/](lucide-react|react-icons)[\\/]/ },
          ],
        },
      },
    },
  },
});
