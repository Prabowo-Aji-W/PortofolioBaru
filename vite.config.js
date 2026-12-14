import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps every asset path relative, so the same build works on
// Vercel, Netlify, and GitHub Pages (including a /repo-name/ sub-path).
export default defineConfig({
  plugins: [react()],
  base: './',
});
