import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AuthDto } from './dto';
import * as argon from 'argon2';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  public async signup(dto: AuthDto) {
    // generate password hash
    const hash = await argon.hash(dto.password);

    // save the user in db
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        hash: hash,
      },
    });

    delete user.hash; // ! TODO: remove later

    return user;
  }

  public login() {}
}
