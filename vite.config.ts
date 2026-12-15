import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// On Netlify the deployed address is available as URL during the build.
// Use it for Open Graph / WhatsApp previews unless VITE_SITE_URL is set explicitly.
if (!process.env.VITE_SITE_URL && process.env.URL) process.env.VITE_SITE_URL = process.env.URL;

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    assetsDir: 'static', // keeps Vite's hashed files apart from public/assets (photos & audio)
    rollupOptions: {
      output: {
        manualChunks: (id) => (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion') ? 'motion' : undefined),
      },
    },
  },
});
