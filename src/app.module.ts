import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { PasteModule } from './paste/paste.module';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // ! Load .env into application
    AuthModule,
    UserModule,
    PasteModule,
    PrismaModule,
  ],
})
export class AppModule {}
