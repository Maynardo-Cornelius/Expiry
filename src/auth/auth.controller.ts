import { Body, Controller, Get, HttpCode, Post, Req, UseGuards } from '@nestjs/common'; 
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';   
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @HttpCode(200)
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Get('me')                
  @UseGuards(AuthGuard)      
  me(@Req() req) {           
    return req.user;
  }        
}