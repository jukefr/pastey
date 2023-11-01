import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AuthDto } from './dto';
import * as argon from 'argon2';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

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

      delete user.hash; // ! TODO: remove later
      return user;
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

    // send user
    delete user.hash; // ! TODO: remove later
    return user;
  }
}
