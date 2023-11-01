import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    super({
      // calls the constructor of Prisma Client
      datasources: {
        db: {
          url: 'postgresql://postgres:postgres@localhost:5432/nest?schema=public',
        },
      },
    });
  }
}
