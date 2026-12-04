import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Static build only. Hash-based routing means no server rewrites are needed on Vercel.
export default defineConfig({
  plugins: [react()],
  base: './',
});
