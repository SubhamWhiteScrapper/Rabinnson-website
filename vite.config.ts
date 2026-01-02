import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
import svgr from 'vite-plugin-svgr';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    svgr({
      svgrOptions: {
        icon: true,
      },
    }),
  ],
  ssr: {
    noExternal: ['react-router-dom','gsap', 'styled-components', 'flowbite'], // react-router-dom is included in the SSR bundle to ensure that it is handled correctly during server-side rendering. React Router DOM uses some browser-specific APIs like window or history that don't exist in Node.js environments. By bundling it, Vite ensures that these APIs are correctly polyfilled or handled during SSR.
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  
});
