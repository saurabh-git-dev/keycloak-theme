import { keycloakify } from 'keycloakify/vite-plugin';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { buildEmailTheme } from 'keycloakify-emails';
import fs from 'fs/promises';

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        keycloakify({
            accountThemeImplementation: 'none',
            postBuild: async (buildContext) => {
                await buildEmailTheme({
                    templatesSrcDirPath: path.join(
                        buildContext.themeSrcDirPath,
                        'email',
                        'templates',
                    ),
                    i18nSourceFile: path.join(buildContext.themeSrcDirPath, 'email', 'i18n.ts'),
                    themeNames: buildContext.themeNames,
                    keycloakifyBuildDirPath: buildContext.keycloakifyBuildDirPath,
                    locales: ['en'],
                    cwd: import.meta.dirname,
                    environmentVariables: buildContext.environmentVariables,
                    esbuild: {}, // optional esbuild options
                });

                const emailResourcesSrcDirPath = path.join(
                    buildContext.themeSrcDirPath,
                    'email',
                    'resources',
                );

                try {
                    await fs.access(emailResourcesSrcDirPath);
                } catch {
                    return;
                }

                await Promise.all(
                    buildContext.themeNames.map(async (themeName) => {
                        const emailResourcesDestDirPath = path.join(
                            buildContext.keycloakifyBuildDirPath,
                            'resources',
                            'theme',
                            themeName,
                            'email',
                            'resources',
                        );

                        await fs.mkdir(emailResourcesDestDirPath, { recursive: true });
                        await fs.cp(emailResourcesSrcDirPath, emailResourcesDestDirPath, {
                            recursive: true,
                        });
                    }),
                );
            },
        }),
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
        },
    },
});
