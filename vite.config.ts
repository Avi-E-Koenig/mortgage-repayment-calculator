import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// base './' so the build works from the GitHub Pages sub-path (/mortgage-repayment-calculator/)
export default defineConfig({
  base: './',
  plugins: [react()],
});
