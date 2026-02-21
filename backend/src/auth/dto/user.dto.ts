import { InputType, Field } from "@nestjs/graphql";
import { IsEmail, MinLength } from "class-validator";
import { Role } from "../roles/roles.enum";

@InputType()
export class LoginInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @MinLength(6)
  password: string;

  @Field(() =>Role)
  role: Role;
}

@InputType()
export class RegisterInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @MinLength(6)
  password: string;

  @Field(() =>String)
  role: Role;
}