import { defineConfig } from 'vite'

export default defineConfig({
    root: 'src', // default project root
    server: {
        port: 3000,
        open: true,
    },
    build: {
        outDir: 'dist',
        sourcemap: true,
    },
    base: "/BestShop/",
});