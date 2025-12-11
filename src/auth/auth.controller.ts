import { Controller, Post } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  @Post('register')
  async registerUser() {}

  @Post('login')
  async login() {}
}
