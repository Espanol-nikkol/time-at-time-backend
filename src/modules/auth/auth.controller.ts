import { Body, Controller, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from '../../guard/local-auth.guard';
import { JwtAuthGuard } from '../../guard/jwt-auth.guard';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { LoginDto } from './dto/login.dto';

@Controller('api/auth')
@ApiTags('Auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  @UseGuards(LocalAuthGuard)
  @ApiOperation({ summary: 'Авторизация' })
  @Post('/login')
  // проверка происходит в LocalAuthGuard
  async login(@Request() req: Request, @Body() _: LoginDto) {
    // console.log({ req });
    // @ts-expect-error что-то странное
    return this.authService.login(req.user);
  }

  @Post('/register')
  async register(@Body() data: CreateUserDto) {
    const user = await this.userService.create(data);
    return {
      userId: user.id,
      token: await this.jwtService.signAsync({
        sub: user.id,
        username: user.email,
      }),
    };
  }

  @UseGuards(JwtAuthGuard)
  @Post('/logout')
  async logout(@Request() req: Request) {
    // @ts-expect-error что-то странное
    return req.logout();
  }
}
