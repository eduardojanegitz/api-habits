import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@local' },
    update: {},
    create: {
      email: 'admin@local',
      passwordHash,
      role: 'ADMIN',
      name: 'Admin',
    },
  });

  await prisma.habit.create({
    data: {
      title: 'Drink water',
      userId: admin.id,
      periodicity: 'daily',
    },
  });
}

main().finally(() => prisma.$disconnect());
