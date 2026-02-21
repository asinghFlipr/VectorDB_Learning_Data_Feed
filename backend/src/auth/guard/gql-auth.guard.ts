import {
  CanActivate,
  ExecutionContext,
  Injectable,
} from "@nestjs/common";
import { GqlExecutionContext } from "@nestjs/graphql";
import { JwtService } from "@nestjs/jwt";
import { Reflector } from "@nestjs/core";
import { ROLES_KEY } from "./../roles/roles.decorator";
import { Role } from "./../roles/roles.enum";

@Injectable()
export class GqlAuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private reflector: Reflector,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const ctx = GqlExecutionContext.create(context);
    const req = ctx.getContext().req;

    const token = req.cookies?.token;
    if (!token) return false;

    try {
      const payload = this.jwtService.verify(token);
      req.user = payload;

      // 🔐 Role check
      const requiredRoles =
        this.reflector.getAllAndOverride<Role[]>(
          ROLES_KEY,
          [context.getHandler(), context.getClass()],
        );

      if (!requiredRoles || requiredRoles.length === 0) {
        return true; // no role restriction
      }

      return requiredRoles.includes(payload.role);
    } catch {
      return false;
    }
  }
}