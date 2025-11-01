import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { FindUserDTO } from './dto/findUser.dto';

@Injectable()
export class UsersService {
	constructor(@InjectModel(User.name) private userModel: Model<User>) {}

	async findUser({ email, password }: FindUserDTO) {
		const targetUser = await this.userModel.findOne({ email: email }).exec();
		
		if(!targetUser) {
			throw new NotFoundException('User not found');
		} else {
			return targetUser.toObject();
		}
	}
}
