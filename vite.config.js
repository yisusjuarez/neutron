import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      name: 'neutron',
      fileName: 'index',
    }
  },
  root: resolve(__dirname, 'examples'), // Set examples as the root for dev server
  server: {
    open: true // Automatically open the browser
  }
});