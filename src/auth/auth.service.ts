import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AuthDto } from './dto';
import * as argon from 'argon2';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
    private config: ConfigService,
  ) {}

  private async signToken(userId: number, email: string) {
    const payload = {
      sub: userId, // ! Standard jwt field
      email,
    };

    const access_token = await this.jwt.signAsync(payload, {
      expiresIn: '15m', // ! 15 minutes
      secret: this.config.get('JWT_SECRET'),
    });

    return {
      access_token,
    };
  }

  public async signup(dto: AuthDto) {
    // generate password hash
    const hash = await argon.hash(dto.password);

    try {
      // save the user in db
      const user = await this.prisma.user.create({
        data: {
          email: dto.email,
          hash: hash,
        },
      });

      return this.signToken(user.id, user.email);
    } catch (err) {
      // ! Handle duplicate email
      if (
        err instanceof PrismaClientKnownRequestError &&
        err.code === 'P2002'
      ) {
        throw new ForbiddenException('Email already in use.');
      }
      throw err;
    }
  }

  public async login(dto: AuthDto) {
    // find the user
    const user = await this.prisma.user.findUnique({
      where: {
        email: dto.email,
      },
    });

    // if not exist throw
    if (!user) {
      throw new ForbiddenException('Credentials incorrect.');
    }

    // compare password
    const pwMatches = await argon.verify(user.hash, dto.password);

    // if incorrect throw
    if (!pwMatches) {
      throw new ForbiddenException('Credentials incorrect.');
    }

    return this.signToken(user.id, user.email);
  }
}
