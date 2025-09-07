import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';

@Injectable()
export class CheckinsService {
  constructor(private prisma: PrismaService) {}
  checkIn(habitId: string, date = new Date(), note?: string) {
    return this.prisma.checkIn.create({ data: { habitId, date, note } });
  }
}
