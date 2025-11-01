import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class FindUserDTO {
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsNotEmpty()
    @IsString()
    password: string;
}