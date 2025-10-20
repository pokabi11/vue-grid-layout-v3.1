import { fileURLToPath, URL } from 'node:url';
import { resolve } from 'path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import { libInjectCss } from 'vite-plugin-lib-inject-css';
import { quasar, transformAssetUrls } from '@quasar/vite-plugin';
import pkg from './package.json';
import VueDevTools from 'vite-plugin-vue-devtools';

function banner() {
    return {
        name: 'banner',
        enforce: 'post',
        generateBundle(options, bundle) {
            const banner = `/**\n * ${pkg.name} ${pkg.version}\n`
                + ` * ${pkg.author}\n * ${pkg.homepage}\n */\n`;

            for (const module of Object.values(bundle)) {
                if (module.type === 'chunk') {
                    module.code = banner + module.code;
                }
            }
        },
    };
}

// https://vitejs.dev/config/
export default defineConfig(() => ({
    plugins: [
        vue({
            template: { transformAssetUrls }
        }),
        vueJsx(),
        quasar({
            sassVariables: 'src/quasar-variables.sass'
        }),
        // eslint({                           // REMOVED
        //   include: ['./src/**/*.js', './src/**/*.vue'],
        // }),
        libInjectCss(),
        banner(),
        VueDevTools()
    ],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
            '~': fileURLToPath(new URL('./src', import.meta.url)),
            '@packages/mainApp': fileURLToPath(new URL('../mainApp/src', import.meta.url)),
            '@packages/ui-lib-template': fileURLToPath(new URL('../ui-lib-template/src', import.meta.url)),
        },
    },
    build: {
        lib: {
            // Could also be a dictionary or array of multiple entry points
            entry: resolve(__dirname, 'src/components/index.js'),
            name: 'VueGridLayout',
            // the proper extensions will be added
            fileName: 'vue-grid-layout-v3',
            formats: ['iife', 'es', 'umd', 'cjs'],
        },
        rollupOptions: {
            external: ['vue'],
            output: [{
                format: 'es',
                // globals: { vue: 'Vue' },
            }, {
                name: 'VueGridLayout',
                format: 'iife',
                exports: 'named',
                globals: { vue: 'Vue' },
            }, {
                name: 'VueGridLayout',
                entryFileNames: 'vue-grid-layout-v3.umd.js',
                format: 'umd',
                exports: 'named',
                globals: { vue: 'Vue' },
            }, {
                format: 'cjs',
                exports: 'named',
                globals: { vue: 'Vue' },
            }],
        },
        watch: {
            // Delay to batch file system events
            buildDelay: 100,
        },
    },
}));