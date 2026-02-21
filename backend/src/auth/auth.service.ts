import { Injectable, UnauthorizedException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";
import { UserAuth, UserAuthDocument } from "./../schemas/user.schema";
import { Role } from "./roles/roles.enum";

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(UserAuth.name)
    private userModel: Model<UserAuthDocument>,
    private jwtService: JwtService,
  ) { }

  async register( role: Role, email: string, password: string) {
    const hashed = await bcrypt.hash(password, 10);
    return this.userModel.create({
      email,
      password: hashed,
      role: role,
    });
  }

  async login( role: Role, email: string, password: string ) {
    const user = await this.userModel.findOne({ email });
    if (!user) throw new UnauthorizedException("Invalid credentials");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new UnauthorizedException("Invalid credentials");

    const payload = {
      sub: user.id,
      role: user.role,
    };

    const token = this.jwtService.sign(payload, {
      expiresIn: "1h",
    });

    return { user, token };
  }
}