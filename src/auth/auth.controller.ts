import { Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('register')
  registerUser() {
    return null;
  }

  @Post('login')
  loginUser() {
    return null;
  }

  @Post('logout')
  logoutUser() {
    return null;
  }

  @Post('change-password')
  changePassword() {
    return null;
  }

  @Get('get-current-user')
  getCurrentUser() {
    return null;
  }

  @Post('refresh-token')
  refreshAccessToken() {
    return null;
  }
}
