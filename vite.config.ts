import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Multi-page setup: every .html file is its own page.
// Each page loads exactly one entry script from src/pages/.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        diensten: resolve(__dirname, 'diensten.html'),
        portfolio: resolve(__dirname, 'portfolio.html'),
        contact: resolve(__dirname, 'contact.html'),
        offerte: resolve(__dirname, 'offerte.html'),
      },
    },
  },
});
