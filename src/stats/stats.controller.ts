import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { StatsService } from './stats.service';

@ApiTags('stats')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('api/v1/stats')
export class StatsController {
  constructor(private service: StatsService) {}
  @Get('streak/:habitId')
  streak(@Param('habitId') habitId: string) {
    return this.service.streak(habitId);
  }
}
