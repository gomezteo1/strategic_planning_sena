import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';

// compila resources/js/app.js y resources/sass/app.scss a public/js/app.js y public/css/app.css
export default defineConfig({
    plugins: [vue()],
    publicDir: false,
    build: {
        outDir: 'public',
        emptyOutDir: false,
        cssCodeSplit: false,
        chunkSizeWarningLimit: 1000,
        rollupOptions: {
            input: 'resources/js/app.js',
            output: {
                format: 'iife',
                entryFileNames: 'js/[name].js',
                assetFileNames: (info) => (info.name || '').endsWith('.css') ? 'css/app.css' : 'fonts/[name][extname]',
            },
        },
    },
    resolve: {
        alias: { vue: 'vue/dist/vue.esm.js' },
    },
});
