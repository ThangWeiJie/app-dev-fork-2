import { Body, Controller, HttpCode, HttpException, HttpStatus, Post, UseGuards, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginUserDTO } from './dto/login.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Post('login')
    login(@Body(ValidationPipe) loginUserDTO: LoginUserDTO) {
        return this.authService.login(loginUserDTO);
    }
}
