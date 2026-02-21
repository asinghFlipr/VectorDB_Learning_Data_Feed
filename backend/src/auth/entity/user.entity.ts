import { ObjectType, Field, ID } from "@nestjs/graphql";
import { Role } from "../roles/roles.enum";

@ObjectType()
export class UserModel {
  @Field(() => ID)
  id: string;

  @Field()
  email: string;

  @Field(() =>Role)
  role: Role
}

@ObjectType()
export class LoginResponse {
  @Field(() => UserModel)
  user: UserModel;

  @Field()
  token: string;
}