import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { MongooseModule } from "@nestjs/mongoose";
import { AuthService } from "./auth.service";
import { AuthResolver } from "./auth.resolver";
import { UserAuth, UserAuthSchema } from "./../schemas/user.schema";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: UserAuth.name, schema: UserAuthSchema },
    ]),
    JwtModule.register({
      secret: "SUPER_SECRET",
      signOptions: { expiresIn: "7d" },
    }),
  ],
  providers: [AuthService, AuthResolver],
})
export class AuthModule {}