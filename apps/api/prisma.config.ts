import { defineConfig } from 'prisma/config';

// Load apps/api/.env (Node's built-in loader; same as main.ts).
try {
  process.loadEnvFile();
} catch {
  // no .env file (e.g. on Render, where env vars come from the dashboard)
}


export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  datasource: {
    // Migrations use the DIRECT (non-pooled) Neon connection. Read with process.env
    // (not env()) so `prisma generate` also works where no database is configured.
    url: process.env.DIRECT_URL,
  },
});