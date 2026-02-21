import { Resolver, Mutation, Args, Context, Query } from "@nestjs/graphql";
import { AuthService } from "./auth.service";
import { LoginInput } from "./dto/user.dto";
import { RegisterInput } from "./dto/user.dto";
import { LoginResponse, UserModel } from "./entity/user.entity";
import { UseGuards } from "@nestjs/common";
import { GqlAuthGuard } from "./guard/gql-auth.guard";
import { Role } from "./roles/roles.enum";
import { Roles } from "./roles/roles.decorator";

@Resolver()
export class AuthResolver {
    constructor(private authService: AuthService) { }

    @Query(() => String)
    health(): string {
        return "API is running";
    }

    @Mutation(() => UserModel)
    async register(
        @Args("input") input: RegisterInput,
    ) {
        return this.authService.register(input.role, input.email, input.password);
    }

    @Mutation(() => LoginResponse)
    async login(
        @Args("input") input: LoginInput,
        @Context() ctx,
    ) {
        const { user, token } = await this.authService.login(
            input.role,
            input.email,
            input.password,
        );

        ctx.res.cookie("token", token, {
            httpOnly: true,
            sameSite: "lax",
            secure: false, // true in production
            maxAge: 60 * 60 * 1000, // ✅ 1 hour in ms
        });

        return {
            user: {
                id: user._id.toString(),
                email: user.email,
                role: user.role
            },
            token,
        };
    }

    @Mutation(() => Boolean)
    logout(@Context() ctx) {
        ctx.res.clearCookie("token");
        return true;
    }

    @UseGuards(GqlAuthGuard)
    @Query(() => String)
    protectedRoute() {
        return "You are authenticated";
    }
}