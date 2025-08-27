import { defineConfig } from 'vite';
import { resolve } from 'path';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    dts({
      insertTypesEntry: true, // Ensures types are included in the package
      outputDir: 'dist', // Output directory for .d.ts files
    })
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'), // Updated to TypeScript entry
      name: 'neutron',
      fileName: 'index',
    },
    rollupOptions: {
      output: {
        exports: 'named' // Ensures only named exports are used
      }
    }
  },
  server: {
    open: true, // Automatically open the browser
    root: resolve(__dirname, 'examples') // Set examples as the root only for dev server
  }
});