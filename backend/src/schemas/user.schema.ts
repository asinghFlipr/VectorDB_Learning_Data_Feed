// auth/user.schema.ts
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";
import { Role } from "src/auth/roles/roles.enum";

export type UserAuthDocument = UserAuth & Document;

@Schema({ timestamps: true })
export class UserAuth {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ enum: Role, default: Role.USER })
  role: Role;
}

export const UserAuthSchema = SchemaFactory.createForClass(UserAuth);