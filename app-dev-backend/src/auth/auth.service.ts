import { Body, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { LoginUserDTO } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService, private readonly jwtService: JwtService) {}

    async login(loginUserDTO: LoginUserDTO) {
        const targetUser = await this.usersService.findUser(loginUserDTO);
        
        const isMatch = await bcrypt.compare(loginUserDTO.password, targetUser.password);

        if(isMatch) {
            const {password, ...user} = targetUser; 
            return { token: this.jwtService.sign(user), user: {name: user.name, role: user.role}}
        } else {
            throw new UnauthorizedException("Invalid credentials");
        }
    }
}
