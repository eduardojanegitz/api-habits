import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class HabitsService {
  constructor(private prisma: PrismaService) {}
  create(
    userId: string,
    dto: { title: string; description?: string; periodicity?: string },
  ) {
    return this.prisma.habit.create({ data: { ...dto, userId } });
  }
  findAll(userId: string) {
    return this.prisma.habit.findMany({ where: { userId } });
  }
}
