import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiTags, ApiCreatedResponse, ApiOkResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dtos/register.dto';
import { LoginDto } from './dtos/login.dto';

@ApiTags('auth')
@Controller('api/v1/auth')
export class AuthController {
  constructor(private service: AuthService) {}

  @Post('register')
  @ApiCreatedResponse({ description: 'User registered' })
  async register(@Body() dto: RegisterDto) {
    return this.service.register(dto.email, dto.password, dto.name);
  }

  @Post('login')
  @HttpCode(200)
  @ApiOkResponse({ description: 'User logged in' })
  async login(@Body() dto: LoginDto) {
    return this.service.login(dto.email, dto.password);
  }
}
