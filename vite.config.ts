import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        federation({
            name: 'remote-app-slf-child-module-boilerplate',
            filename: 'remoteEntry.js',
            // Modules to expose
            exposes: {
                // './SiteListPage': './src/components/SitesList/SiteListPage.tsx',
            },
            shared: [
                'react',
                'react-dom',
                'react-router-dom',
                '@mui/material',
                '@mui/icons-material',
                '@emotion/styled',
                '@emotion/react',
                'zustand',
                'react-hot-toast'
            ],
        }),
    ],
    optimizeDeps: {
        include: ['@mui/material/Tooltip', '@emotion/styled', '@mui/material/Box'],
    },
    build: {
        target: ['edge90', 'chrome90', 'firefox90', 'safari15'],
        modulePreload: false,
        minify: false,
        cssCodeSplit: false,
        rollupOptions: {
            output: {
                assetFileNames: "[name]-[hash][extname]",
                chunkFileNames: "[name]-[hash].js",
                entryFileNames: "[name].js",
            },
        },
        assetsDir: "",
    },
});
