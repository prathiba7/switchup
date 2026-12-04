import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';

try {
  process.loadEnvFile();
} catch {
  // no .env file
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  // upsert = create if missing, otherwise update. Running the seed twice is safe.
  await prisma.user.upsert({
    where: { id: 'demo-user' },
    update: {},
    create: { id: 'demo-user', email: 'demo@switchup.dev', name: 'Demo User' },
  });

  await prisma.application.deleteMany({ where: { userId: 'demo-user' } });
  await prisma.application.createMany({
    data: [
      { userId: 'demo-user', company: 'Zalando', role: 'Full-Stack Engineer', city: 'Berlin', status: 'SAVED' },
      { userId: 'demo-user', company: 'Personio', role: 'Software Engineer', city: 'Munich', status: 'APPLIED' },
      { userId: 'demo-user', company: 'Intercom', role: 'Product Engineer', city: 'Dublin', status: 'INTERVIEW' },
      { userId: 'demo-user', company: 'Stripe', role: 'Software Engineer', city: 'Dublin', status: 'REJECTED' },
    ],
  });
  console.log('Seeded demo user with 4 applications');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

