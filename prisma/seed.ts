import { prisma } from '../src/config/prisma';

async function main() {
  await prisma.plan.upsert({
    where: { name: 'FREE' },
    update: {},
    create: { name: 'FREE', capacity: 5, refillRate: 1 },
  });
  console.log('✅ Seeded FREE plan');
}

main().finally(() => prisma.$disconnect());