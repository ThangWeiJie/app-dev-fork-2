import { Body, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { AuthPayLoadDTO } from './dto/auth.dto';

const tempUsers = [
    {
        id: 1,
        email: "cc@gmail.com",
        password: "ccgg"
    },
    {
        id: 2,
        email: "rr@gmail.com",
        password: "rrtt"
    }
]

@Injectable()
export class AuthService {
    constructor(private usersService: UsersService) {}

    validateUser(@Body() { email, password }: AuthPayLoadDTO) {
        const findUser = tempUsers.find(user => user.email === email);

        if(!findUser) {
            return null;
        }

        if(password === findUser.password) {
            
        }
    }
}
