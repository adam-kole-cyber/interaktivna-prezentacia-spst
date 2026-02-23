import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    base: './',
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                pexeso: resolve(__dirname, 'pexeso.html'),
                puzzle: resolve(__dirname, 'puzzle.html'),
                quiz: resolve(__dirname, 'quiz.html'),
                anketa: resolve(__dirname, 'anketa.html'),
            }
        }
    }
});
