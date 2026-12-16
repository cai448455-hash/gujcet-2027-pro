import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const pkg = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, 'package.json'), 'utf8')
) as { version: string };

const BUILD_ID = `${pkg.version}-${Date.now()}`;
const BUILT_AT = new Date().toISOString();

function versionManifestPlugin(): Plugin {
  return {
    name: 'gujcet-version-manifest',
    writeBundle(options) {
      const outDir = options.dir ?? path.resolve(__dirname, 'dist');
      const manifest = {
        version: pkg.version,
        buildId: BUILD_ID,
        builtAt: BUILT_AT,
        notes: 'GUJCET 2027 Pro update with latest questions & improvements.',
      };
      fs.writeFileSync(
        path.join(outDir, 'version.json'),
        JSON.stringify(manifest, null, 2),
        'utf8'
      );
    },
  };
}

export default defineConfig({
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __APP_BUILD_ID__: JSON.stringify(BUILD_ID),
  },
  plugins: [react(), versionManifestPlugin()],
  build: {
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/katex')) return 'vendor-katex';
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/lucide-react')) return 'vendor-icons';
          if (id.includes('/src/data/physics/') || id.includes('\\src\\data\\physics\\')) {
            return 'bank-physics';
          }
          if (id.includes('/src/data/chemistry/') || id.includes('\\src\\data\\chemistry\\')) {
            return 'bank-chemistry';
          }
          if (id.includes('/src/data/maths/') || id.includes('\\src\\data\\maths\\')) {
            return 'bank-maths';
          }
          if (id.includes('/src/data/outside/') || id.includes('\\src\\data\\outside\\')) {
            return 'bank-outside';
          }
        },
      },
    },
  },
});
