import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class StatsService {
  constructor(private prisma: PrismaService) {}

  async streak(habitId: string): Promise<number> {
    const checkins = await this.prisma.checkIn.findMany({
      where: { habitId },
      orderBy: { date: 'desc' },
    });
    let streak = 0;
    let cursor = new Date();
    cursor.setHours(0, 0, 0, 0);
    for (const c of checkins) {
      const d = new Date(c.date);
      d.setHours(0, 0, 0, 0);
      if (streak === 0) {
        if (
          d.getTime() === cursor.getTime() ||
          d.getTime() === cursor.getTime() - 86400000
        ) {
          streak++;
          cursor = d;
          continue;
        } else break;
      } else {
        const expected = cursor.getTime() - 86400000;
        if (d.getTime() === expected) {
          streak++;
          cursor = d;
        } else break;
      }
    }
    return streak;
  }
}
