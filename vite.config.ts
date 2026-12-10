
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    process: JSON.stringify({
      env: { NODE_ENV: 'production' },
    }),
  },
  build: {
    lib: {
      entry: 'src/main.ts',
      name: 'TannenbaumMap',
      formats: ['iife'],
      fileName: () => 'tannenbaum-map.js',
    },
    // Ein JS-Artefakt für die Einbindung. Die OSM-Kacheln werden weiterhin
    // zur Laufzeit vom Kachelserver geladen.
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
})