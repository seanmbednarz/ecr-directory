import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { DEPTS, PEOPLE } from './src/data';

/**
 * Publishes /people.json: the roster other ECR tools read (ECR Listings uses it for broker titles,
 * credentials and headshots). Generated from src/data.ts at build time, so there's one source of truth.
 * Mobile numbers are left out on purpose.
 */
function peopleJson(): Plugin {
  return {
    name: 'ecr-people-json',
    generateBundle() {
      const people = PEOPLE.map((p) => ({
        id: p.id,
        name: p.name,
        cred: p.cred || null,
        title: p.title,
        dept: DEPTS[p.dept]?.label ?? p.dept,
        email: p.email,
        phone: p.phone,
        photo: p.photo ? `https://directory.ecrtx.io${p.photo}` : null,
        bio: p.bio || null,
      }));
      this.emitFile({
        type: 'asset',
        fileName: 'people.json',
        source: JSON.stringify({ updated: new Date().toISOString(), people }, null, 2),
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), peopleJson()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
