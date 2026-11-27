import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Preserves any deployed APK binaries in dist/downloads/ across Vite emptyOutDir cleans
      // (while still allowing public/downloads/myapk4u-app.apk to override when present).
      (() => {
        const preservedApks = new Map<string, Buffer>();
        return {
          name: 'preserve-dist-downloads',
          apply: 'build' as const,
          buildStart(): void {
            const distDownloads = path.resolve(__dirname, 'dist/downloads');
            if (!fs.existsSync(distDownloads)) return;
            for (const file of fs.readdirSync(distDownloads)) {
              if (file.toLowerCase().endsWith('.apk')) {
                preservedApks.set(file, fs.readFileSync(path.join(distDownloads, file)));
              }
            }
          },
          closeBundle(error?: Error): void {
            if (error || preservedApks.size === 0) return;
            const distDownloads = path.resolve(__dirname, 'dist/downloads');
            fs.mkdirSync(distDownloads, {recursive: true});
            for (const [file, content] of preservedApks.entries()) {
              const target = path.join(distDownloads, file);
              if (!fs.existsSync(target)) {
                fs.writeFileSync(target, content);
              }
            }
            preservedApks.clear();
          },
        };
      })(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
