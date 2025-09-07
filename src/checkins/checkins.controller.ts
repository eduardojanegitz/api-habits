import { Body, Controller, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { CheckinsService } from './checkins.service';

@ApiTags('checkins')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('api/v1/checkins')
export class CheckinsController {
  constructor(private service: CheckinsService) {}
  @Post(':habitId')
  create(@Param('habitId') habitId: string, @Body() body: { note?: string }) {
    return this.service.checkIn(habitId, new Date(), body?.note);
  }
}
