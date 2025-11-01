import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema()
export class User extends Document {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true })
    password: string;

    @Prop({ required: true, enum: ['GURU', 'PENTADBIR', 'DEVELOPER']})
    role: 'GURU' | 'PENTADBIR' | 'DEVELOPER';
}

export const UserSchema = SchemaFactory.createForClass(User);
