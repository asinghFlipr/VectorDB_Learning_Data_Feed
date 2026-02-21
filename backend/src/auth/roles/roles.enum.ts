import { registerEnumType } from "@nestjs/graphql";

export enum Role {
  USER = "USER",
  ADMIN = "ADMIN",
}

registerEnumType(Role, {
  name: "Role", // GraphQL enum name
  description: "User role",
});