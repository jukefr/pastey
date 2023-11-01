import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(
  Strategy,
  'jwt', // ! name used for passport AuthGuard
) {
  constructor(
    config: ConfigService,
    private prisma: PrismaService,
  ) {
    super({
      // ! Because we extend
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.get('JWT_SECRET'),
    });
  }

  public async validate(payload: { sub: number; email: string }) {
    // ! Behind the scenes req.user is set with this payload

    const user = await this.prisma.user.findUnique({
      where: {
        id: payload.sub,
        email: payload.email,
      },
    });

    if (!user) {
      return null; // ! if null (user not found) it returns 401
    }

    delete user.hash;
    return user;
  }
}
