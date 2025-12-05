// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import eslintPlugin from 'vite-plugin-eslint';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    eslintPlugin({
      // Correct option
      overrideConfigFile: path.resolve(__dirname, '.eslintrc.json'),
      include: ['src/**/*.js', 'src/**/*.jsx', 'src/**/*.ts', 'src/**/*.tsx'],
      failOnError: false
    })
  ]
});
