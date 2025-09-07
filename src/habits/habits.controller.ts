import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { HabitsService } from './habits.service';

@ApiTags('habits')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('api/v1/habits')
export class HabitsController {
  constructor(private service: HabitsService) {}
  @Post()
  create(@Req() req: any, @Body() body: any) {
    return this.service.create(req.user.userId, body);
  }
  @Get()
  list(@Req() req: any) {
    return this.service.findAll(req.user.userId);
  }
}
