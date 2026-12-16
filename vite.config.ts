import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(
  fs.readFileSync(path.resolve(rootDir, 'package.json'), 'utf8')
) as { version: string };

const BUILD_ID = `${pkg.version}-${Date.now()}`;
const BUILT_AT = new Date().toISOString();

function walkFiles(dir: string, baseDir: string): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, baseDir));
    } else {
      const rel = path.relative(baseDir, full).replace(/\\/g, '/');
      if (rel !== 'sw.js' && rel !== 'version.json') {
        results.push(`./${rel}`);
      }
    }
  }
  return results;
}

function versionAndSwPlugin(): Plugin {
  return {
    name: 'gujcet-version-and-sw',
    writeBundle(options) {
      const outDir = options.dir ?? path.resolve(rootDir, 'dist');
      const allAssets = walkFiles(outDir, outDir);

      // 1. Write version.json (includes full file list for Electron desktop & PWA OTA checks)
      let dailyNotes = 'GUJCET 2027 Pro update with latest questions & improvements.';
      try {
        const metaPath = path.resolve(rootDir, 'src', 'data', 'daily', 'daily-meta.json');
        if (fs.existsSync(metaPath)) {
          const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8')) as { notes?: string };
          if (meta?.notes) dailyNotes = meta.notes;
        }
      } catch {
        // fallback to default notes
      }

      const manifest = {
        version: pkg.version,
        buildId: BUILD_ID,
        builtAt: BUILT_AT,
        notes: dailyNotes,
        files: allAssets,
      };
      fs.writeFileSync(
        path.join(outDir, 'version.json'),
        JSON.stringify(manifest, null, 2),
        'utf8'
      );

      // 2. Stamp dist/sw.js with unique BUILD_ID and complete precache asset list
      const swPath = path.join(outDir, 'sw.js');
      if (fs.existsSync(swPath)) {
        const precacheList = Array.from(new Set(['./', ...allAssets]));
        let swCode = fs.readFileSync(swPath, 'utf8');
        swCode = swCode.replace('__SW_BUILD_ID__', BUILD_ID);
        swCode = swCode.replace(
          '__SW_PRECACHE_URLS__',
          JSON.stringify(precacheList)
        );
        fs.writeFileSync(swPath, swCode, 'utf8');
      }
    },
  };
}

export default defineConfig({
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __APP_BUILD_ID__: JSON.stringify(BUILD_ID),
  },
  plugins: [react(), versionAndSwPlugin()],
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
          if (id.includes('/src/data/daily/') || id.includes('\\src\\data\\daily\\')) {
            if (id.includes('_phy')) return 'bank-daily-physics';
            if (id.includes('_chem')) return 'bank-daily-chemistry';
            if (id.includes('_math')) return 'bank-daily-maths';
            return 'bank-daily';
          }
        },
      },
    },
  },
});
