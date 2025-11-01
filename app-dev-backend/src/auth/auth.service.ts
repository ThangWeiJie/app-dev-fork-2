import { Body, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { LoginUserDTO } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService, private readonly jwtService: JwtService) {}

    async login(loginUserDTO: LoginUserDTO) {
        const targetUser = await this.usersService.findUser(loginUserDTO);

        if(targetUser.password === loginUserDTO.password) {
            const {password, ...user} = targetUser; 
            return this.jwtService.sign(user);
        } else {
            throw new UnauthorizedException("Invalid credentials");
        }
    }
}
