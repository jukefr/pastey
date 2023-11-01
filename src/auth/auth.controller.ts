import { Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  public signup() {
    return this.authService.signup();
  }

  @Post('login')
  public login() {
    return this.authService.login();
  }
}
