import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Относительная база: сборка работает и на GitHub Pages в подпапке, и на любом статическом хостинге.
export default defineConfig({ base: './', plugins: [react()] });
